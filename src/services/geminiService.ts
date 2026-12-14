import { aiSuggestionSchema } from '@/schemas/orderSchema';
import type { AISuggestion, OrderSuggestion } from '@/types/stockia';

const BACKEND_URL = process.env.EXPO_PUBLIC_STOCKIA_API_URL?.replace(/\/+$/, '');

function inferLocalSuggestion(description: string): AISuggestion {
  const text = description
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (text.includes('agua') || text.includes('humedad') || text.includes('mojado')) {
    return {
      category: 'Placa / Humedad',
      suggestedPart: 'Limpieza ultrasónica + conector',
      estimatedDays: '3 días',
    };
  }
  if (text.includes('pantalla') || text.includes('imagen') || text.includes('vidrio')) {
    return {
      category: 'Pantalla / Display',
      suggestedPart: 'Módulo de pantalla + adhesivo',
      estimatedDays: '2 días',
    };
  }
  if (text.includes('carga') || text.includes('bateria')) {
    return {
      category: 'Energía / Batería',
      suggestedPart: 'Batería de reemplazo',
      estimatedDays: '1 día',
    };
  }

  return {
    category: 'Diagnóstico general',
    suggestedPart: 'Revisión de componentes',
    estimatedDays: '2 días',
  };
}

function localResult(description: string, fallbackReason: string): OrderSuggestion {
  return {
    ...inferLocalSuggestion(description),
    source: 'local',
    fallbackReason,
  };
}

export async function suggestOrder(description: string): Promise<OrderSuggestion> {
  const cleanedDescription = description.trim();
  if (cleanedDescription.length < 4) {
    return localResult(cleanedDescription, 'Escribe más detalles para sugerir los campos.');
  }

  if (!BACKEND_URL) {
    return localResult(
      cleanedDescription,
      'El backend no está configurado; se usaron las reglas locales.'
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(`${BACKEND_URL}/api/order-suggestion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: cleanedDescription }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`El backend respondió con HTTP ${response.status}.`);
    }

    const suggestion = aiSuggestionSchema.parse(await response.json());
    return { ...suggestion, source: 'gemini' };
  } catch (error) {
    console.warn(
      'No se pudo contactar el backend de sugerencias; se usó el respaldo local.',
      error
    );
    return localResult(
      cleanedDescription,
      'El backend no está disponible; se aplicaron reglas locales.'
    );
  } finally {
    clearTimeout(timeout);
  }
}
