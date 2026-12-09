import { Text, View } from "react-native";
import { orderStyles } from "../../styles/order-styles";
import type { OrderSuggestionResult } from "../../types/stockia";

type Props = {
  suggestion: OrderSuggestionResult["suggestion"];
  source: OrderSuggestionResult["source"];
  fallbackReason?: string;
};

export function SuggestionPreview({ suggestion, source, fallbackReason }: Props) {
  return (
    <View style={orderStyles.suggestionBox}>
      <Text style={orderStyles.suggestionTitle}>Sugerencia lista para confirmar</Text>
      <Text style={orderStyles.suggestionText}>
        {suggestion.category} · {suggestion.part} · entrega en {suggestion.deliveryDays} días
      </Text>
      <Text style={orderStyles.suggestionText}>
        {source === "gemini" ? "Sugerencia de Gemini" : "Respaldo local"}
      </Text>
      {fallbackReason ? (
        <Text style={orderStyles.errorText}>{fallbackReason}</Text>
      ) : null}
    </View>
  );
}