import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";
import { Alert, useWindowDimensions } from "react-native";

import CoordinatorDashboardView, {
  RecentTask,
} from "../../components/coordinator/CoordinatorDashboardView";

import { apiRequest } from "../../services/api";

interface DashboardResponse {
  department: {
    id: number;
    name: string;
  } | null;

  stats: {
    students: number;
    companies: number;
    total_assignments: number;
    active_assignments: number;
    pending_tasks: number;
  };

  recent_tasks: RecentTask[];
}

export default function CoordinatorDashboardScreen() {
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1100;

  const [coordinatorName, setCoordinatorName] = useState("");
  const [departmentName, setDepartmentName] = useState("");

  const [studentsCount, setStudentsCount] = useState(0);
  const [companiesCount, setCompaniesCount] = useState(0);
  const [assignmentsCount, setAssignmentsCount] = useState(0);
  const [activeAssignmentsCount, setActiveAssignmentsCount] = useState(0);
  const [pendingTasksCount, setPendingTasksCount] = useState(0);

  const [recentTasks, setRecentTasks] = useState<RecentTask[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const storedUser = await AsyncStorage.getItem("auth_user");

      if (storedUser) {
        const user = JSON.parse(storedUser);
        setCoordinatorName(user.name || "Coordinator");
      }

      const response = (await apiRequest(
        "/coordinator/dashboard",
        "GET",
        undefined,
        true,
      )) as DashboardResponse;

      setDepartmentName(response.department?.name || "Not assigned");

      setStudentsCount(response.stats?.students || 0);
      setCompaniesCount(response.stats?.companies || 0);
      setAssignmentsCount(response.stats?.total_assignments || 0);
      setActiveAssignmentsCount(response.stats?.active_assignments || 0);
      setPendingTasksCount(response.stats?.pending_tasks || 0);

      setRecentTasks(response.recent_tasks || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load coordinator dashboard.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleNavigation = (destination: string) => {
    setSidebarVisible(false);

    const pageNames: Record<string, string> = {
      students: "Manage Students",
      companies: "Manage Companies",
      assignments: "OJT Assignments",
      tasks: "Task Monitoring",
    };

    Alert.alert(
      "Coming Soon",
      `${pageNames[destination] || "This page"} will be available when we build that section.`,
    );
  };

  return (
    <CoordinatorDashboardView
      coordinatorName={coordinatorName}
      departmentName={departmentName}
      studentsCount={studentsCount}
      companiesCount={companiesCount}
      assignmentsCount={assignmentsCount}
      activeAssignmentsCount={activeAssignmentsCount}
      pendingTasksCount={pendingTasksCount}
      recentTasks={recentTasks}
      loading={loading}
      error={error}
      isMobile={isMobile}
      isTablet={isTablet}
      sidebarVisible={sidebarVisible}
      onOpenSidebar={() => setSidebarVisible(true)}
      onCloseSidebar={() => setSidebarVisible(false)}
      onRefresh={loadDashboard}
      onNavigate={handleNavigation}
    />
  );
}
