import { Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Collapsible } from '@/components/ui/collapsible';
import { InventoryCard } from '@/components/InventoryCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useStockia } from '@/hooks/useStockia';
import { useTheme } from '@/hooks/use-theme';
import {
  inventarioScreenStyles as inventoryStyles,
  ordenScreenStyles as screenStyles,
} from '@/styles/global-styles';

export default function InventoryScreen() {
  const theme = useTheme();
  const {
    applySuggestedRestock,
    inventory,
    restockApplied,
    restockDraft,
  } = useStockia();

  return (
    <ThemedView style={screenStyles.container}>
      <SafeAreaView style={screenStyles.safeArea}>
        <ScrollView contentContainerStyle={screenStyles.scrollContent}>
          <ThemedView style={screenStyles.header}>
            <ThemedText type="subtitle">Inventario inteligente</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Prioridad basada en consumo diario y plazo de reposición.
            </ThemedText>
          </ThemedView>

          {inventory.map((item) => (
            <InventoryCard key={item.id} item={item} />
          ))}

          <Collapsible title={`Borrador de reposición (${restockDraft.length})`}>
            {restockDraft.length === 0 ? (
              <ThemedText type="small">
                No hay productos que requieran reposición ahora.
              </ThemedText>
            ) : (
              restockDraft.map((item) => (
                <ThemedText key={item.productId} type="small">
                  {item.name}: pedir {item.quantity} · plazo {item.leadTimeDays} días
                </ThemedText>
              ))
            )}

            {restockDraft.length > 0 && (
              <Pressable
                onPress={applySuggestedRestock}
                style={({ pressed }) => [
                  inventoryStyles.approveButton,
                  { backgroundColor: theme.text },
                  pressed && inventoryStyles.pressed,
                ]}>
                <ThemedText type="smallBold" style={{ color: theme.background }}>
                  Aprobar pedido sugerido
                </ThemedText>
              </Pressable>
            )}

            {restockApplied && (
              <ThemedText type="small">
                Pedido aplicado al inventario local.
              </ThemedText>
            )}
          </Collapsible>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
