import { TextInput } from "react-native";
import { colors } from "../../constants/colors";
import { orderStyles } from "../../styles/order-styles";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

export function DescriptionInput({ value, onChangeText }: Props) {
  return (
    <TextInput
      accessibilityLabel="Descripción de la orden"
      maxLength={240}
      multiline
      onChangeText={onChangeText}
      placeholder="Ej. Equipo mojado, enciende pero no da imagen…"
      placeholderTextColor={colors.muted}
      returnKeyType="default"
      style={[orderStyles.input, orderStyles.descriptionInput]}
      value={value}
    />
  );
}