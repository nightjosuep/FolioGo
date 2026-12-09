import { Platform } from "react-native";
import { orderSuggestionSchema } from "../schemas/orderSchema";
import type { OrderSuggestionResult } from "../types/stockia";
import { suggestLocally } from "./localSuggestionService";

const requestTimeoutMs = 8_000;

function getSuggestionEndpoint(): string | null {
  const apiUrl = process.env.EXPO_PUBLIC_STOCKIA_API_URL;
  if (apiUrl) return `${apiUrl.replace(/\/$/, "")}/api/suggest`;
  return Platform.OS === "web" ? "/api/suggest" : null;
}

function createLocalSuggestion(
  description: string,
  fallbackReason: string,
): OrderSuggestionResult {
  return {
    suggestion: suggestLocally(description),
    source: "local",
    fallbackReason,
  };
}

export async function suggestOrder(
  description: string,
): Promise<OrderSuggestionResult> {
  const endpoint = getSuggestionEndpoint();
  if (!endpoint) {
    return createLocalSuggestion(
      description,
      "Servidor Gemini no configurado en esta plataforma; se usaron reglas locales.",
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description }),
      signal: controller.signal,
    });
    if (!response.ok) {
      const reason =
        response.status === 503
          ? "Gemini no está configurado en el servidor; se usaron reglas locales."
          : "Gemini no respondió correctamente; se usaron reglas locales.";
      return createLocalSuggestion(description, reason);
    }

    const parsed = orderSuggestionSchema.safeParse(await response.json());
    if (!parsed.success) {
      return createLocalSuggestion(
        description,
        "La respuesta de Gemini no pasó la validación; se usaron reglas locales.",
      );
    }
    return { suggestion: parsed.data, source: "gemini" };
  } catch (error) {
    const reason =
      error instanceof Error && error.name === "AbortError"
        ? "Gemini tardó demasiado; se usaron reglas locales."
        : "No se pudo conectar con Gemini; se usaron reglas locales.";
    return createLocalSuggestion(description, reason);
  } finally {
    clearTimeout(timeout);
  }
}
