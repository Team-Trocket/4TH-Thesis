import { StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../theme/theme";

const departmentStyles = StyleSheet.create({
  appContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: Colors.background,
    minHeight: "100%",
  },

  mainContainer: {
    flex: 1,
    minWidth: 0,
  },

  scrollView: {
    flex: 1,
  },

  content: {
    width: "100%",
    maxWidth: 1200,
    alignSelf: "center",
    padding: Spacing.screen,
    paddingBottom: Spacing.xxxl,
  },

  mobileContent: {
    padding: Spacing.lg,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },

  topBarLeft: {
    flex: 1,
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

  eyebrow: {
    color: Colors.electricBlue,
    fontSize: FontSize.xs,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },

  pageTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: "800",
  },

  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    lineHeight: 21,
    marginBottom: Spacing.xxl,
  },

  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },

  sectionHeader: {
    marginBottom: Spacing.lg,
  },

  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    marginTop: Spacing.xs,
    lineHeight: 20,
  },

  label: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },

  input: {
    backgroundColor: Colors.inputBackground,
    color: Colors.inputText,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: FontSize.md,
    minHeight: 48,
    marginBottom: Spacing.lg,
    outlineStyle: "none",
  } as any,

  formActions: {
    alignItems: "flex-start",
  },

  addButton: {
    backgroundColor: Colors.electricBlue,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: Spacing.sm,
  },

  addButtonText: {
    color: Colors.white,
    fontSize: FontSize.md,
    fontWeight: "800",
  },

  disabledButton: {
    opacity: 0.5,
  },

  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },

  countBadge: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.round,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },

  countText: {
    color: Colors.sand,
    fontSize: FontSize.xs,
    fontWeight: "800",
  },

  departmentList: {
    gap: Spacing.md,
  },

  departmentItem: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },

  departmentIcon: {
    width: 46,
    height: 46,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  departmentIconText: {
    color: Colors.sand,
    fontSize: FontSize.lg,
    fontWeight: "800",
  },

  departmentInfo: {
    flex: 1,
    minWidth: 0,
  },

  departmentName: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "800",
  },

  departmentId: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    marginTop: Spacing.xs,
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.xxxl,
  },

  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },

  emptyText: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    textAlign: "center",
    lineHeight: 21,
  },

  loader: {
    paddingVertical: Spacing.xxl,
    alignItems: "center",
  },

  footer: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    textAlign: "center",
    marginTop: Spacing.md,
  },
});

export default departmentStyles;
