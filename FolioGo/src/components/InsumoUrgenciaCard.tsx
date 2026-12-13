import { useColorScheme, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { InsumoStock } from '@/constants/folioData';
import {
  FOLIO_PALETTE,
  getUrgencyColors,
  inventarioScreenStyles as styles,
} from '@/constants/folioStyles';

interface Props {
  item: InsumoStock & { diasRestantes: number };
}

export function InsumoUrgenciaCard({ item }: Props) {
  const isDark = useColorScheme() === 'dark';
  const colors = getUrgencyColors(item.diasRestantes, isDark);

  const porcentajeAutonomia = Math.max(
    8,
    Math.min(100, Math.round((item.diasRestantes / 14) * 100))
  );

  const indicadorUrgencia =
    item.diasRestantes <= 3 ? '!' : item.diasRestantes <= 7 ? '◔' : '✓';

  return (
    <ThemedView
      type="backgroundElement"
      style={[styles.itemCard, { borderLeftColor: colors.borderColor }]}>
      <View style={styles.itemHeader}>
        <View style={styles.itemTitleRow}>
          <ThemedText type="smallBold" style={{ color: FOLIO_PALETTE.frostWhite }}>
            {item.nombre}
          </ThemedText>
        </View>

        <View style={[styles.badge, { backgroundColor: colors.badgeBg }]}>
          <ThemedText type="smallBold" style={{ color: colors.badgeText }}>
            {indicadorUrgencia} ~{item.diasRestantes}d
          </ThemedText>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${porcentajeAutonomia}%`,
              backgroundColor: colors.barColor,
            },
          ]}
        />
      </View>

      <View style={styles.metaRow}>
        <ThemedText type="small" style={{ color: FOLIO_PALETTE.iceBlue }}>
          Stock: {item.stock} u.
        </ThemedText>
        <ThemedText type="small" style={{ color: FOLIO_PALETTE.steelBlue }}>
          Consumo: {item.consumoDiario}/día
        </ThemedText>
      </View>
    </ThemedView>
  );
}