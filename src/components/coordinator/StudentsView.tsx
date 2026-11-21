import { useState } from "react";
import {
    Alert,
    Modal,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import styles from "../../styles/students.styles";
import AdminSidebar from "../layout/AdminSidebar";

export interface Student {
  id: number;
  student_id: string;
  name: string;
  email: string;
  status: string;
}

interface StudentsViewProps {
  students: Student[];
  departmentName: string;
  isMobile: boolean;
  isTablet: boolean;
  sidebarVisible: boolean;
  onOpenSidebar: () => void;
  onCloseSidebar: () => void;
  onAddStudent: (student: Omit<Student, "id" | "status">) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (id: number) => void;
}

export default function StudentsView({
  students,
  departmentName,
  isMobile,
  isTablet,
  sidebarVisible,
  onOpenSidebar,
  onCloseSidebar,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
}: StudentsViewProps) {
  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const filteredStudents = students.filter((student) =>
    `${student.student_id} ${student.name} ${student.email}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const openAddModal = () => {
    setEditingStudent(null);
    setStudentId("");
    setName("");
    setEmail("");
    setModalVisible(true);
  };

  const openEditModal = (student: Student) => {
    setEditingStudent(student);
    setStudentId(student.student_id);
    setName(student.name);
    setEmail(student.email);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!studentId.trim() || !name.trim() || !email.trim()) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (editingStudent) {
      onEditStudent({
        ...editingStudent,
        student_id: studentId.trim(),
        name: name.trim(),
        email: email.trim(),
      });
    } else {
      onAddStudent({
        student_id: studentId.trim(),
        name: name.trim(),
        email: email.trim(),
      });
    }

    setModalVisible(false);
  };

  const confirmDelete = (student: Student) => {
    Alert.alert(
      "Delete Student",
      `Are you sure you want to delete ${student.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDeleteStudent(student.id),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {!isMobile && <AdminSidebar activeRoute="students" />}

      <Modal
        visible={isMobile && sidebarVisible}
        transparent
        animationType="fade"
        onRequestClose={onCloseSidebar}
      >
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            backgroundColor: "rgba(0,0,0,0.6)",
          }}
        >
          <View style={{ width: 280, maxWidth: "85%" }}>
            <AdminSidebar activeRoute="students" />
          </View>
          <Pressable style={{ flex: 1 }} onPress={onCloseSidebar} />
        </View>
      </Modal>

      <View style={styles.main}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            (isMobile || isTablet) && styles.mobileContent,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              {isMobile && (
                <Pressable style={styles.menuButton} onPress={onOpenSidebar}>
                  <Text style={styles.menuText}>☰</Text>
                </Pressable>
              )}
              <View>
                <Text style={styles.eyebrow}>COORDINATOR PORTAL</Text>
                <Text style={styles.title}>Manage Students</Text>
              </View>
            </View>

            <Pressable style={styles.addButton} onPress={openAddModal}>
              <Text style={styles.addButtonText}>
                {isMobile ? "+ Add" : "+ Add Student"}
              </Text>
            </Pressable>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Students</Text>
              <Text style={styles.statValue}>{students.length}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Active Students</Text>
              <Text style={styles.statValue}>
                {
                  students.filter((student) => student.status === "Active")
                    .length
                }
              </Text>
            </View>
          </View>

          <View style={styles.toolbar}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search by Student ID, name, or email..."
              placeholderTextColor="#85817A"
              value={search}
              onChangeText={setSearch}
            />

            <View style={styles.departmentTag}>
              <Text style={styles.departmentText}>{departmentName}</Text>
            </View>
          </View>

          <View style={styles.tableCard}>
            {!isMobile && (
              <View style={styles.tableHeader}>
                <Text style={[styles.tableHeaderText, { flex: 2 }]}>
                  STUDENT
                </Text>
                <Text style={[styles.tableHeaderText, { flex: 2 }]}>EMAIL</Text>
                <Text style={[styles.tableHeaderText, { width: 65 }]}>
                  STATUS
                </Text>
                <Text style={[styles.tableHeaderText, { width: 120 }]}>
                  ACTIONS
                </Text>
              </View>
            )}

            {filteredStudents.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>No students found</Text>
                <Text style={styles.emptyText}>
                  Add a student or try another search.
                </Text>
              </View>
            ) : (
              filteredStudents.map((student) => (
                <View key={student.id} style={styles.studentRow}>
                  <View style={styles.studentInfo}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {student.name.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.studentName}>{student.name}</Text>
                      <Text style={styles.studentId}>{student.student_id}</Text>
                    </View>
                  </View>

                  <Text style={styles.email} numberOfLines={1}>
                    {student.email}
                  </Text>

                  {!isMobile && (
                    <View style={{ width: 65 }}>
                      <View style={styles.status}>
                        <Text style={styles.statusText}>{student.status}</Text>
                      </View>
                    </View>
                  )}

                  <View style={styles.actions}>
                    <Pressable
                      style={styles.actionButton}
                      onPress={() => openEditModal(student)}
                    >
                      <Text style={styles.editText}>Edit</Text>
                    </Pressable>
                    <Pressable
                      style={styles.actionButton}
                      onPress={() => confirmDelete(student)}
                    >
                      <Text style={styles.deleteText}>Delete</Text>
                    </Pressable>
                  </View>
                </View>
              ))
            )}
          </View>
        </ScrollView>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View>
              <Text style={styles.modalTitle}>
                {editingStudent ? "Edit Student" : "Add New Student"}
              </Text>
              <Text style={styles.modalSubtitle}>
                Enter the student's basic information.
              </Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Student ID</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 2024-0001"
                value={studentId}
                onChangeText={setStudentId}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter full name"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter email address"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveText}>
                  {editingStudent ? "Save Changes" : "Add Student"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
