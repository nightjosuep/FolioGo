import { Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OrdenFormCard } from '@/components/OrdenFormCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { ordenScreenStyles as styles } from '@/constants/folioStyles';
import { useFolioGo } from '@/hooks/useFolioGo';

export default function HoyTabScreen() {
  const { ordenes, obtenerSugerencia, registrarOrden } = useFolioGo();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <ThemedView style={styles.header}>
            <ThemedText type="subtitle">FolioGo · Hoy</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Escribe el motivo breve; los campos sugeridos se completan solos.
            </ThemedText>
          </ThemedView>

          <OrdenFormCard
            onObtenerSugerencia={obtenerSugerencia}
            onGuardarOrden={registrarOrden}
          />

          {ordenes.length > 0 && (
            <ThemedView style={styles.header}>
              <ThemedText type="smallBold">Registradas en esta sesión</ThemedText>
              {ordenes.map((item) => (
                <ThemedView
                  key={item.id}
                  type="backgroundElement"
                  style={styles.recentItem}>
                  <ThemedText type="smallBold">{item.descripcion}</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {item.categoria} · {item.repuesto} · {item.diasEstimados}
                  </ThemedText>
                </ThemedView>
              ))}
            </ThemedView>
          )}

          {Platform.OS === 'web' && <WebBadge />}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}