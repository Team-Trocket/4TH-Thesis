import { StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../theme/theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: Colors.background,
    minHeight: "100%",
  },
  main: {
    flex: 1,
    minWidth: 0,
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
    gap: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  menuButton: {
    width: 42,
    height: 42,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: {
    color: Colors.sand,
    fontSize: 22,
  },
  eyebrow: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: FontSize.xxl,
    fontWeight: "800",
    marginTop: 3,
  },
  addButton: {
    backgroundColor: Colors.electricBlue,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: Radius.md,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: FontSize.sm,
    fontWeight: "800",
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: 135,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: "800",
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  searchInput: {
    flex: 1,
    minWidth: 180,
    backgroundColor: Colors.surface,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    fontSize: FontSize.sm,
  },
  filterButton: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  filterButtonActive: {
    backgroundColor: Colors.electricBlue,
  },
  filterText: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  filterTextActive: {
    color: Colors.white,
  },
  departmentTag: {
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: Radius.md,
  },
  departmentText: {
    color: Colors.sand,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  list: {
    gap: Spacing.md,
  },
  assignmentCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  studentAvatar: {
    width: 46,
    height: 46,
    borderRadius: Radius.round,
    backgroundColor: Colors.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: Colors.sand,
    fontSize: FontSize.md,
    fontWeight: "800",
  },
  studentInfo: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  studentName: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "800",
  },
  studentId: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.round,
  },
  statusActive: {
    backgroundColor: "rgba(66,184,131,0.15)",
  },
  statusCompleted: {
    backgroundColor: "rgba(37,107,255,0.18)",
  },
  statusCancelled: {
    backgroundColor: "rgba(239,100,97,0.15)",
  },
  statusText: {
    fontSize: FontSize.xs,
    fontWeight: "800",
  },
  statusActiveText: {
    color: Colors.success,
  },
  statusCompletedText: {
    color: Colors.electricBlue,
  },
  statusCancelledText: {
    color: Colors.danger,
  },
  companyName: {
    color: Colors.sand,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  detailGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
  },
  detailItem: {
    flex: 1,
    minWidth: 130,
    gap: 5,
  },
  detailLabel: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },
  detailValue: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.md,
  },
  actionButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.sm,
  },
  editText: {
    color: Colors.electricBlue,
    fontSize: FontSize.xs,
    fontWeight: "800",
  },
  completeText: {
    color: Colors.success,
    fontSize: FontSize.xs,
    fontWeight: "800",
  },
  cancelText: {
    color: Colors.danger,
    fontSize: FontSize.xs,
    fontWeight: "800",
  },
  emptyState: {
    alignItems: "center",
    padding: Spacing.xxxl,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    gap: Spacing.sm,
  },
  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  modalCard: {
    width: "100%",
    maxWidth: 540,
    maxHeight: "90%",
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  modalTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.xl,
    fontWeight: "800",
  },
  modalSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    marginTop: 4,
  },
  fieldGroup: {
    gap: Spacing.sm,
  },
  label: {
    color: Colors.sand,
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  input: {
    backgroundColor: Colors.inputBackground,
    color: Colors.inputText,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    fontSize: FontSize.sm,
  },
  pickerList: {
    maxHeight: 150,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    overflow: "hidden",
  },
  pickerOption: {
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surfaceLight,
  },
  pickerOptionSelected: {
    backgroundColor: "rgba(37,107,255,0.2)",
  },
  pickerOptionText: {
    color: Colors.textPrimary,
    fontSize: FontSize.sm,
  },
  pickerHint: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
  },
  statusOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  statusOption: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: Colors.surfaceLight,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statusOptionSelected: {
    backgroundColor: Colors.electricBlue,
    borderColor: Colors.electricBlue,
  },
  statusOptionText: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  statusOptionTextSelected: {
    color: Colors.white,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: Spacing.md,
  },
  cancelButton: {
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceLight,
  },
  cancelButtonText: {
    color: Colors.textPrimary,
    fontWeight: "700",
  },
  saveButton: {
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: Radius.md,
    backgroundColor: Colors.electricBlue,
  },
  saveButtonText: {
    color: Colors.white,
    fontWeight: "800",
  },
});

export default styles;
