import { router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Alert, useWindowDimensions } from "react-native";

import CoordinatorsView from "../../components/admin/CoordinatorsView";
import { apiRequest } from "../../services/api";

interface Department {
  id: number;
  name: string;
}

interface Coordinator {
  id: number;
  name: string;
  email: string;
  department_id: number;
  department?: Department | null;
}

export default function CoordinatorsScreen() {
  const { width } = useWindowDimensions();
  const isMobile = width < 760;

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<number | null>(
    null,
  );

  // Page data
  const [departments, setDepartments] = useState<Department[]>([]);
  const [coordinators, setCoordinators] = useState<Coordinator[]>([]);

  // UI states
  const [showDepartments, setShowDepartments] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  // Load departments and coordinators from Laravel
  const loadData = useCallback(async () => {
    setLoading(true);

    try {
      const [departmentResponse, coordinatorResponse] = await Promise.all([
        apiRequest("/departments", "GET", undefined, true),
        apiRequest("/coordinators", "GET", undefined, true),
      ]);

      setDepartments(
        Array.isArray(departmentResponse.departments)
          ? departmentResponse.departments
          : [],
      );

      setCoordinators(
        Array.isArray(coordinatorResponse.coordinators)
          ? coordinatorResponse.coordinators
          : [],
      );
    } catch (error) {
      Alert.alert(
        "Loading Error",
        error instanceof Error
          ? error.message
          : "Unable to load coordinator information.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Load data when the page opens
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Create a coordinator account
  const addCoordinator = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    if (!selectedDepartment) {
      Alert.alert("Department Required", "Please select a department.");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Invalid Password",
        "Password must contain at least 6 characters.",
      );
      return;
    }

    setSaving(true);

    try {
      await apiRequest(
        "/coordinators",
        "POST",
        {
          name: name.trim(),
          email: email.trim(),
          password,
          department_id: selectedDepartment,
        },
        true,
      );

      Alert.alert(
        "Success",
        "Coordinator account has been created successfully.",
      );

      // Clear form
      setName("");
      setEmail("");
      setPassword("");
      setSelectedDepartment(null);
      setShowDepartments(false);

      // Refresh coordinator list
      await loadData();
    } catch (error) {
      Alert.alert(
        "Creation Failed",
        error instanceof Error
          ? error.message
          : "Unable to create coordinator account.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <CoordinatorsView
      departments={departments}
      coordinators={coordinators}
      name={name}
      email={email}
      password={password}
      selectedDepartment={selectedDepartment}
      showDepartments={showDepartments}
      loading={loading}
      saving={saving}
      sidebarVisible={sidebarVisible}
      isMobile={isMobile}
      onNameChange={setName}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onSelectDepartment={(id) => {
        setSelectedDepartment(id);
        setShowDepartments(false);
      }}
      onToggleDepartments={() => setShowDepartments((previous) => !previous)}
      onAddCoordinator={addCoordinator}
      onOpenSidebar={() => setSidebarVisible(true)}
      onCloseSidebar={() => setSidebarVisible(false)}
      onBack={() => router.back()}
    />
  );
}
