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

export default function CoordinatorsScreen() {
  const { departments, coordinators, addCoordinator } = useAppData();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [showDepartments, setShowDepartments] = useState(false);

  const handleAddCoordinator = () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      !selectedDepartment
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

    const added = addCoordinator(name, email, password, selectedDepartment);

    if (!added) {
      Alert.alert(
        "Unable to Add Coordinator",
        "This email may already exist. Please check your information.",
      );
      return;
    }

    setName("");
    setEmail("");
    setPassword("");
    setSelectedDepartment("");

    Alert.alert("Success", "Coordinator account created successfully.");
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
              departments.length === 0 && styles.disabledButton,
            ]}
            onPress={handleAddCoordinator}
            disabled={departments.length === 0}
          >
            <Text style={styles.addButtonText}>+ Add Coordinator</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Coordinator List ({coordinators.length})
          </Text>

          {coordinators.length === 0 ? (
            <Text style={styles.emptyText}>No coordinators added yet.</Text>
          ) : (
            coordinators.map((coordinator) => {
              const department = departments.find(
                (item) => item.id === coordinator.departmentId,
              );

              return (
                <View key={coordinator.id} style={styles.coordinatorItem}>
                  <Text style={styles.coordinatorName}>{coordinator.name}</Text>
                  <Text style={styles.detailText}>{coordinator.email}</Text>
                  <Text style={styles.departmentBadge}>
                    {department?.name || "No department"}
                  </Text>
                </View>
              );
            })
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
