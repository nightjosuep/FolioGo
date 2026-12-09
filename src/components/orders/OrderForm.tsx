import { Controller } from "react-hook-form";
import { Pressable, Text, TextInput, View } from "react-native";
import { ActionButton } from "../common/ActionButton";
import { DescriptionInput } from "./DescriptionInput";
import { SuggestionPreview } from "./SuggestionPreview";
import { useOrderEntry } from "../../hooks/useOrderEntry";
import { orderStyles } from "../../styles/order-styles";
import { styles as globalStyles } from "../../styles/global-styles";
import type { OrderCategory } from "../../types/stockia";

const categories: OrderCategory[] = [
  "Reparación",
  "Diagnóstico",
  "Mantenimiento",
  "Pedido",
];

export function OrderForm() {
  const entry = useOrderEntry();
  const result = entry.result;

  return (
    <View style={globalStyles.card}>
      <Text className="font-bold" style={orderStyles.formLabel}>
        ¿Qué trabajo hay que hacer?
      </Text>
      <Controller
        control={entry.control}
        name="description"
        render={({ field }) => (
          <DescriptionInput
            value={field.value}
            onChangeText={entry.updateDescription}
          />
        )}
      />
      {entry.errors.description ? (
        <Text style={orderStyles.errorText}>{entry.errors.description.message}</Text>
      ) : null}

      {result ? (
        <>
          <SuggestionPreview
            suggestion={result.suggestion}
            source={result.source}
            fallbackReason={result.fallbackReason}
          />
          <Text style={[orderStyles.formLabel, { marginTop: 14 }]}>Categoría</Text>
          <View style={orderStyles.categoryRow}>
            {categories.map((category) => (
              <Pressable
                key={category}
                accessibilityRole="button"
                onPress={() => entry.setCategory(category)}
                style={[
                  orderStyles.categoryChip,
                  entry.category === category && orderStyles.categoryChipActive,
                ]}
              >
                <Text
                  style={[
                    orderStyles.categoryChipText,
                    entry.category === category && orderStyles.categoryChipTextActive,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={[orderStyles.formLabel, { marginTop: 12 }]}>Repuesto probable</Text>
          <Controller
            control={entry.control}
            name="part"
            render={({ field }) => (
              <TextInput
                accessibilityLabel="Repuesto probable"
                onChangeText={field.onChange}
                style={orderStyles.input}
                value={field.value}
              />
            )}
          />
          <Text style={[orderStyles.formLabel, { marginTop: 12 }]}>Días estimados</Text>
          <Controller
            control={entry.control}
            name="deliveryDays"
            render={({ field }) => (
              <TextInput
                accessibilityLabel="Días estimados de entrega"
                keyboardType="number-pad"
                maxLength={2}
                onChangeText={(value) => field.onChange(Number(value))}
                style={orderStyles.input}
                value={String(field.value)}
              />
            )}
          />
          {entry.errors.part || entry.errors.deliveryDays ? (
            <Text style={orderStyles.errorText}>
              {entry.errors.part?.message ?? entry.errors.deliveryDays?.message}
            </Text>
          ) : null}
        </>
      ) : null}

      <View style={{ marginTop: 12 }}>
        <ActionButton
          disabled={entry.isSubmitting}
          label={result ? "Confirmar y crear orden" : "Completar orden"}
          onPress={result ? entry.submitOrder : entry.requestSuggestion}
        />
      </View>
      <Text style={[globalStyles.subtitle, { fontSize: 11, textAlign: "center" }]}>
        Gemini intenta completar la orden; las reglas locales mantienen el respaldo sin conexión.
      </Text>
    </View>
  );
}
