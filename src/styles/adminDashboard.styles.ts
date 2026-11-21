import { StyleSheet } from "react-native";

import { Colors, FontSize, Radius, Spacing } from "../theme/theme";

const adminDashboardStyles = StyleSheet.create({
  appContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: Colors.background,
    minHeight: "100%",
  },
  mainContainer: {
    flex: 1,
    minWidth: 0,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    width: "100%",
    maxWidth: 1450,
    alignSelf: "center",
    paddingHorizontal: Spacing.xxxl,
    paddingTop: Spacing.xxl,
    paddingBottom: 48,
  },
  mobileContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },

  // Top navigation
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.xxxl,
  },
  topBarLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  menuButton: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  menuButtonText: {
    color: Colors.textPrimary,
    fontSize: FontSize.xl,
  },
  topEyebrow: {
    color: Colors.sand,
    fontSize: FontSize.xs,
    fontWeight: "800",
    letterSpacing: 2,
  },
  pageTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: "800",
    marginTop: 4,
  },
  adminBadge: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.electricBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  adminBadgeText: {
    color: Colors.white,
    fontSize: FontSize.lg,
    fontWeight: "800",
  },

  // Welcome section
  welcomeSection: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xxxl,
    marginBottom: Spacing.xxxl,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  welcomeContent: {
    flex: 1,
    minWidth: 0,
  },
  welcomeEyebrow: {
    color: Colors.sand,
    fontSize: FontSize.xs,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  welcomeTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: "800",
    marginTop: Spacing.md,
  },
  welcomeDescription: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    lineHeight: 22,
    marginTop: Spacing.sm,
    maxWidth: 580,
  },
  primaryButton: {
    alignSelf: "flex-start",
    backgroundColor: Colors.electricBlue,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
  primaryButtonText: {
    color: Colors.white,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  buttonArrow: {
    color: Colors.white,
    fontSize: FontSize.lg,
  },
  welcomeDecoration: {
    width: 170,
    height: 125,
    backgroundColor: Colors.charcoal,
    borderRadius: Radius.xl,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  decorationText: {
    color: Colors.sand,
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 3,
  },
  decorationSubtext: {
    color: Colors.textMuted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
  },

  // Section headings
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    marginTop: Spacing.xs,
  },
  refreshButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  refreshText: {
    color: Colors.sand,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  loader: {
    marginVertical: Spacing.xxxl,
  },

  // Statistics
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
    marginBottom: Spacing.xxxl,
  },
  mobileStatsGrid: {
    flexDirection: "column",
  },
  statWrapper: {
    flex: 1,
    minWidth: 180,
  },
  mobileStatWrapper: {
    width: "100%",
    flex: 0,
  },
  tabletStatWrapper: {
    minWidth: "45%",
  },

  // Management cards
  managementGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
    marginBottom: Spacing.xxxl,
  },
  mobileManagementGrid: {
    flexDirection: "column",
  },
  managementCard: {
    flex: 1,
    minWidth: 250,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xl,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  managementIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },
  managementIconText: {
    color: Colors.sand,
    fontSize: FontSize.xl,
    fontWeight: "800",
  },
  managementText: {
    flex: 1,
  },
  managementTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  managementDescription: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    lineHeight: 18,
    marginTop: Spacing.xs,
  },
  managementArrow: {
    color: Colors.electricBlue,
    fontSize: FontSize.xl,
    fontWeight: "800",
  },

  // Data protection notice
  noticeCard: {
    marginBottom: Spacing.xl,
  },
  noticeHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  noticeIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },
  noticeIconText: {
    color: Colors.sand,
    fontSize: FontSize.md,
    fontWeight: "800",
  },
  noticeTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "800",
  },
  noticeDescription: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    lineHeight: 22,
    marginTop: Spacing.md,
  },

  // Footer
  footer: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    textAlign: "center",
    marginTop: Spacing.lg,
  },
});

export default adminDashboardStyles;
