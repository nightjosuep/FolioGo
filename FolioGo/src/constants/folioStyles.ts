import { StyleSheet } from 'react-native';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export function getUrgencyColors(diasRestantes: number, isDark: boolean) {
  if (diasRestantes <= 3) {
    return {
      borderColor: isDark ? '#F87171' : '#DC2626',
      badgeBg: isDark ? 'rgba(248, 113, 113, 0.18)' : 'rgba(220, 38, 38, 0.12)',
      badgeText: isDark ? '#FCA5A5' : '#991B1B',
    };
  }
  if (diasRestantes <= 7) {
    return {
      borderColor: isDark ? '#FBBF24' : '#D97706',
      badgeBg: isDark ? 'rgba(251, 191, 36, 0.18)' : 'rgba(217, 119, 6, 0.12)',
      badgeText: isDark ? '#FDE68A' : '#92400E',
    };
  }
  return {
    borderColor: isDark ? '#34D399' : '#059669',
    badgeBg: isDark ? 'rgba(52, 211, 153, 0.18)' : 'rgba(5, 150, 105, 0.12)',
    badgeText: isDark ? '#A7F3D0' : '#065F46',
  };
}

export const ordenScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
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
  },
  card: {
    gap: Spacing.two,
    padding: Spacing.four,
    borderRadius: Spacing.four,
  },
  input: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginBottom: Spacing.one,
  },
  suggestedInput: {
    borderStyle: 'dashed',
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
  },
  buttonText: {
    textTransform: 'uppercase',
  },
  pressed: {
    opacity: 0.75,
  },
  confirmation: {
    textAlign: 'center',
    marginTop: Spacing.one,
  },
  recentItem: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
});

export const inventarioScreenStyles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.two,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
  },
  centerText: {
    textAlign: 'center',
  },
  sectionsWrapper: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  itemCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
    borderLeftWidth: 4,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
    borderRadius: Spacing.two,
  },
  approveButton: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});