import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);
dotenv.config({ path: path.join(projectRoot, '.env') });
dotenv.config({ path: path.join(projectRoot, 'gemini.env') });

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Falta GEMINI_API_KEY en el archivo .env del proyecto.');
  process.exit(1);
}

const port = Number(process.env.PORT ?? 3001);
if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  console.error('PORT debe ser un puerto válido entre 1 y 65535.');
  process.exit(1);
}

const host = process.env.HOST ?? '127.0.0.1';
const allowedOrigins = new Set(
  (
    process.env.CORS_ORIGINS ??
    'http://localhost:8081,http://127.0.0.1:8081,http://localhost:8082,http://127.0.0.1:8082'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);
const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    timeout: 30_000,
    retryOptions: { attempts: 1 },
  },
});
const requestSchema = z.object({
  description: z.string().trim().min(4).max(500),
});
const suggestionSchema = z.object({
  category: z.string().trim().min(2),
  suggestedPart: z.string().trim().min(2),
  estimatedDays: z.string().trim().min(1),
});
const requestCounts = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const MAX_BODY_BYTES = 8 * 1024;
let lastRateLimitCleanup = 0;

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of request) {
    totalBytes += chunk.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new HttpError(413, 'El cuerpo de la solicitud es demasiado grande.');
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'El cuerpo debe contener JSON válido.');
  }
}

function isRateLimited(clientAddress) {
  const now = Date.now();

  if (now - lastRateLimitCleanup > RATE_LIMIT_WINDOW_MS) {
    for (const [address, entry] of requestCounts) {
      if (entry.resetAt <= now) requestCounts.delete(address);
    }
    lastRateLimitCleanup = now;
  }

  const entry = requestCounts.get(clientAddress);
  if (!entry || entry.resetAt <= now) {
    requestCounts.set(clientAddress, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) return true;

  entry.count += 1;
  return false;
}

async function createSuggestion(description) {
  const response = await ai.interactions.create(
    {
      model: 'gemini-3.8-flash',
      system_instruction:
        'Eres un asistente silencioso para talleres locales. Clasifica la descripción de una orden y sugiere un repuesto probable y un tiempo estimado. Responde los valores en español y únicamente un objeto JSON con las claves category, suggestedPart y estimatedDays. No inventes detalles fuera de la descripción; usa "Diagnóstico general", "Revisión de componentes" y "2 días" si no puedes inferirlos.',
      input: description,
      generation_config: {
        temperature: 0.2,
        max_output_tokens: 256,
      },
    },
    {
      timeout_ms: 30_000,
      retries: { strategy: 'none' },
    }
  );

  const responseText = response.output_text?.trim() ?? '';
  const jsonStart = responseText.indexOf('{');
  const jsonEnd = responseText.lastIndexOf('}');
  if (jsonStart === -1 || jsonEnd <= jsonStart) {
    throw new Error('Gemini devolvió una respuesta sin JSON válido.');
  }

  return suggestionSchema.parse(
    JSON.parse(responseText.slice(jsonStart, jsonEnd + 1))
  );
}

const server = createServer(async (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Cache-Control', 'no-store');

  const origin = request.headers.origin;
  if (origin && !allowedOrigins.has(origin)) {
    sendJson(response, 403, { error: 'Origen no permitido.' });
    return;
  }
  if (origin) {
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
  }
  if (request.method === 'OPTIONS') {
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    response.writeHead(204).end();
    return;
  }

  const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
  if (request.method === 'GET' && pathname === '/health') {
    sendJson(response, 200, { status: 'ok' });
    return;
  }
  if (request.method !== 'POST' || pathname !== '/api/order-suggestion') {
    sendJson(response, 404, { error: 'Ruta no encontrada.' });
    return;
  }

  const clientAddress = request.socket.remoteAddress ?? 'unknown';
  if (isRateLimited(clientAddress)) {
    response.setHeader('Retry-After', '60');
    sendJson(response, 429, { error: 'Demasiadas solicitudes. Intenta más tarde.' });
    return;
  }
  if (!request.headers['content-type']?.includes('application/json')) {
    sendJson(response, 415, { error: 'Se requiere Content-Type application/json.' });
    return;
  }

  try {
    const parsedRequest = requestSchema.safeParse(await readJsonBody(request));
    if (!parsedRequest.success) {
      sendJson(response, 400, {
        error: 'La descripción debe tener entre 4 y 500 caracteres.',
      });
      return;
    }

    const suggestion = await createSuggestion(parsedRequest.data.description);
    sendJson(response, 200, suggestion);
  } catch (error) {
    if (error instanceof HttpError) {
      sendJson(response, error.statusCode, { error: error.message });
      return;
    }

    const providerStatus =
      typeof error === 'object' &&
      error !== null &&
      'status' in error &&
      typeof error.status === 'number'
        ? ` HTTP ${error.status}`
        : '';
    console.error(
      'Falló la solicitud de sugerencia:',
      `${error instanceof Error ? error.name : 'Error desconocido'}${providerStatus}`
    );
    sendJson(response, 502, { error: 'No se pudo generar la sugerencia.' });
  }
});

server.listen(port, host, () => {
  console.log(`Stockia backend escuchando en http://${host}:${port}`);
});

server.on('error', (error) => {
  console.error('No se pudo iniciar el backend:', error.message);
  process.exitCode = 1;
});
