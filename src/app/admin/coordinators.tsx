import { router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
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
  const [departments, setDepartments] = useState<Department[]>([]);
  const [coordinators, setCoordinators] = useState<Coordinator[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<number | null>(
    null,
  );
  const [showDepartments, setShowDepartments] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load departments and coordinators from Laravel
  const loadData = useCallback(async () => {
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

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Create coordinator account through Laravel
  const handleAddCoordinator = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      selectedDepartment === null
    ) {
      Alert.alert(
        "Missing Information",
        "Please complete all fields and select a department.",
      );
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
          email: email.trim().toLowerCase(),
          password: password,
          department_id: selectedDepartment,
        },
        true,
      );

      setName("");
      setEmail("");
      setPassword("");
      setSelectedDepartment(null);
      setShowDepartments(false);

      await loadData();

      Alert.alert("Success", "Coordinator account created successfully.");
    } catch (error) {
      Alert.alert(
        "Unable to Add Coordinator",
        error instanceof Error
          ? error.message
          : "Please check your information and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back to Dashboard</Text>
        </Pressable>

        <Text style={styles.title}>Manage Coordinators</Text>
        <Text style={styles.subtitle}>
          Create coordinator accounts and assign them to departments.
        </Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Add New Coordinator</Text>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter coordinator name"
            placeholderTextColor="#8B98AD"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter email address"
            placeholderTextColor="#8B98AD"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Create a password (minimum 6 characters)"
            placeholderTextColor="#8B98AD"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.label}>Department</Text>

          <Pressable
            style={styles.dropdown}
            onPress={() => setShowDepartments(!showDepartments)}
          >
            <Text style={styles.dropdownText}>
              {departments.find(
                (department) => department.id === selectedDepartment,
              )?.name || "Select a department"}
            </Text>
            <Text style={styles.dropdownArrow}>
              {showDepartments ? "▲" : "▼"}
            </Text>
          </Pressable>

          {showDepartments && (
            <View style={styles.dropdownList}>
              {departments.length === 0 ? (
                <Text style={styles.emptyText}>
                  No departments available. Add a department first.
                </Text>
              ) : (
                departments.map((department) => (
                  <Pressable
                    key={department.id}
                    style={styles.departmentOption}
                    onPress={() => {
                      setSelectedDepartment(department.id);
                      setShowDepartments(false);
                    }}
                  >
                    <Text style={styles.departmentOptionText}>
                      {department.name}
                    </Text>
                  </Pressable>
                ))
              )}
            </View>
          )}

          <Pressable
            style={[
              styles.addButton,
              (departments.length === 0 || saving) && styles.disabledButton,
            ]}
            onPress={handleAddCoordinator}
            disabled={departments.length === 0 || saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.addButtonText}>+ Add Coordinator</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Coordinator List ({coordinators.length})
          </Text>

          {loading ? (
            <ActivityIndicator color="#75A7FF" />
          ) : coordinators.length === 0 ? (
            <Text style={styles.emptyText}>No coordinators added yet.</Text>
          ) : (
            coordinators.map((coordinator) => (
              <View key={coordinator.id} style={styles.coordinatorItem}>
                <Text style={styles.coordinatorName}>{coordinator.name}</Text>
                <Text style={styles.detailText}>{coordinator.email}</Text>
                <Text style={styles.departmentBadge}>
                  {coordinator.department?.name || "No department"}
                </Text>
              </View>
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1730",
  },
  content: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    padding: 24,
  },
  backButton: {
    color: "#A9B9D3",
    fontSize: 15,
    marginBottom: 25,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#A9B9D3",
    fontSize: 15,
    marginTop: 8,
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#162642",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 18,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
    color: "#17243A",
    marginBottom: 16,
  },
  dropdown: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  dropdownText: {
    color: "#17243A",
    fontSize: 15,
  },
  dropdownArrow: {
    color: "#17243A",
  },
  dropdownList: {
    backgroundColor: "#203653",
    borderRadius: 8,
    marginBottom: 16,
    overflow: "hidden",
  },
  departmentOption: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#405572",
  },
  departmentOptionText: {
    color: "#FFFFFF",
    fontSize: 15,
  },
  addButton: {
    backgroundColor: "#3478F6",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  disabledButton: {
    opacity: 0.5,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  emptyText: {
    color: "#A9B9D3",
    fontSize: 14,
    padding: 12,
  },
  coordinatorItem: {
    backgroundColor: "#203653",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  coordinatorName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  detailText: {
    color: "#A9B9D3",
    fontSize: 14,
    marginTop: 5,
  },
  departmentBadge: {
    color: "#75A7FF",
    fontSize: 13,
    marginTop: 8,
  },
});
