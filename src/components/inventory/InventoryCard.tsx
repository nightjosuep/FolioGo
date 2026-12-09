import { Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { inventoryStyles } from "../../styles/inventory-styles";
import type { Product } from "../../types/stockia";

type Props = {
  product: Product;
  days: number;
};

export function InventoryCard({ product, days }: Props) {
  const urgent = days <= product.leadTimeDays;
  const warning = !urgent && days <= product.leadTimeDays + 3;
  const color = urgent ? colors.red : warning ? colors.amber : colors.green;
  const fill = Math.max(5, Math.min(100, (days / 14) * 100));

  return (
    <View style={inventoryStyles.inventoryRow}>
      <View style={inventoryStyles.inventoryIcon}>
        <Text style={{ fontSize: 19 }}>{product.category === "Insumos" ? "✦" : "◈"}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={inventoryStyles.inventoryName}>{product.name}</Text>
        <Text style={inventoryStyles.inventoryCategory}>
          {product.category} · llega en {product.leadTimeDays} d
        </Text>
        <View style={inventoryStyles.progressTrack}>
          <View
            style={[
              inventoryStyles.progressFill,
              { width: `${fill}%`, backgroundColor: color },
            ]}
          />
        </View>
      </View>
      <View style={inventoryStyles.inventoryRight}>
        <Text style={inventoryStyles.stockCount}>{product.stock}</Text>
        <Text style={[inventoryStyles.stockDays, { color }]}>{Math.floor(days)} días</Text>
      </View>
    </View>
  );
}