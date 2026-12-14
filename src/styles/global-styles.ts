import { StyleSheet } from 'react-native';

import { STOCKIA_PALETTE } from '@/constants/Colors';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export const globalStyles = StyleSheet.create({
  ordenContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: STOCKIA_PALETTE.inkDark,
  },
  ordenSafeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
  },
  ordenScrollContent: {
    gap: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.six,
  },
  ordenHeader: {
    gap: Spacing.one,
    backgroundColor: 'transparent',
  },
  ordenCard: {
    gap: Spacing.two,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    backgroundColor: STOCKIA_PALETTE.slateDeep,
    borderWidth: 1,
    borderColor: 'rgba(184, 208, 222, 0.22)',
  },
  ordenInput: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginBottom: Spacing.one,
    backgroundColor: STOCKIA_PALETTE.inkDark,
    borderColor: STOCKIA_PALETTE.steelBlue,
    color: STOCKIA_PALETTE.frostWhite,
  },
  ordenSuggestedInput: {
    borderStyle: 'dashed',
    borderColor: STOCKIA_PALETTE.iceBlue,
    backgroundColor: 'rgba(16, 24, 32, 0.78)',
  },
  ordenErrorText: {
    fontSize: 12,
    marginBottom: Spacing.one,
  },
  ordenButton: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    backgroundColor: STOCKIA_PALETTE.iceBlue,
  },
  ordenButtonText: {
    textTransform: 'uppercase',
    color: STOCKIA_PALETTE.inkDark,
  },
  ordenPressed: {
    opacity: 0.78,
  },
  ordenConfirmation: {
    textAlign: 'center',
    marginTop: Spacing.one,
    color: STOCKIA_PALETTE.iceBlue,
  },
  ordenRecentItem: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
    backgroundColor: STOCKIA_PALETTE.slateDeep,
    borderWidth: 1,
    borderColor: 'rgba(184, 208, 222, 0.18)',
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  inventarioScrollView: {
    flex: 1,
    backgroundColor: STOCKIA_PALETTE.inkDark,
  },
  inventarioContentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  inventarioContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    backgroundColor: STOCKIA_PALETTE.inkDark,
  },
  inventarioTitleContainer: {
    gap: Spacing.two,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
    backgroundColor: 'transparent',
  },
  inventarioCenterText: {
    textAlign: 'center',
    color: STOCKIA_PALETTE.iceBlue,
  },
  inventarioSectionsWrapper: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    backgroundColor: 'transparent',
  },
  inventarioItemCard: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: 'rgba(184, 208, 222, 0.16)',
    backgroundColor: STOCKIA_PALETTE.slateDeep,
  },
  inventarioItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inventarioItemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    flex: 1,
    paddingRight: Spacing.two,
  },
  inventarioBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.two,
    paddingVertical: 3,
    borderRadius: 999,
  },
  inventarioProgressTrack: {
    width: '100%',
    height: 6,
    borderRadius: 999,
    marginTop: Spacing.one,
    overflow: 'hidden',
    backgroundColor: 'rgba(16, 24, 32, 0.65)',
  },
  inventarioProgressFill: {
    height: '100%',
    borderRadius: 999,
  },
  inventarioMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  inventarioApproveButton: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    backgroundColor: STOCKIA_PALETTE.iceBlue,
  },
  inventarioPressed: {
    opacity: 0.78,
  },
});

export const ordenScreenStyles = {
  container: globalStyles.ordenContainer,
  safeArea: globalStyles.ordenSafeArea,
  scrollContent: globalStyles.ordenScrollContent,
  header: globalStyles.ordenHeader,
  card: globalStyles.ordenCard,
  input: globalStyles.ordenInput,
  suggestedInput: globalStyles.ordenSuggestedInput,
  errorText: globalStyles.ordenErrorText,
  button: globalStyles.ordenButton,
  buttonText: globalStyles.ordenButtonText,
  pressed: globalStyles.ordenPressed,
  confirmation: globalStyles.ordenConfirmation,
  recentItem: globalStyles.ordenRecentItem,
  orderRow: globalStyles.orderRow,
};

export const inventarioScreenStyles = {
  scrollView: globalStyles.inventarioScrollView,
  contentContainer: globalStyles.inventarioContentContainer,
  container: globalStyles.inventarioContainer,
  titleContainer: globalStyles.inventarioTitleContainer,
  centerText: globalStyles.inventarioCenterText,
  sectionsWrapper: globalStyles.inventarioSectionsWrapper,
  itemCard: globalStyles.inventarioItemCard,
  itemHeader: globalStyles.inventarioItemHeader,
  itemTitleRow: globalStyles.inventarioItemTitleRow,
  badge: globalStyles.inventarioBadge,
  progressTrack: globalStyles.inventarioProgressTrack,
  progressFill: globalStyles.inventarioProgressFill,
  metaRow: globalStyles.inventarioMetaRow,
  approveButton: globalStyles.inventarioApproveButton,
  pressed: globalStyles.inventarioPressed,
};
