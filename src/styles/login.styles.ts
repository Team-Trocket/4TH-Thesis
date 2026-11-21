import { StyleSheet } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../theme/theme";

const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  leavesContainer: {
    ...StyleSheet.absoluteFill,
    overflow: "hidden",
    zIndex: 0,
  },

  leaf: {
    position: "absolute",
    top: 0,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxxl,
  },

  content: {
    width: "100%",
    maxWidth: 460,
    alignItems: "center",
  },

  header: {
    alignItems: "center",
    width: "100%",
    marginBottom: Spacing.xxl,
  },

  logo: {
    width: 76,
    height: 76,
    borderRadius: Radius.xl,
    backgroundColor: Colors.sand,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },

  logoText: {
    fontSize: FontSize.xxl,
    fontWeight: "900",
    color: Colors.black,
    letterSpacing: 1,
  },

  appName: {
    fontSize: 29,
    fontWeight: "900",
    color: Colors.textPrimary,
    letterSpacing: 1,
  },

  appSubtitle: {
    fontSize: FontSize.xs,
    fontWeight: "800",
    color: Colors.sand,
    letterSpacing: 3,
    marginTop: Spacing.xs,
  },

  welcome: {
    color: Colors.textPrimary,
    fontSize: 25,
    fontWeight: "800",
    marginTop: Spacing.xxxl,
  },

  description: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    textAlign: "center",
    marginTop: Spacing.sm,
    lineHeight: 21,
  },

  form: {
    backgroundColor: Colors.surface,
    padding: Spacing.xxl,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    width: "100%",
  },

  formTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: "800",
    marginBottom: Spacing.xs,
  },

  formSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    marginBottom: Spacing.xl,
  },

  label: {
    color: Colors.sand,
    fontSize: FontSize.sm,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },

  input: {
    height: 51,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
    backgroundColor: Colors.surfaceLight,
  },

  passwordContainer: {
    height: 51,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    backgroundColor: Colors.surfaceLight,
  },

  passwordInput: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.textPrimary,
    height: "100%",
  },

  showPassword: {
    color: Colors.electricBlue,
    fontWeight: "800",
    fontSize: FontSize.xs,
    padding: Spacing.sm,
  },

  loginButton: {
    height: 52,
    backgroundColor: Colors.sand,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonDisabled: {
    opacity: 0.5,
  },

  loginButtonText: {
    color: Colors.black,
    fontSize: FontSize.md,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  footerNote: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    textAlign: "center",
    lineHeight: 18,
    marginTop: Spacing.lg,
  },

  footer: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    textAlign: "center",
    marginTop: Spacing.xxl,
  },
});

export default loginStyles;
