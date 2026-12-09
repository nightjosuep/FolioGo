import { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { InsumoUrgenciaCard } from '@/components/InsumoUrgenciaCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { WebBadge } from '@/components/web-badge';
import {
  aplicarReposicionCriticos,
  calcularInsumosOrdenados,
  INSUMOS_INICIALES,
  InsumoStock,
} from '@/constants/folioData';
import { inventarioScreenStyles as styles } from '@/constants/folioStyles';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function InventoryTabScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const [insumos, setInsumos] = useState<InsumoStock[]>(INSUMOS_INICIALES);
  const [borradorAprobado, setBorradorAprobado] = useState(false);

  const insumosOrdenados = useMemo(() => calcularInsumosOrdenados(insumos), [insumos]);
  const criticos = insumosOrdenados.filter((item) => item.diasRestantes <= 5);

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="subtitle">Inventario por Urgencia</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Priorizado por días estimados de vida según el consumo real.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.sectionsWrapper}>
          {insumosOrdenados.map((item) => (
            <InsumoUrgenciaCard key={item.id} item={item} />
          ))}

          <Collapsible title={`Borrador de reposición (${criticos.length} críticos)`}>
            {criticos.length === 0 ? (
              <ThemedText type="small">
                Sin insumos críticos por agotarse esta semana.
              </ThemedText>
            ) : (
              criticos.map((item) => (
                <ThemedText key={item.id} type="small">
                  • {item.nombre}: pedir {item.pedidoSugerido} unidades
                </ThemedText>
              ))
            )}

            {criticos.length > 0 && (
              <Pressable
                onPress={() => {
                  setInsumos((prev) => aplicarReposicionCriticos(prev));
                  setBorradorAprobado(true);
                }}
                style={({ pressed }) => [
                  styles.approveButton,
                  { backgroundColor: theme.text },
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="smallBold" style={{ color: theme.background }}>
                  Aplicar pedido sugerido
                </ThemedText>
              </Pressable>
            )}

            {borradorAprobado && (
              <ThemedText type="small">
                Stock actualizado con el borrador aprobado.
              </ThemedText>
            )}
          </Collapsible>
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </ThemedView>
    </ScrollView>
  );
}