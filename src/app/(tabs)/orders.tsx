import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header, OrderCard } from "../../components";
import { styles } from "../../styles/global-styles";
import { inventoryStyles } from "../../styles/inventory-styles";
import { useStockia } from "../../hooks/useStockia";
import type { OrderStatus } from "../../types/stockia";

const filters = ["Todas", "En revisión", "En proceso", "Lista"] as const;
type Filter = (typeof filters)[number];

export default function OrdersScreen() {
  const { orders, advanceOrder } = useStockia();
  const [filter, setFilter] = useState<Filter>("Todas");
  const visibleOrders = useMemo(
    () =>
      orders.filter(
        (order) => filter === "Todas" || order.status === (filter as OrderStatus),
      ),
    [orders, filter],
  );

  return (
    <SafeAreaView edges={["top"]} style={styles.page}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header />
        <Text style={styles.eyebrow}>EL TRABAJO DE TU TALLER</Text>
        <Text style={styles.title}>Órdenes</Text>
        <Text style={styles.subtitle}>
          {orders.length} órdenes · {orders.filter((order) => order.status !== "Lista").length} en curso
        </Text>

        <View style={[inventoryStyles.chipRow, { marginTop: 22 }]}>
          {filters.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              onPress={() => setFilter(item)}
              style={[
                inventoryStyles.chip,
                filter === item && inventoryStyles.chipActive,
              ]}
            >
              <Text
                style={[
                  inventoryStyles.chipText,
                  filter === item && inventoryStyles.chipTextActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        {visibleOrders.length ? (
          visibleOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onAdvance={
                order.status === "Lista" ? undefined : () => advanceOrder(order.id)
              }
            />
          ))
        ) : (
          <View style={[styles.card, { alignItems: "center", paddingVertical: 28 }]}>
            <Text style={styles.sectionTitle}>No hay órdenes en esta etapa</Text>
            <Text style={[styles.subtitle, { textAlign: "center" }]}>
              Prueba con otro filtro o registra una nueva orden.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
