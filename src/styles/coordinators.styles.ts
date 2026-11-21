import { StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../theme/theme";

const coordinatorStyles = StyleSheet.create({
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
    justifyContent: "space-between",
    marginBottom: Spacing.xxl,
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
    marginTop: Spacing.sm,
    lineHeight: 21,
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

  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },

  formGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
  },

  field: {
    flexGrow: 1,
    flexBasis: 250,
    minWidth: 0,
    marginBottom: Spacing.sm,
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
    outlineStyle: "none",
  } as any,

  dropdown: {
    minHeight: 48,
    backgroundColor: Colors.inputBackground,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdownText: {
    color: Colors.inputText,
    fontSize: FontSize.md,
    flex: 1,
  },

  dropdownArrow: {
    color: Colors.inputText,
    fontSize: FontSize.sm,
    marginLeft: Spacing.md,
  },

  dropdownList: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: Spacing.sm,
    overflow: "hidden",
  },

  departmentOption: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  departmentOptionText: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
  },

  formActions: {
    marginTop: Spacing.lg,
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
    marginBottom: Spacing.lg,
    flexWrap: "wrap",
    gap: Spacing.sm,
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

  coordinatorList: {
    gap: Spacing.md,
  },

  coordinatorItem: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: Radius.round,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    color: Colors.sand,
    fontSize: FontSize.lg,
    fontWeight: "800",
  },

  coordinatorInfo: {
    flex: 1,
    minWidth: 0,
  },

  coordinatorName: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "800",
  },

  coordinatorEmail: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    marginTop: Spacing.xs,
  },

  departmentBadge: {
    alignSelf: "flex-start",
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.round,
    marginTop: Spacing.sm,
  },

  departmentText: {
    color: Colors.sand,
    fontSize: FontSize.xs,
    fontWeight: "700",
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

  errorText: {
    color: Colors.danger,
    fontSize: FontSize.sm,
    marginTop: Spacing.sm,
  },
});

export default coordinatorStyles;
