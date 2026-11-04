import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAppData } from "../../context/AppDataContext";

export default function DepartmentsScreen() {
  const [departmentName, setDepartmentName] = useState("");
  const { departments, addDepartment } = useAppData();

  const handleAddDepartment = () => {
    if (!departmentName.trim()) {
      Alert.alert("Required", "Please enter a department name.");
      return;
    }

    const added = addDepartment(departmentName);

    if (!added) {
      Alert.alert(
        "Department already exists",
        "Please enter a different department name.",
      );
      return;
    }

    setDepartmentName("");
    Alert.alert("Success", "Department added successfully.");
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
          />

          <Pressable style={styles.addButton} onPress={handleAddDepartment}>
            <Text style={styles.addButtonText}>+ Add Department</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Department List ({departments.length})
          </Text>

          {departments.length === 0 ? (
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
