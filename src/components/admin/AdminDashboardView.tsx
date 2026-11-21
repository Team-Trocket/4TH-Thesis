import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";

import AdminSidebar from "../layout/AdminSidebar";
import Card from "../layout/Card";
import StatCard from "../ui/StatCard";

import styles from "../../styles/adminDashboard.styles";
import { Colors } from "../../theme/theme";

interface AdminDashboardViewProps {
  adminName: string;
  departmentCount: number;
  coordinatorCount: number;
  loading: boolean;
  isMobile: boolean;
  isTablet: boolean;
  sidebarVisible: boolean;

  onOpenSidebar: () => void;
  onCloseSidebar: () => void;
  onRefresh: () => void;
  onManageDepartments: () => void;
  onManageCoordinators: () => void;
}

export default function AdminDashboardView({
  adminName,
  departmentCount,
  coordinatorCount,
  loading,
  isMobile,
  isTablet,
  sidebarVisible,
  onOpenSidebar,
  onCloseSidebar,
  onRefresh,
  onManageDepartments,
  onManageCoordinators,
}: AdminDashboardViewProps) {
  return (
    <View style={styles.appContainer}>
      {/* Sidebar */}
      <AdminSidebar
        visible={sidebarVisible}
        activeRoute="dashboard"
        onClose={onCloseSidebar}
      />

      {/* Main Content */}
      <View style={styles.mainContainer}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.topBar}>
            <View style={styles.topBarLeft}>
              {isMobile && (
                <Pressable style={styles.menuButton} onPress={onOpenSidebar}>
                  <Text style={styles.menuButtonText}>☰</Text>
                </Pressable>
              )}

              <View>
                <Text style={styles.topEyebrow}>OVERVIEW</Text>
                <Text style={styles.pageTitle}>Dashboard</Text>
              </View>
            </View>

            <View style={styles.adminBadge}>
              <Text style={styles.adminBadgeText}>A</Text>
            </View>
          </View>

          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <View style={styles.welcomeContent}>
              <Text style={styles.welcomeEyebrow}>SYSTEM ADMINISTRATOR</Text>

              <Text style={styles.welcomeTitle}>Welcome back, {adminName}</Text>

              <Text style={styles.welcomeDescription}>
                Manage your departments, coordinator accounts, and system access
                from one place.
              </Text>

              <Pressable
                style={styles.primaryButton}
                onPress={onManageCoordinators}
              >
                <Text style={styles.primaryButtonText}>
                  Manage Coordinators
                </Text>

                <Text style={styles.buttonArrow}>→</Text>
              </Pressable>
            </View>

            {!isMobile && (
              <View style={styles.welcomeDecoration}>
                <Text style={styles.decorationText}>NCC</Text>
                <Text style={styles.decorationSubtext}>OJT MANAGEMENT</Text>
              </View>
            )}
          </View>

          {/* Statistics Header */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>System Statistics</Text>

              <Text style={styles.sectionSubtitle}>
                Overview of registered system records
              </Text>
            </View>

            <Pressable style={styles.refreshButton} onPress={onRefresh}>
              <Text style={styles.refreshText}>↻ Refresh</Text>
            </Pressable>
          </View>

          {/* Statistics Cards */}
          {loading ? (
            <ActivityIndicator
              size="large"
              color={Colors.electricBlue}
              style={styles.loader}
            />
          ) : (
            <View
              style={[styles.statsGrid, isMobile && styles.mobileStatsGrid]}
            >
              <View
                style={[
                  styles.statWrapper,
                  isMobile && styles.mobileStatWrapper,
                  isTablet && styles.tabletStatWrapper,
                ]}
              >
                <StatCard
                  label="Departments"
                  value={departmentCount}
                  description="Registered departments"
                  accentColor={Colors.sand}
                />
              </View>

              <View
                style={[
                  styles.statWrapper,
                  isMobile && styles.mobileStatWrapper,
                  isTablet && styles.tabletStatWrapper,
                ]}
              >
                <StatCard
                  label="Coordinators"
                  value={coordinatorCount}
                  description="Created coordinator accounts"
                  accentColor={Colors.electricBlue}
                />
              </View>

              <View
                style={[
                  styles.statWrapper,
                  isMobile && styles.mobileStatWrapper,
                  isTablet && styles.tabletStatWrapper,
                ]}
              >
                <StatCard
                  label="Students"
                  value="—"
                  description="Student records coming next"
                  accentColor={Colors.success}
                />
              </View>
            </View>
          )}

          {/* Management Section */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Management</Text>

              <Text style={styles.sectionSubtitle}>
                Manage your system resources
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.managementGrid,
              isMobile && styles.mobileManagementGrid,
            ]}
          >
            <Pressable
              style={styles.managementCard}
              onPress={onManageDepartments}
            >
              <View style={styles.managementIcon}>
                <Text style={styles.managementIconText}>D</Text>
              </View>

              <View style={styles.managementText}>
                <Text style={styles.managementTitle}>Departments</Text>

                <Text style={styles.managementDescription}>
                  Add and organize departments in the system.
                </Text>
              </View>

              <Text style={styles.managementArrow}>→</Text>
            </Pressable>

            <Pressable
              style={styles.managementCard}
              onPress={onManageCoordinators}
            >
              <View style={styles.managementIcon}>
                <Text style={styles.managementIconText}>C</Text>
              </View>

              <View style={styles.managementText}>
                <Text style={styles.managementTitle}>Coordinators</Text>

                <Text style={styles.managementDescription}>
                  Create coordinator accounts and assign department access.
                </Text>
              </View>

              <Text style={styles.managementArrow}>→</Text>
            </Pressable>
          </View>

          {/* Data Protection Notice */}
          <Card style={styles.noticeCard}>
            <View style={styles.noticeHeader}>
              <View style={styles.noticeIcon}>
                <Text style={styles.noticeIconText}>!</Text>
              </View>

              <Text style={styles.noticeTitle}>Department Data Protection</Text>
            </View>

            <Text style={styles.noticeDescription}>
              Each coordinator is assigned to a specific department. Students,
              company assignments, and OJT records must remain within their
              assigned department.
            </Text>
          </Card>

          {/* Footer */}
          <Text style={styles.footer}>
            Northeastern Cebu Colleges · OJT Management System
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}
