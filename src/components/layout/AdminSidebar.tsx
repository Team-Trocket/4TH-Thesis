import { router } from "expo-router";
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

import { Colors, FontSize, Radius, Spacing } from "../../theme/theme";

interface AdminSidebarProps {
  visible?: boolean;
  activeRoute?: string;
  onClose?: () => void;
}

const navigationItems = [
  {
    label: "Dashboard",
    symbol: "⌂",
    route: "/admin/admin_dashboard",
    key: "dashboard",
  },
  {
    label: "Departments",
    symbol: "▦",
    route: "/admin/departments",
    key: "departments",
  },
  {
    label: "Coordinators",
    symbol: "♙",
    route: "/admin/coordinators",
    key: "coordinators",
  },
];

export default function AdminSidebar({
  visible = false,
  activeRoute = "dashboard",
  onClose,
}: AdminSidebarProps) {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;

  const navigate = (route: string) => {
    onClose?.();
    router.push(route as any);
  };

  const sidebarContent = (
    <View style={[styles.sidebar, isMobile && styles.mobileSidebar]}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logoIcon}>
          <Text style={styles.logoSymbol}>N</Text>
        </View>

        <View>
          <Text style={styles.logoTitle}>NCC OJT</Text>
          <Text style={styles.logoSubtitle}>MANAGEMENT SYSTEM</Text>
        </View>
      </View>

      {/* Admin profile */}
      <View style={styles.profileContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>

        <Text style={styles.profileName}>Administrator</Text>
        <Text style={styles.profileRole}>System Admin</Text>
      </View>

      {/* Navigation */}
      <Text style={styles.sectionLabel}>MENU</Text>

      <View style={styles.navigation}>
        {navigationItems.map((item) => {
          const selected = activeRoute === item.key;

          return (
            <Pressable
              key={item.key}
              onPress={() => navigate(item.route)}
              style={[styles.navItem, selected && styles.activeNavItem]}
            >
              <Text
                style={[styles.navSymbol, selected && styles.activeNavText]}
              >
                {item.symbol}
              </Text>

              <Text style={[styles.navLabel, selected && styles.activeNavText]}>
                {item.label}
              </Text>

              {selected && <View style={styles.activeIndicator} />}
            </Pressable>
          );
        })}
      </View>

      {/* Bottom information */}
      <View style={styles.sidebarFooter}>
        <View style={styles.footerDivider} />
        <Text style={styles.footerTitle}>Northeastern Cebu Colleges</Text>
        <Text style={styles.footerSubtitle}>OJT Tracking System</Text>
      </View>
    </View>
  );

  // Mobile: display the sidebar as a drawer
  if (isMobile) {
    return (
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <View style={styles.modalContainer}>
          <Pressable style={styles.backdrop} onPress={onClose} />

          {sidebarContent}
        </View>
      </Modal>
    );
  }

  // Desktop: permanently display the sidebar
  return <View style={styles.desktopContainer}>{sidebarContent}</View>;
}

const styles = StyleSheet.create({
  desktopContainer: {
    width: 240,
    flexShrink: 0,
    alignSelf: "stretch",
  },
  sidebar: {
    flex: 1,
    minHeight: "100%",
    backgroundColor: Colors.surface,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.lg,
  },
  mobileSidebar: {
    width: 280,
    maxWidth: "85%",
    minHeight: "100%",
    zIndex: 2,
  },
  modalContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingHorizontal: Spacing.sm,
    marginBottom: Spacing.xxxl,
  },
  logoIcon: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: Colors.electricBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  logoSymbol: {
    color: Colors.white,
    fontSize: FontSize.xl,
    fontWeight: "900",
  },
  logoTitle: {
    color: Colors.textPrimary,
    fontSize: FontSize.lg,
    fontWeight: "800",
    letterSpacing: 1,
  },
  logoSubtitle: {
    color: Colors.textMuted,
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1,
    marginTop: 3,
  },
  profileContainer: {
    alignItems: "center",
    paddingVertical: Spacing.xl,
    marginBottom: Spacing.xl,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 2,
    borderColor: Colors.sand,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  avatarText: {
    color: Colors.sand,
    fontSize: FontSize.xxl,
    fontWeight: "800",
  },
  profileName: {
    color: Colors.textPrimary,
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  profileRole: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    marginTop: Spacing.xs,
  },
  sectionLabel: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: Spacing.md,
    marginLeft: Spacing.sm,
  },
  navigation: {
    gap: Spacing.sm,
  },
  navItem: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    gap: Spacing.md,
    position: "relative",
  },
  activeNavItem: {
    backgroundColor: Colors.surfaceLight,
  },
  navSymbol: {
    color: Colors.textSecondary,
    fontSize: FontSize.xl,
    width: 25,
    textAlign: "center",
  },
  navLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  activeNavText: {
    color: Colors.sand,
    fontWeight: "800",
  },
  activeIndicator: {
    position: "absolute",
    right: 0,
    width: 3,
    height: 25,
    borderRadius: 3,
    backgroundColor: Colors.electricBlue,
  },
  sidebarFooter: {
    marginTop: "auto",
    paddingHorizontal: Spacing.sm,
  },
  footerDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  footerTitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  footerSubtitle: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    marginTop: Spacing.xs,
  },
});
