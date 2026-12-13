import { StyleSheet } from 'react-native';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export const FOLIO_PALETTE = {
  inkDark: '#101820',
  slateDeep: '#354B60',
  steelBlue: '#7394AC',
  iceBlue: '#B8D0DE',
  frostWhite: '#F0F5F7',
} as const;

export function getUrgencyColors(diasRestantes: number, isDark: boolean) {
  if (diasRestantes <= 3) {
    return {
      borderColor: isDark ? '#F87171' : '#DC2626',
      badgeBg: isDark ? 'rgba(248, 113, 113, 0.22)' : 'rgba(220, 38, 38, 0.14)',
      badgeText: isDark ? '#FCA5A5' : '#991B1B',
      barColor: isDark ? '#F87171' : '#DC2626',
    };
  }
  if (diasRestantes <= 7) {
    return {
      borderColor: isDark ? FOLIO_PALETTE.iceBlue : FOLIO_PALETTE.steelBlue,
      badgeBg: isDark
        ? 'rgba(184, 208, 222, 0.2)'
        : 'rgba(115, 148, 172, 0.18)',
      badgeText: isDark ? FOLIO_PALETTE.frostWhite : FOLIO_PALETTE.slateDeep,
      barColor: FOLIO_PALETTE.iceBlue,
    };
  }
  return {
    borderColor: isDark ? '#34D399' : '#059669',
    badgeBg: isDark ? 'rgba(52, 211, 153, 0.2)' : 'rgba(5, 150, 105, 0.14)',
    badgeText: isDark ? '#A7F3D0' : '#065F46',
    barColor: isDark ? '#34D399' : '#059669',
  };
}

export const ordenScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: FOLIO_PALETTE.inkDark,
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
  },
  scrollContent: {
    gap: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.six,
  },
  header: {
    gap: Spacing.one,
    backgroundColor: 'transparent',
  },
  card: {
    gap: Spacing.two,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    backgroundColor: FOLIO_PALETTE.slateDeep,
    borderWidth: 1,
    borderColor: 'rgba(184, 208, 222, 0.22)',
  },
  input: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginBottom: Spacing.one,
    backgroundColor: FOLIO_PALETTE.inkDark,
    borderColor: FOLIO_PALETTE.steelBlue,
    color: FOLIO_PALETTE.frostWhite,
  },
  suggestedInput: {
    borderStyle: 'dashed',
    borderColor: FOLIO_PALETTE.iceBlue,
    backgroundColor: 'rgba(16, 24, 32, 0.78)',
  },
  errorText: {
    fontSize: 12,
    marginBottom: Spacing.one,
  },
  button: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    backgroundColor: FOLIO_PALETTE.iceBlue,
  },
  buttonText: {
    textTransform: 'uppercase',
    color: FOLIO_PALETTE.inkDark,
  },
  pressed: {
    opacity: 0.78,
  },
  confirmation: {
    textAlign: 'center',
    marginTop: Spacing.one,
    color: FOLIO_PALETTE.iceBlue,
  },
  recentItem: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
    backgroundColor: FOLIO_PALETTE.slateDeep,
    borderWidth: 1,
    borderColor: 'rgba(184, 208, 222, 0.18)',
  },
});

export const inventarioScreenStyles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: FOLIO_PALETTE.inkDark,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    backgroundColor: FOLIO_PALETTE.inkDark,
  },
  titleContainer: {
    gap: Spacing.two,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
    backgroundColor: 'transparent',
  },
  centerText: {
    textAlign: 'center',
    color: FOLIO_PALETTE.iceBlue,
  },
  sectionsWrapper: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    backgroundColor: 'transparent',
  },
  itemCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: 'rgba(184, 208, 222, 0.16)',
    backgroundColor: FOLIO_PALETTE.slateDeep,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    flex: 1,
    paddingRight: Spacing.two,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.two,
    paddingVertical: 3,
    borderRadius: 999,
  },
  progressTrack: {
    width: '100%',
    height: 6,
    borderRadius: 999,
    marginTop: Spacing.one,
    overflow: 'hidden',
    backgroundColor: 'rgba(16, 24, 32, 0.65)',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  approveButton: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    backgroundColor: FOLIO_PALETTE.iceBlue,
  },
  pressed: {
    opacity: 0.78,
  },
});