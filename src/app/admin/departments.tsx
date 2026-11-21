import { useCallback, useEffect, useState } from "react";
import { Alert, useWindowDimensions } from "react-native";

import DepartmentsView from "../../components/admin/DepartmentsView";
import { apiRequest } from "../../services/api";

interface Department {
  id: number;
  name: string;
}

export default function DepartmentsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;

  const [departmentName, setDepartmentName] = useState("");
  const [departments, setDepartments] = useState<Department[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  // Load departments from Laravel
  const fetchDepartments = useCallback(async () => {
    try {
      const response = await apiRequest("/departments", "GET", undefined, true);

      setDepartments(
        Array.isArray(response.departments) ? response.departments : [],
      );
    } catch (error) {
      Alert.alert(
        "Loading Error",
        error instanceof Error ? error.message : "Unable to load departments.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Load departments when the page opens
  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  // Add department through Laravel
  const handleAddDepartment = async () => {
    const cleanName = departmentName.trim();

    if (!cleanName) {
      Alert.alert("Required", "Please enter a department name.");
      return;
    }

    try {
      setSaving(true);

      await apiRequest("/departments", "POST", { name: cleanName }, true);

      setDepartmentName("");

      await fetchDepartments();

      Alert.alert("Success", "Department added successfully.");
    } catch (error) {
      Alert.alert(
        "Unable to Add Department",
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <DepartmentsView
      departmentName={departmentName}
      departments={departments}
      loading={loading}
      saving={saving}
      sidebarVisible={sidebarVisible}
      isMobile={isMobile}
      onDepartmentNameChange={setDepartmentName}
      onAddDepartment={handleAddDepartment}
      onOpenSidebar={() => setSidebarVisible(true)}
      onCloseSidebar={() => setSidebarVisible(false)}
    />
  );
}
