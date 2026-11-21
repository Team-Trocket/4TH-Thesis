import {
    ActivityIndicator,
    Modal,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";

import styles from "../../styles/coordinatorDashboard.styles";
import { Colors } from "../../theme/theme";

export interface RecentTask {
  id: number;
  task_date: string;
  task_description: string;
  status: string;
  student_name: string;
  student_id: string | null;
  company_name: string;
}

interface CoordinatorDashboardViewProps {
  coordinatorName: string;
  departmentName: string;
  studentsCount: number;
  companiesCount: number;
  assignmentsCount: number;
  activeAssignmentsCount: number;
  pendingTasksCount: number;
  recentTasks: RecentTask[];
  loading: boolean;
  error: string;
  isMobile: boolean;
  isTablet: boolean;
  sidebarVisible: boolean;

  onOpenSidebar: () => void;
  onCloseSidebar: () => void;
  onRefresh: () => void;
  onNavigate: (destination: string) => void;
}

function SidebarContent({
  coordinatorName,
  onNavigate,
  onClose,
}: {
  coordinatorName: string;
  onNavigate: (destination: string) => void;
  onClose?: () => void;
}) {
  const navigationItems = [
    { label: "Dashboard", icon: "⌂", destination: "dashboard" },
    { label: "Students", icon: "♙", destination: "students" },
    { label: "Companies", icon: "▦", destination: "companies" },
    { label: "OJT Assignments", icon: "▤", destination: "assignments" },
    { label: "Task Monitoring", icon: "✓", destination: "tasks" },
  ];

  return (
    <View style={styles.sidebar}>
      <View>
        <View style={styles.sidebarBrand}>
          <View style={styles.sidebarLogo}>
            <Text style={styles.sidebarLogoText}>NCC</Text>
          </View>

          <View>
            <Text style={styles.sidebarBrandName}>NCC-OJT</Text>
            <Text style={styles.sidebarBrandSubtitle}>MANAGEMENT SYSTEM</Text>
          </View>
        </View>

        <Text style={styles.sidebarSection}>WORKSPACE</Text>

        {navigationItems.map((item) => {
          const active = item.destination === "dashboard";

          return (
            <Pressable
              key={item.destination}
              style={[styles.sidebarItem, active && styles.sidebarItemActive]}
              onPress={() => {
                if (!active) {
                  onNavigate(item.destination);
                }
                onClose?.();
              }}
            >
              <Text style={styles.sidebarItemIcon}>{item.icon}</Text>
              <Text
                style={[
                  styles.sidebarItemText,
                  active && styles.sidebarItemTextActive,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.sidebarFooter}>
        <Text style={styles.sidebarFooterName}>
          {coordinatorName || "Coordinator"}
        </Text>
        <Text style={styles.sidebarFooterRole}>Department Coordinator</Text>
      </View>
    </View>
  );
}

function StatCard({
  icon,
  label,
  value,
  description,
  isMobile,
}: {
  icon: string;
  label: string;
  value: number;
  description: string;
  isMobile: boolean;
}) {
  return (
    <View style={[styles.statCard, isMobile && styles.statCardMobile]}>
      <View style={styles.statTop}>
        <View style={styles.statIcon}>
          <Text style={styles.statIconText}>{icon}</Text>
        </View>
      </View>

      <View>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statDescription}>{description}</Text>
      </View>
    </View>
  );
}

export default function CoordinatorDashboardView({
  coordinatorName,
  departmentName,
  studentsCount,
  companiesCount,
  assignmentsCount,
  activeAssignmentsCount,
  pendingTasksCount,
  recentTasks,
  loading,
  error,
  isMobile,
  isTablet,
  sidebarVisible,
  onOpenSidebar,
  onCloseSidebar,
  onRefresh,
  onNavigate,
}: CoordinatorDashboardViewProps) {
  const contentStyle =
    isMobile || isTablet ? styles.mobileContent : styles.content;

  const Sidebar = (
    <SidebarContent
      coordinatorName={coordinatorName}
      onNavigate={onNavigate}
      onClose={isMobile ? onCloseSidebar : undefined}
    />
  );

  return (
    <View style={styles.appContainer}>
      {!isMobile && (
        <SidebarContent
          coordinatorName={coordinatorName}
          onNavigate={onNavigate}
        />
      )}

      <Modal
        visible={isMobile && sidebarVisible}
        transparent
        animationType="fade"
        onRequestClose={onCloseSidebar}
      >
        <View style={styles.drawerOverlay}>
          <View style={styles.mobileSidebar}>{Sidebar}</View>

          <Pressable style={styles.drawerBackdrop} onPress={onCloseSidebar} />
        </View>
      </Modal>

      <View style={styles.mainContainer}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={contentStyle}
          showsVerticalScrollIndicator={false}
        >
          {/* Page Header */}
          <View style={styles.topBar}>
            <View style={styles.topBarLeft}>
              {isMobile && (
                <Pressable style={styles.menuButton} onPress={onOpenSidebar}>
                  <Text style={styles.menuButtonText}>☰</Text>
                </Pressable>
              )}

              <View>
                <Text style={styles.topEyebrow}>COORDINATOR PORTAL</Text>
                <Text style={styles.pageTitle}>Dashboard</Text>
              </View>
            </View>

            <View style={styles.coordinatorBadge}>
              <Text style={styles.coordinatorBadgeText}>COORDINATOR</Text>
            </View>
          </View>

          {/* Welcome Section */}
          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeEyebrow}>DEPARTMENT OVERVIEW</Text>

            <Text style={styles.welcomeTitle}>
              Welcome back, {coordinatorName || "Coordinator"}!
            </Text>

            <Text style={styles.welcomeDescription}>
              Monitor your students, manage OJT placements, and review submitted
              training tasks from one place.
            </Text>

            <View style={styles.departmentTag}>
              <Text style={styles.departmentTagText}>
                Department: {departmentName || "Not assigned"}
              </Text>
            </View>
          </View>

          {/* Statistics */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Department Statistics</Text>
              <Text style={styles.sectionSubtitle}>
                Current overview of your department
              </Text>
            </View>

            <Pressable
              style={styles.refreshButton}
              onPress={onRefresh}
              disabled={loading}
            >
              <Text style={styles.refreshText}>↻ Refresh</Text>
            </Pressable>
          </View>

          {error ? (
            <View style={styles.errorCard}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.electricBlue} />
              <Text style={styles.loadingText}>
                Loading department information...
              </Text>
            </View>
          ) : (
            <>
              <View
                style={isMobile ? styles.statsGridMobile : styles.statsGrid}
              >
                <StatCard
                  icon="♙"
                  label="Total Students"
                  value={studentsCount}
                  description="Students in your department"
                  isMobile={isMobile}
                />

                <StatCard
                  icon="▦"
                  label="Companies"
                  value={companiesCount}
                  description="Registered OJT companies"
                  isMobile={isMobile}
                />

                <StatCard
                  icon="▤"
                  label="OJT Assignments"
                  value={assignmentsCount}
                  description={`${activeAssignmentsCount} currently active`}
                  isMobile={isMobile}
                />

                <StatCard
                  icon="◷"
                  label="Pending Tasks"
                  value={pendingTasksCount}
                  description="Submissions waiting for review"
                  isMobile={isMobile}
                />
              </View>

              {/* Recent Tasks and Quick Links */}
              <View
                style={[styles.lowerGrid, isMobile && styles.lowerGridMobile]}
              >
                <View style={styles.recentCard}>
                  <View>
                    <Text style={styles.sectionTitle}>
                      Recent Task Submissions
                    </Text>
                    <Text style={styles.sectionSubtitle}>
                      Latest tasks submitted by your students
                    </Text>
                  </View>

                  {recentTasks.length === 0 ? (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyTitle}>
                        No task submissions yet
                      </Text>
                      <Text style={styles.emptyDescription}>
                        Student submissions will appear here once they start
                        recording their OJT activities.
                      </Text>
                    </View>
                  ) : (
                    recentTasks.map((task) => (
                      <View key={task.id} style={styles.taskRow}>
                        <View style={styles.taskAvatar}>
                          <Text style={styles.taskAvatarText}>
                            {task.student_name.charAt(0).toUpperCase()}
                          </Text>
                        </View>

                        <View style={styles.taskDetails}>
                          <Text style={styles.taskStudent}>
                            {task.student_name}
                          </Text>

                          <Text
                            style={styles.taskDescription}
                            numberOfLines={1}
                          >
                            {task.task_description}
                          </Text>

                          <Text style={styles.taskDate}>
                            {task.task_date} · {task.company_name}
                          </Text>
                        </View>

                        <View style={styles.taskStatus}>
                          <Text style={styles.taskStatusText}>
                            {task.status.toUpperCase()}
                          </Text>
                        </View>
                      </View>
                    ))
                  )}
                </View>

                <View style={styles.quickCard}>
                  <View>
                    <Text style={styles.sectionTitle}>Quick Access</Text>
                    <Text style={styles.sectionSubtitle}>
                      Go to your management pages
                    </Text>
                  </View>

                  {[
                    {
                      icon: "♙",
                      label: "Manage Students",
                      destination: "students",
                    },
                    {
                      icon: "▦",
                      label: "Manage Companies",
                      destination: "companies",
                    },
                    {
                      icon: "▤",
                      label: "OJT Assignments",
                      destination: "assignments",
                    },
                    {
                      icon: "✓",
                      label: "Review Tasks",
                      destination: "tasks",
                    },
                  ].map((item) => (
                    <Pressable
                      key={item.destination}
                      style={styles.quickAction}
                      onPress={() => onNavigate(item.destination)}
                    >
                      <View style={styles.quickActionIcon}>
                        <Text style={styles.quickActionIconText}>
                          {item.icon}
                        </Text>
                      </View>

                      <Text style={styles.quickActionText}>{item.label}</Text>

                      <Text style={styles.quickActionArrow}>›</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}
