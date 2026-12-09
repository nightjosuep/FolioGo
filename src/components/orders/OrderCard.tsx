import { Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { orderStyles } from "../../styles/order-styles";
import type { Order } from "../../types/stockia";
import { ActionButton } from "../common/ActionButton";

type Props = {
  order: Order;
  onAdvance?: () => void;
};

export function OrderCard({ order, onAdvance }: Props) {
  const statusColor =
    order.status === "Lista"
      ? colors.green
      : order.status === "En proceso"
        ? colors.blue
        : colors.amber;
  const statusBackground =
    order.status === "Lista"
      ? colors.greenSoft
      : order.status === "En proceso"
        ? colors.blueSoft
        : colors.amberSoft;

  return (
    <View style={orderStyles.orderCard}>
      <View style={orderStyles.orderTop}>
        <Text style={orderStyles.orderId}>
          {order.id} · {order.createdAt}
        </Text>
        <View style={[orderStyles.statusPill, { backgroundColor: statusBackground }]}>
          <Text style={[orderStyles.statusText, { color: statusColor }]}>
            {order.status}
          </Text>
        </View>
      </View>
      <Text style={orderStyles.orderDescription}>{order.description}</Text>
      <Text style={orderStyles.orderMeta}>
        {order.category} · {order.part} · {order.deliveryDays} d
      </Text>
      {onAdvance && order.status !== "Lista" ? (
        <View style={{ alignSelf: "flex-start", marginTop: 12 }}>
          <ActionButton
            secondary
            label={order.status === "En revisión" ? "Iniciar trabajo" : "Marcar lista"}
            onPress={onAdvance}
          />
        </View>
      ) : null}
    </View>
  );
}