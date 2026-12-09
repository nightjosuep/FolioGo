import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Platform, Pressable, ScrollView, TextInput, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import {
  inferirSugerenciaOrden,
  ordenFormSchema,
  OrdenFormValues,
  OrdenServicio,
} from '@/constants/folioData';
import { ordenScreenStyles as styles } from '@/constants/folioStyles';
import { useTheme } from '@/hooks/use-theme';

interface OrdenFormCardProps {
  onGuardarOrden: (data: OrdenFormValues) => void;
}

function OrdenFormCard({ onGuardarOrden }: OrdenFormCardProps) {
  const theme = useTheme();
  const isDark = useColorScheme() === 'dark';

  const [autoFilled, setAutoFilled] = useState(false);
  const [guardadoOk, setGuardadoOk] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, dirtyFields },
  } = useForm<OrdenFormValues>({
    resolver: zodResolver(ordenFormSchema),
    defaultValues: {
      descripcion: '',
      categoria: '',
      repuesto: '',
      diasEstimados: '',
    },
  });

  const descripcionValue = watch('descripcion');

  useEffect(() => {
    if (!descripcionValue || descripcionValue.trim().length < 4) return;

    const timer = setTimeout(() => {
      const sugerencia = inferirSugerenciaOrden(descripcionValue);

      if (!dirtyFields.categoria) {
        setValue('categoria', sugerencia.categoria, { shouldValidate: true });
      }
      if (!dirtyFields.repuesto) {
        setValue('repuesto', sugerencia.repuesto, { shouldValidate: true });
      }
      if (!dirtyFields.diasEstimados) {
        setValue('diasEstimados', sugerencia.diasEstimados, { shouldValidate: true });
      }
      setAutoFilled(true);
    }, 350);

    return () => clearTimeout(timer);
  }, [descripcionValue, dirtyFields, setValue]);

  const onSubmit = (data: OrdenFormValues) => {
    onGuardarOrden(data);
    setGuardadoOk(true);
    setAutoFilled(false);
    reset();
  };

  const errorColor = isDark ? '#FCA5A5' : '#DC2626';

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="smallBold">Descripción del trabajo o pedido</ThemedText>
      <Controller
        control={control}
        name="descripcion"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={(text) => {
              setGuardadoOk(false);
              onChange(text);
            }}
            placeholder="Ej. Equipo mojado y sin imagen..."
            placeholderTextColor={theme.textSecondary}
            style={[styles.input, { color: theme.text, borderColor: theme.textSecondary }]}
          />
        )}
      />
      {errors.descripcion && (
        <ThemedText style={[styles.errorText, { color: errorColor }]}>
          {errors.descripcion.message}
        </ThemedText>
      )}

      <ThemedText type="smallBold">Categoría</ThemedText>
      <Controller
        control={control}
        name="categoria"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Se completa automáticamente"
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.input,
              autoFilled && styles.suggestedInput,
              { color: theme.text, borderColor: theme.textSecondary },
            ]}
          />
        )}
      />
      {errors.categoria && (
        <ThemedText style={[styles.errorText, { color: errorColor }]}>
          {errors.categoria.message}
        </ThemedText>
      )}

      <ThemedText type="smallBold">Repuesto o insumo probable</ThemedText>
      <Controller
        control={control}
        name="repuesto"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Se completa automáticamente"
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.input,
              autoFilled && styles.suggestedInput,
              { color: theme.text, borderColor: theme.textSecondary },
            ]}
          />
        )}
      />
      {errors.repuesto && (
        <ThemedText style={[styles.errorText, { color: errorColor }]}>
          {errors.repuesto.message}
        </ThemedText>
      )}

      <ThemedText type="smallBold">Tiempo estimado de entrega</ThemedText>
      <Controller
        control={control}
        name="diasEstimados"
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Ej. 2 días"
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.input,
              autoFilled && styles.suggestedInput,
              { color: theme.text, borderColor: theme.textSecondary },
            ]}
          />
        )}
      />
      {errors.diasEstimados && (
        <ThemedText style={[styles.errorText, { color: errorColor }]}>
          {errors.diasEstimados.message}
        </ThemedText>
      )}

      <Pressable
        onPress={() => {
          void handleSubmit(onSubmit)();
        }}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.text },
          pressed && styles.pressed,
        ]}>
        <ThemedText
          type="smallBold"
          style={[styles.buttonText, { color: theme.background }]}>
          Guardar folio
        </ThemedText>
      </Pressable>

      {guardadoOk && (
        <ThemedText type="small" style={styles.confirmation}>
          Folio registrado.
        </ThemedText>
      )}
    </ThemedView>
  );
}

export default function HoyTabScreen() {
  const [ordenes, setOrdenes] = useState<OrdenServicio[]>([]);

  const handleGuardarOrden = (data: OrdenFormValues) => {
    const nuevaOrden: OrdenServicio = {
      id: Date.now().toString(),
      ...data,
      fechaRegistro: 'Hoy',
    };
    setOrdenes((prev) => [nuevaOrden, ...prev]);
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">FolioGo · Hoy</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Escribe el motivo breve; los campos sugeridos se completan solos.
            </ThemedText>
          </ThemedView>

          <OrdenFormCard onGuardarOrden={handleGuardarOrden} />

          {ordenes.length > 0 && (
            <ThemedView style={styles.header}>
              <ThemedText type="smallBold">Registradas en esta sesión</ThemedText>
              {ordenes.map((item) => (
                <ThemedView
                  key={item.id}
                  type="backgroundElement"
                  style={styles.recentItem}>
                  <ThemedText type="smallBold">{item.descripcion}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.categoria} · {item.repuesto} · {item.diasEstimados}
                  </ThemedText>
                </ThemedView>
              ))}
            </ThemedView>
          )}

          {Platform.OS === 'web' && <WebBadge />}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}