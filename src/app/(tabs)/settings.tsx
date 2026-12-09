import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../components";
import { colors } from "../../constants/colors";
import { styles } from "../../styles/global-styles";
import { inventoryStyles } from "../../styles/inventory-styles";

export default function SettingsScreen() {
  return (
    <SafeAreaView edges={["top"]} style={styles.page}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header />
        <Text style={styles.eyebrow}>TU NEGOCIO, TU FORMA DE TRABAJAR</Text>
        <Text style={styles.title}>Ajustes</Text>
        <Text style={styles.subtitle}>Una herramienta sencilla para el día a día.</Text>

        <View style={[styles.card, { marginTop: 22 }]}>
          <Text style={styles.sectionTitle}>Taller El Punto</Text>
          <Text style={styles.subtitle}>Reparación de celulares · Negocio local</Text>
          <View style={inventoryStyles.settingRow}>
            <View style={{ flex: 1, paddingRight: 14 }}>
              <Text style={inventoryStyles.settingTitle}>Sugerencias locales</Text>
              <Text style={inventoryStyles.settingSubtitle}>
                Completa órdenes con reglas integradas, incluso si no hay internet.
              </Text>
            </View>
            <Text style={{ color: colors.green, fontSize: 12, fontWeight: "800" }}>ACTIVO</Text>
          </View>
          <View style={[inventoryStyles.settingRow, { borderBottomWidth: 0 }]}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={inventoryStyles.settingTitle}>Predicción de inventario</Text>
              <Text style={inventoryStyles.settingSubtitle}>
                Priorizamos por consumo diario y tiempo de reposición.
              </Text>
            </View>
            <Text style={{ color: colors.green, fontSize: 18, fontWeight: "800" }}>●</Text>
          </View>
        </View>

        <View style={inventoryStyles.infoBox}>
          <Text style={[inventoryStyles.settingTitle, { marginBottom: 5 }]}>IA que acompaña, no estorba</Text>
          <Text style={inventoryStyles.infoText}>
            En esta versión, las sugerencias se calculan en el dispositivo con reglas locales. No se
            envían descripciones ni datos del negocio a servicios externos. La conexión con Gemini
            queda preparada para una siguiente integración segura.
          </Text>
        </View>
        <Text style={{ color: colors.muted, fontSize: 11, textAlign: "center", marginTop: 24 }}>
          Stockia · Hecho para quienes hacen que todo funcione.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
