import { useMemo } from "react";
import { ScrollView, Text } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  DashboardSummary,
  Header,
  InventoryCard,
  OrderCard,
  OrderForm,
  SectionTitle,
} from "../../components";
import { useStockia } from "../../hooks/useStockia";
import { getDaysRemaining } from "../../services/inventoryService";
import { styles } from "../../styles/global-styles";

export default function HomeScreen() {
  const { orders, products } = useStockia();
  const criticalProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => getDaysRemaining(a) - getDaysRemaining(b))
        .slice(0, 2),
    [products],
  );
  const today = new Intl.DateTimeFormat("es", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })
    .format(new Date())
    .toLocaleUpperCase("es");

  return (
    <SafeAreaView edges={["top"]} style={styles.page}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Header />
        <Text style={styles.eyebrow}>{today} · TALLER EL PUNTO</Text>
        <Text style={styles.title}>Tu taller, en orden.</Text>
        <Text style={styles.subtitle}>Esto es lo que necesita tu atención hoy.</Text>
        <DashboardSummary orders={orders} products={products} />

        <SectionTitle title="Nueva orden" />
        <OrderForm />

        <SectionTitle
          title="Stock que necesita atención"
          action="Ver todo"
          onAction={() => router.navigate("/inventory")}
        />
        {criticalProducts.map((product) => (
          <InventoryCard
            key={product.id}
            product={product}
            days={getDaysRemaining(product)}
          />
        ))}

        <SectionTitle
          title="Órdenes recientes"
          action="Ver órdenes"
          onAction={() => router.navigate("/orders")}
        />
        {orders.slice(0, 2).map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
