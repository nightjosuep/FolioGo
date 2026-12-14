import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OrderCard } from '@/components/OrderCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useStockia } from '@/hooks/useStockia';
import { ordenScreenStyles as styles } from '@/styles/global-styles';
import type { OrderStatus } from '@/types/stockia';

type OrderFilter = 'Todas' | OrderStatus;
const ORDER_FILTERS: OrderFilter[] = ['Todas', 'Pendiente', 'En proceso', 'Listo'];

export default function OrdersScreen() {
  const { advanceOrderStatus, orders } = useStockia();
  const [filter, setFilter] = useState<OrderFilter>('Todas');
  const visibleOrders = useMemo(
    () => (filter === 'Todas' ? orders : orders.filter((order) => order.status === filter)),
    [filter, orders]
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Órdenes de trabajo</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Toca una orden para avanzar su estado.
            </ThemedText>
          </ThemedView>

          <View style={localStyles.filtersRow}>
            {ORDER_FILTERS.map((option) => {
              const isSelected = filter === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => setFilter(option)}
                  style={[
                    localStyles.filterChip,
                    {
                      borderColor: isSelected ? '#7394AC' : '#60646C',
                      backgroundColor: isSelected ? '#354B60' : 'transparent',
                    },
                  ]}>
                  <ThemedText type="smallBold">{option}</ThemedText>
                </Pressable>
              );
            })}
          </View>

          {visibleOrders.length === 0 ? (
            <ThemedText type="small" themeColor="textSecondary">
              No hay órdenes en este estado.
            </ThemedText>
          ) : (
            visibleOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAdvanceStatus={advanceOrderStatus}
              />
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const localStyles = StyleSheet.create({
  filtersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  filterChip: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
  },
});
