import { Text, View } from "react-native";
import { getDaysRemaining } from "../../services/inventoryService";
import { styles } from "../../styles/global-styles";
import type { Order, Product } from "../../types/stockia";

type Props = {
  orders: Order[];
  products: Product[];
};

export function DashboardSummary({ orders, products }: Props) {
  const activeOrders = orders.filter((order) => order.status !== "Lista").length;
  const reviewOrders = orders.filter((order) => order.status === "En revisión").length;
  const urgentProducts = products.filter(
    (product) => getDaysRemaining(product) <= 5,
  ).length;
  const readyOrders = orders.filter((order) => order.status === "Lista").length;

  return (
    <View style={[styles.heroCard, { marginTop: 20 }]}>
      <Text style={styles.heroLabel}>Órdenes activas</Text>
      <Text style={styles.heroNumber}>{String(activeOrders).padStart(2, "0")}</Text>
      <Text style={styles.heroCaption}>Todo avanza. Aquí tienes el resumen.</Text>
      <View style={styles.heroStats}>
        <View>
          <Text style={styles.heroStatNumber}>{reviewOrders}</Text>
          <Text style={styles.heroStatLabel}>Por revisar</Text>
        </View>
        <View>
          <Text style={styles.heroStatNumber}>{urgentProducts}</Text>
          <Text style={styles.heroStatLabel}>Insumos urgentes</Text>
        </View>
        <View>
          <Text style={styles.heroStatNumber}>{readyOrders}</Text>
          <Text style={styles.heroStatLabel}>Listas para entregar</Text>
        </View>
      </View>
    </View>
  );
}
