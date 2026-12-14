import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OrderCard } from '@/components/OrderCard';
import { OrderForm } from '@/components/OrderForm';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ordenScreenStyles as styles } from '@/styles/global-styles';
import { useStockia } from '@/hooks/useStockia';

export default function TodayScreen() {
  const { addOrder, advanceOrderStatus, businessName, orders } = useStockia();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">Stockia · Hoy</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {businessName} · Describe el trabajo y Stockia completa la orden.
            </ThemedText>
          </ThemedView>

          <OrderForm onSave={addOrder} />

          {orders.length > 0 && (
            <ThemedView style={styles.header}>
              <ThemedText type="smallBold">Órdenes recientes</ThemedText>
              {orders.slice(0, 2).map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onAdvanceStatus={advanceOrderStatus}
                />
              ))}
            </ThemedView>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
