import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Pressable, TextInput } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { orderSchema, type OrderFormValues } from '@/schemas/orderSchema';
import { ordenScreenStyles as styles } from '@/styles/global-styles';
import { useStockia } from '@/hooks/useStockia';
import { useTheme } from '@/hooks/use-theme';
import type { OrderSuggestion } from '@/types/stockia';

interface OrderFormProps {
  onSave: (order: OrderFormValues) => void;
}

type SuggestionState =
  | { status: 'idle' }
  | { status: 'loading'; description: string }
  | { status: 'ready'; description: string; suggestion: OrderSuggestion };

export function OrderForm({ onSave }: OrderFormProps) {
  const theme = useTheme();
  const { requestOrderSuggestion } = useStockia();
  const [suggestionState, setSuggestionState] = useState<SuggestionState>({
    status: 'idle',
  });
  const {
    control,
    handleSubmit,
    getFieldState,
    getValues,
    reset,
    setValue,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      description: '',
      category: '',
      suggestedPart: '',
      estimatedDays: '',
    },
  });

  const description = useWatch({ control, name: 'description' });
  const cleanedDescription = description.trim();
  const currentSuggestionState =
    suggestionState.status !== 'idle' &&
    suggestionState.description === cleanedDescription
      ? suggestionState
      : { status: 'idle' as const };

  useEffect(() => {
    if (cleanedDescription.length < 4) {
      return;
    }

    let isCurrentRequest = true;
    const timer = setTimeout(async () => {
      setSuggestionState({ status: 'loading', description: cleanedDescription });
      const suggestion = await requestOrderSuggestion(cleanedDescription);
      if (!isCurrentRequest || getValues('description').trim() !== cleanedDescription) {
        return;
      }

      if (!getFieldState('category').isDirty) {
        setValue('category', suggestion.category, { shouldValidate: true });
      }
      if (!getFieldState('suggestedPart').isDirty) {
        setValue('suggestedPart', suggestion.suggestedPart, { shouldValidate: true });
      }
      if (!getFieldState('estimatedDays').isDirty) {
        setValue('estimatedDays', suggestion.estimatedDays, { shouldValidate: true });
      }
      setSuggestionState({ status: 'ready', description: cleanedDescription, suggestion });
    }, 650);

    return () => {
      isCurrentRequest = false;
      clearTimeout(timer);
    };
  }, [cleanedDescription, getFieldState, getValues, requestOrderSuggestion, setValue]);

  const submitOrder = handleSubmit((values) => {
    onSave(values);
    reset();
  });

  const inputStyle = (isSuggested: boolean) => [
    styles.input,
    isSuggested && currentSuggestionState.status === 'ready' && styles.suggestedInput,
    { color: theme.text, borderColor: theme.textSecondary },
  ];

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="smallBold">Descripción del trabajo o pedido</ThemedText>
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Ej. Equipo mojado y sin imagen..."
            placeholderTextColor={theme.textSecondary}
            style={inputStyle(false)}
          />
        )}
      />
      {errors.description && (
        <ThemedText style={[styles.errorText, { color: '#DC2626' }]}>
          {errors.description.message}
        </ThemedText>
      )}

      <ThemedText type="smallBold">Categoría</ThemedText>
      <Controller
        control={control}
        name="category"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Se completa automáticamente"
            placeholderTextColor={theme.textSecondary}
            style={inputStyle(true)}
          />
        )}
      />
      {errors.category && (
        <ThemedText style={[styles.errorText, { color: '#DC2626' }]}>
          {errors.category.message}
        </ThemedText>
      )}

      <ThemedText type="smallBold">Repuesto o insumo probable</ThemedText>
      <Controller
        control={control}
        name="suggestedPart"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Se completa automáticamente"
            placeholderTextColor={theme.textSecondary}
            style={inputStyle(true)}
          />
        )}
      />
      {errors.suggestedPart && (
        <ThemedText style={[styles.errorText, { color: '#DC2626' }]}>
          {errors.suggestedPart.message}
        </ThemedText>
      )}

      <ThemedText type="smallBold">Tiempo estimado de entrega</ThemedText>
      <Controller
        control={control}
        name="estimatedDays"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Ej. 2 días"
            placeholderTextColor={theme.textSecondary}
            style={inputStyle(true)}
          />
        )}
      />
      {errors.estimatedDays && (
        <ThemedText style={[styles.errorText, { color: '#DC2626' }]}>
          {errors.estimatedDays.message}
        </ThemedText>
      )}

      {currentSuggestionState.status === 'loading' && (
        <ThemedText type="small" themeColor="textSecondary">
          Preparando sugerencias…
        </ThemedText>
      )}
      {currentSuggestionState.status === 'ready' && (
        <ThemedText type="small" themeColor="textSecondary">
          {currentSuggestionState.suggestion.source === 'gemini'
            ? 'Campos sugeridos automáticamente.'
            : currentSuggestionState.suggestion.fallbackReason}
        </ThemedText>
      )}

      <Pressable
        onPress={() => {
          void submitOrder();
        }}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.text },
          pressed && styles.pressed,
        ]}>
        <ThemedText
          type="smallBold"
          style={[styles.buttonText, { color: theme.background }]}>
          Guardar orden
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}
