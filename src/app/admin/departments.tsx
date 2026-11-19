import { router } from "expo-router";
import { useEffect, useState } from "react";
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

export default function DepartmentsScreen() {
  const [departmentName, setDepartmentName] = useState("");
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load departments from Laravel
  const fetchDepartments = async () => {
    try {
      const response = await apiRequest("/departments", "GET", undefined, true);

      const departmentList = response.departments;

      setDepartments(Array.isArray(departmentList) ? departmentList : []);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Unable to load departments.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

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
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back to Dashboard</Text>
        </Pressable>

        <Text style={styles.title}>Manage Departments</Text>
        <Text style={styles.subtitle}>
          Add and manage the departments in your school.
        </Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Add New Department</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter department name"
            placeholderTextColor="#8B98AD"
            value={departmentName}
            onChangeText={setDepartmentName}
            editable={!saving}
          />

          <Pressable
            style={[styles.addButton, saving && styles.buttonDisabled]}
            onPress={handleAddDepartment}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.addButtonText}>+ Add Department</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Department List ({departments.length})
          </Text>

          {loading ? (
            <ActivityIndicator color="#FFFFFF" size="large" />
          ) : departments.length === 0 ? (
            <Text style={styles.emptyText}>No departments added yet.</Text>
          ) : (
            departments.map((department) => (
              <View key={department.id} style={styles.departmentItem}>
                <Text style={styles.departmentName}>{department.name}</Text>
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
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
    color: "#17243A",
    marginBottom: 15,
  },
  addButton: {
    backgroundColor: "#3478F6",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  emptyText: {
    color: "#A9B9D3",
    fontSize: 14,
  },
  departmentItem: {
    backgroundColor: "#203653",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  departmentName: {
    color: "#FFFFFF",
    fontSize: 15,
  },
});
