import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, useWindowDimensions } from "react-native";

import AdminDashboardView from "../../components/admin/AdminDashboardView";
import { apiRequest } from "../../services/api";

interface DashboardUser {
  name: string;
}

export default function AdminDashboard() {
  const { width } = useWindowDimensions();

  const isMobile = width < 760;
  const isTablet = width >= 760 && width < 1100;

  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [adminName, setAdminName] = useState("Administrator");

  const [departmentCount, setDepartmentCount] = useState(0);
  const [coordinatorCount, setCoordinatorCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Load dashboard statistics from Laravel
  const loadDashboard = useCallback(async () => {
    setLoading(true);

    try {
      const [departmentResponse, coordinatorResponse] = await Promise.all([
        apiRequest("/departments", "GET", undefined, true),
        apiRequest("/coordinators", "GET", undefined, true),
      ]);

      setDepartmentCount(
        Array.isArray(departmentResponse.departments)
          ? departmentResponse.departments.length
          : 0,
      );

      setCoordinatorCount(
        Array.isArray(coordinatorResponse.coordinators)
          ? coordinatorResponse.coordinators.length
          : 0,
      );
    } catch (error) {
      Alert.alert(
        "Dashboard Error",
        error instanceof Error
          ? error.message
          : "Unable to load dashboard information.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Load logged-in Admin information
  const loadAdmin = useCallback(async () => {
    try {
      const savedUser = await AsyncStorage.getItem("auth_user");

      if (savedUser) {
        const user: DashboardUser = JSON.parse(savedUser);
        setAdminName(user.name || "Administrator");
      }
    } catch (error) {
      console.log("Unable to load Admin information:", error);
    }
  }, []);

  // Initial dashboard loading
  useEffect(() => {
    loadDashboard();
    loadAdmin();
  }, [loadDashboard, loadAdmin]);

  // Navigation functions
  const openDepartments = () => {
    router.push("/admin/departments");
  };

  const openCoordinators = () => {
    router.push("/admin/coordinators");
  };

  return (
    <AdminDashboardView
      adminName={adminName}
      departmentCount={departmentCount}
      coordinatorCount={coordinatorCount}
      loading={loading}
      isMobile={isMobile}
      isTablet={isTablet}
      sidebarVisible={sidebarVisible}
      onOpenSidebar={() => setSidebarVisible(true)}
      onCloseSidebar={() => setSidebarVisible(false)}
      onRefresh={loadDashboard}
      onManageDepartments={openDepartments}
      onManageCoordinators={openCoordinators}
    />
  );
}
