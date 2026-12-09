import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import {
  orderDescriptionSchema,
  orderSuggestionSchema,
} from "../../schemas/orderSchema";

const requestSchema = z.object({ description: orderDescriptionSchema });
const responseSchema = {
  type: "object",
  properties: {
    category: {
      type: "string",
      enum: ["Reparación", "Diagnóstico", "Mantenimiento", "Pedido"],
    },
    part: { type: "string" },
    deliveryDays: { type: "integer" },
  },
  required: ["category", "part", "deliveryDays"],
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON válido." }, { status: 400 });
  }

  const parsedRequest = requestSchema.safeParse(body);
  if (!parsedRequest.success) {
    return Response.json({ error: "La descripción no es válida." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "La clave de Gemini falta en el servidor." },
      { status: 503 },
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const interaction = await ai.interactions.create({
      model: process.env.GEMINI_MODEL || "gemini-4-hydrogen",
      input: `Clasifica esta orden de taller. Usa solo una categoría válida y elige un repuesto probable. Estima días de entrega como entero positivo. Descripción: ${parsedRequest.data.description}`,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: responseSchema,
      },
    });
    const suggestion = orderSuggestionSchema.parse(
      JSON.parse(interaction.output_text ?? ""),
    );
    return Response.json(suggestion);
  } catch (error) {
    console.error("La solicitud a Gemini falló.", error);
    return Response.json(
      { error: "Gemini no pudo generar una sugerencia válida." },
      { status: 502 },
    );
  }
}
