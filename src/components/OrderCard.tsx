import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ordenScreenStyles as styles } from '@/styles/global-styles';
import type { Order } from '@/types/stockia';

interface OrderCardProps {
  order: Order;
  onAdvanceStatus: (orderId: string) => void;
}

export function OrderCard({ order, onAdvanceStatus }: OrderCardProps) {
  return (
    <Pressable
      onPress={() => onAdvanceStatus(order.id)}
      style={({ pressed }) => [pressed && styles.pressed]}>
      <ThemedView type="backgroundElement" style={styles.recentItem}>
        <View style={styles.orderRow}>
          <ThemedText type="smallBold">{order.description}</ThemedText>
          <ThemedText type="smallBold">{order.status}</ThemedText>
        </View>
        <ThemedText type="small" themeColor="textSecondary">
          {order.category} · {order.suggestedPart}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Entrega: {order.estimatedDays} · {order.date}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Toca para avanzar el estado.
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}
