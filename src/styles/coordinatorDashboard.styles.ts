import { StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../theme/theme";

const styles = StyleSheet.create({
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
    maxWidth: 1500,
    alignSelf: "center",
    padding: Spacing.xxxl,
    gap: Spacing.xxl,
  },
  mobileContent: {
    padding: Spacing.lg,
    gap: Spacing.xl,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  topBarLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  menuButton: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  menuButtonText: {
    color: Colors.sand,
    fontSize: 23,
  },
  topEyebrow: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    letterSpacing: 1.5,
    fontWeight: "700",
  },
  pageTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: "800",
    marginTop: 3,
  },
  coordinatorBadge: {
    backgroundColor: "rgba(37, 107, 255, 0.15)",
    borderWidth: 1,
    borderColor: Colors.electricBlue,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: Radius.round,
  },
  coordinatorBadgeText: {
    color: Colors.electricBlue,
    fontSize: FontSize.xs,
    fontWeight: "800",
  },

  welcomeCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xxxl,
    overflow: "hidden",
    gap: Spacing.md,
  },
  welcomeEyebrow: {
    color: Colors.electricBlue,
    fontSize: FontSize.xs,
    fontWeight: "800",
    letterSpacing: 2,
  },
  welcomeTitle: {
    color: Colors.textPrimary,
    fontSize: 30,
    fontWeight: "800",
  },
  welcomeDescription: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    lineHeight: 23,
    maxWidth: 650,
  },
  departmentTag: {
    alignSelf: "flex-start",
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radius.md,
    marginTop: Spacing.sm,
  },
  departmentTagText: {
    color: Colors.sand,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    marginTop: 4,
  },
  refreshButton: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  refreshText: {
    color: Colors.sand,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
  },
  statsGridMobile: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  statCard: {
    flexGrow: 1,
    flexBasis: 0,
    minWidth: 155,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  statCardMobile: {
    width: "47%",
    flexGrow: 1,
    flexBasis: "45%",
    minWidth: 130,
    padding: Spacing.lg,
  },
  statTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statIcon: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },
  statIconText: {
    fontSize: 20,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 30,
    fontWeight: "800",
  },
  statDescription: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },

  lowerGrid: {
    flexDirection: "row",
    gap: Spacing.lg,
    alignItems: "stretch",
  },
  lowerGridMobile: {
    flexDirection: "column",
  },
  recentCard: {
    flex: 2,
    minWidth: 0,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  quickCard: {
    flex: 1,
    minWidth: 220,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  taskAvatar: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },
  taskAvatarText: {
    color: Colors.sand,
    fontSize: FontSize.md,
    fontWeight: "800",
  },
  taskDetails: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  taskStudent: {
    color: Colors.textPrimary,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  taskDescription: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
  },
  taskDate: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },
  taskStatus: {
    backgroundColor: "rgba(245, 196, 81, 0.14)",
    borderRadius: Radius.round,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  taskStatusText: {
    color: Colors.warning,
    fontSize: 10,
    fontWeight: "800",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: Spacing.xxxl,
    gap: Spacing.sm,
  },
  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  emptyDescription: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    textAlign: "center",
  },

  quickAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  quickActionIcon: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    backgroundColor: Colors.charcoal,
    alignItems: "center",
    justifyContent: "center",
  },
  quickActionIconText: {
    fontSize: 18,
  },
  quickActionText: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  quickActionArrow: {
    color: Colors.electricBlue,
    fontSize: 20,
  },

  loadingContainer: {
    paddingVertical: 60,
    alignItems: "center",
    gap: Spacing.md,
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
  },
  errorCard: {
    backgroundColor: "rgba(239, 100, 97, 0.12)",
    borderColor: Colors.danger,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  errorText: {
    color: Colors.danger,
    fontSize: FontSize.sm,
  },

  sidebar: {
    width: 245,
    backgroundColor: Colors.surface,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    padding: Spacing.xl,
    justifyContent: "space-between",
  },
  sidebarBrand: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.xxxl,
  },
  sidebarLogo: {
    width: 45,
    height: 45,
    backgroundColor: Colors.electricBlue,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  sidebarLogoText: {
    color: Colors.white,
    fontSize: FontSize.md,
    fontWeight: "900",
  },
  sidebarBrandName: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "800",
  },
  sidebarBrandSubtitle: {
    color: Colors.textMuted,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 3,
  },
  sidebarSection: {
    color: Colors.textMuted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  sidebarItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.xs,
  },
  sidebarItemActive: {
    backgroundColor: "rgba(37, 107, 255, 0.16)",
  },
  sidebarItemIcon: {
    fontSize: 17,
    width: 25,
  },
  sidebarItemText: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  sidebarItemTextActive: {
    color: Colors.electricBlue,
    fontWeight: "800",
  },
  sidebarFooter: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.lg,
    gap: 5,
  },
  sidebarFooterName: {
    color: Colors.textPrimary,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  sidebarFooterRole: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  drawerBackdrop: {
    flex: 1,
  },
  mobileSidebar: {
    width: 280,
    maxWidth: "85%",
  },
});

export default styles;
