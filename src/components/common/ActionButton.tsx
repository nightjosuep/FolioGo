import { Pressable, Text } from "react-native";
import { orderStyles } from "../../styles/order-styles";

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
};

export function ActionButton({
  label,
  onPress,
  disabled = false,
  secondary = false,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        secondary ? orderStyles.secondaryButton : orderStyles.primaryButton,
        disabled && orderStyles.disabledButton,
        pressed && !disabled ? { opacity: 0.82 } : null,
      ]}
    >
      <Text style={secondary ? orderStyles.secondaryButtonText : orderStyles.primaryButtonText}>
        {label}
      </Text>
    </Pressable>
  );
}