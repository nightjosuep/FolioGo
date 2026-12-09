import { useColorScheme, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { InsumoStock } from '@/constants/folioData';
import { getUrgencyColors, inventarioScreenStyles as styles } from '@/constants/folioStyles';

interface Props {
  item: InsumoStock & { diasRestantes: number };
}

export function InsumoUrgenciaCard({ item }: Props) {
  const isDark = useColorScheme() === 'dark';
  const colors = getUrgencyColors(item.diasRestantes, isDark);

  return (
    <ThemedView
      type="backgroundElement"
      style={[styles.itemCard, { borderLeftColor: colors.borderColor }]}>
      <View style={styles.itemHeader}>
        <ThemedText type="smallBold">{item.nombre}</ThemedText>
        <View style={[styles.badge, { backgroundColor: colors.badgeBg }]}>
          <ThemedText type="smallBold" style={{ color: colors.badgeText }}>
            ~{item.diasRestantes}d
          </ThemedText>
        </View>
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        Stock actual: {item.stock} · Ritmo: {item.consumoDiario}/día
      </ThemedText>
    </ThemedView>
  );
}