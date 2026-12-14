export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const STOCKIA_PALETTE = {
  inkDark: '#101820',
  slateDeep: '#354B60',
  steelBlue: '#7394AC',
  iceBlue: '#B8D0DE',
  frostWhite: '#F0F5F7',
} as const;

export function getUrgencyColors(
  daysRemaining: number,
  isDark: boolean,
  reorderThresholdDays: number
) {
  if (daysRemaining <= reorderThresholdDays) {
    return {
      borderColor: isDark ? '#F87171' : '#DC2626',
      badgeBg: isDark ? 'rgba(248, 113, 113, 0.22)' : 'rgba(220, 38, 38, 0.14)',
      badgeText: isDark ? '#FCA5A5' : '#991B1B',
      barColor: isDark ? '#F87171' : '#DC2626',
    };
  }
  if (daysRemaining <= reorderThresholdDays + 5) {
    return {
      borderColor: isDark ? STOCKIA_PALETTE.iceBlue : STOCKIA_PALETTE.steelBlue,
      badgeBg: isDark
        ? 'rgba(184, 208, 222, 0.2)'
        : 'rgba(115, 148, 172, 0.18)',
      badgeText: isDark ? STOCKIA_PALETTE.frostWhite : STOCKIA_PALETTE.slateDeep,
      barColor: STOCKIA_PALETTE.iceBlue,
    };
  }
  return {
    borderColor: isDark ? '#34D399' : '#059669',
    badgeBg: isDark ? 'rgba(52, 211, 153, 0.2)' : 'rgba(5, 150, 105, 0.14)',
    badgeText: isDark ? '#A7F3D0' : '#065F46',
    barColor: isDark ? '#34D399' : '#059669',
  };
}
