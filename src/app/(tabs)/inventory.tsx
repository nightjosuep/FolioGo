import { useMemo, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActionButton, Header, InventoryCard, SectionTitle } from "../../components";
import { currency } from "../../utils/currency";
import { getDaysRemaining } from "../../services/inventoryService";
import { styles } from "../../styles/global-styles";
import { inventoryStyles } from "../../styles/inventory-styles";
import { useStockia } from "../../hooks/useStockia";

export default function InventoryScreen() {
  const { products, restockDraft, approveRestock } = useStockia();
  const [draftApproved, setDraftApproved] = useState(false);
  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => getDaysRemaining(a) - getDaysRemaining(b)),
    [products],
  );
  const total = restockDraft.reduce((sum, item) => sum + item.total, 0);

  function handleApprove() {
    Alert.alert(
      "¿Aprobar reposición?",
      `Se sumarán los insumos sugeridos al inventario. Total estimado: ${currency(total)}.`,
      [
        { text: "Revisar luego", style: "cancel" },
        {
          text: "Aprobar",
          onPress: () => {
            approveRestock();
            setDraftApproved(true);
          },
        },
      ],
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.page}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header />
        <Text style={styles.eyebrow}>INVENTARIO INTELIGENTE</Text>
        <Text style={styles.title}>Stock real, a tiempo.</Text>
        <Text style={styles.subtitle}>
          Ordenado por días de vida, no por nombre ni por una cantidad fija.
        </Text>

        <View style={[styles.card, { marginTop: 20, marginBottom: 5 }]}>
          <Text style={styles.eyebrow}>PRÓXIMA REPOSICIÓN</Text>
          <Text style={[styles.title, { fontSize: 22, lineHeight: 28 }]}>
            {restockDraft.length} insumos en el borrador
          </Text>
          <Text style={styles.subtitle}>
            Compra sugerida para cubrir el consumo y el tiempo de entrega.
          </Text>
          <View style={{ marginTop: 14 }}>
            <ActionButton
              label={
                draftApproved
                  ? "Reposición aplicada al inventario"
                  : `Aprobar compra · ${currency(total)}`
              }
              onPress={handleApprove}
              disabled={draftApproved || restockDraft.length === 0}
            />
          </View>
        </View>

        <SectionTitle title="Borrador de compra" />
        {restockDraft.length ? (
          restockDraft.map(({ product, quantity, total: itemTotal }) => (
            <View key={product.id} style={[styles.card, { marginBottom: 9, padding: 14 }]}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={inventoryStyles.inventoryName}>{product.name}</Text>
                  <Text style={inventoryStyles.inventoryCategory}>
                    Comprar {quantity} {product.unit}
                  </Text>
                </View>
                <Text style={[inventoryStyles.stockCount, { fontSize: 13 }]}>
                  {currency(itemTotal)}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.card}>
            <Text style={styles.subtitle}>El inventario tiene cobertura suficiente por ahora.</Text>
          </View>
        )}

        <SectionTitle title="Todos los insumos" />
        {sortedProducts.map((product) => (
          <InventoryCard
            key={product.id}
            product={product}
            days={getDaysRemaining(product)}
          />
        ))}
        <View style={inventoryStyles.infoBox}>
          <Text style={inventoryStyles.infoText}>
            Los días restantes se calculan con el consumo diario estimado. La sugerencia de compra
            considera cuánto tarda en llegar cada producto y busca cubrir al menos 14 días.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
