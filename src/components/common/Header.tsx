import { Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { styles } from "../../styles/global-styles";

export function Header() {
  return (
    <View style={styles.header}>
      <View className="flex-row items-center gap-2">
        <View style={styles.brandMark}>
          <Text className="text-xl font-black" style={{ color: colors.lime }}>S</Text>
        </View>
        <View>
          <Text style={styles.brandName}>stockia</Text>
          <Text style={styles.brandTagline}>Taller El Punto · Local</Text>
        </View>
      </View>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>EP</Text>
      </View>
    </View>
  );
}