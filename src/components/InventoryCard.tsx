import { useColorScheme, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { STOCKIA_PALETTE, getUrgencyColors } from '@/constants/Colors';
import type { InventoryProjection } from '@/types/stockia';
import { inventarioScreenStyles as styles } from '@/styles/global-styles';

interface Props {
  item: InventoryProjection;
}

export function InventoryCard({ item }: Props) {
  const isDark = useColorScheme() === 'dark';
  const colors = getUrgencyColors(
    item.daysRemaining,
    isDark,
    item.reorderThresholdDays
  );

  const autonomyPercentage = Math.max(
    8,
    Math.min(100, Math.round((item.daysRemaining / 14) * 100))
  );

  const urgencyIndicator = item.isCritical ? '!' : item.daysRemaining <= item.reorderThresholdDays + 5 ? '◔' : '✓';
  const daysLabel = Number.isFinite(item.daysRemaining)
    ? `${Math.ceil(item.daysRemaining)} días`
    : 'Sin consumo reciente';

  return (
    <ThemedView
      type="backgroundElement"
      style={[styles.itemCard, { borderLeftColor: colors.borderColor }]}>
      <View style={styles.itemHeader}>
        <View style={styles.itemTitleRow}>
          <ThemedText type="smallBold" style={{ color: STOCKIA_PALETTE.frostWhite }}>
            {item.name}
          </ThemedText>
        </View>

        <View style={[styles.badge, { backgroundColor: colors.badgeBg }]}>
          <ThemedText type="smallBold" style={{ color: colors.badgeText }}>
            {urgencyIndicator} {item.isCritical ? 'Crítico' : 'Estable'}
          </ThemedText>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${autonomyPercentage}%`,
              backgroundColor: colors.barColor,
            },
          ]}
        />
      </View>

      <View style={styles.metaRow}>
        <ThemedText type="small" style={{ color: STOCKIA_PALETTE.iceBlue }}>
          Stock: {item.stock} u.
        </ThemedText>
        <ThemedText type="small" style={{ color: STOCKIA_PALETTE.steelBlue }}>
          Consumo: {item.dailyConsumption}/día
        </ThemedText>
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        Cobertura: {daysLabel} · reposición: {item.leadTimeDays} días
      </ThemedText>
    </ThemedView>
  );
}