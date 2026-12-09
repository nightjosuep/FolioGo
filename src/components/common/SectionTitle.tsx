import { Pressable, Text, View } from "react-native";
import { styles } from "../../styles/global-styles";

type Props = {
  title: string;
  action?: string;
  onAction?: () => void;
};

export function SectionTitle({ title, action, onAction }: Props) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && onAction ? (
        <Pressable accessibilityRole="button" onPress={onAction}>
          <Text style={styles.sectionLink}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}