import { useMemo, useState } from "react";
import {
    Alert,
    Modal,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import styles from "../../styles/assignments.styles";
import AdminSidebar from "../layout/AdminSidebar";

export type AssignmentStatus = "Active" | "Completed" | "Cancelled";

export interface AssignmentStudent {
  id: number;
  student_id: string;
  name: string;
}

export interface AssignmentCompany {
  id: number;
  company_name: string;
}

export interface Assignment {
  id: number;
  studentId: number;
  companyId: number;
  startDate: string;
  endDate: string;
  status: AssignmentStatus;
}

interface AssignmentsViewProps {
  assignments: Assignment[];
  students: AssignmentStudent[];
  companies: AssignmentCompany[];
  departmentName: string;
  isMobile: boolean;
  isTablet: boolean;
  sidebarVisible: boolean;
  onOpenSidebar: () => void;
  onCloseSidebar: () => void;
  onAddAssignment: (assignment: Omit<Assignment, "id">) => void;
  onEditAssignment: (assignment: Assignment) => void;
  onUpdateStatus: (id: number, status: AssignmentStatus) => void;
}

type FilterType = "All" | AssignmentStatus;

export default function AssignmentsView({
  assignments,
  students,
  companies,
  departmentName,
  isMobile,
  isTablet,
  sidebarVisible,
  onOpenSidebar,
  onCloseSidebar,
  onAddAssignment,
  onEditAssignment,
  onUpdateStatus,
}: AssignmentsViewProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(
    null,
  );

  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(
    null,
  );
  const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(
    null,
  );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<AssignmentStatus>("Active");

  const getStudent = (id: number) =>
    students.find((student) => student.id === id);

  const getCompany = (id: number) =>
    companies.find((company) => company.id === id);

  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const student = getStudent(assignment.studentId);
      const company = getCompany(assignment.companyId);

      const matchesSearch = [
        student?.name ?? "",
        student?.student_id ?? "",
        company?.company_name ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter = filter === "All" || assignment.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [assignments, students, companies, search, filter]);

  const openAddModal = () => {
    setEditingAssignment(null);
    setSelectedStudentId(null);
    setSelectedCompanyId(null);
    setStartDate("");
    setEndDate("");
    setStatus("Active");
    setModalVisible(true);
  };

  const openEditModal = (assignment: Assignment) => {
    setEditingAssignment(assignment);
    setSelectedStudentId(assignment.studentId);
    setSelectedCompanyId(assignment.companyId);
    setStartDate(assignment.startDate);
    setEndDate(assignment.endDate);
    setStatus(assignment.status);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (
      !selectedStudentId ||
      !selectedCompanyId ||
      !startDate.trim() ||
      !endDate.trim()
    ) {
      Alert.alert(
        "Missing Information",
        "Please select a student and company, and enter both training dates.",
      );
      return;
    }

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(startDate) || !datePattern.test(endDate)) {
      Alert.alert(
        "Invalid Date",
        "Please use the YYYY-MM-DD format for both dates.",
      );
      return;
    }

    const parsedStart = new Date(`${startDate}T00:00:00`);
    const parsedEnd = new Date(`${endDate}T00:00:00`);

    if (
      Number.isNaN(parsedStart.getTime()) ||
      Number.isNaN(parsedEnd.getTime()) ||
      parsedStart.toISOString().slice(0, 10) !== startDate ||
      parsedEnd.toISOString().slice(0, 10) !== endDate
    ) {
      Alert.alert("Invalid Date", "Please enter valid calendar dates.");
      return;
    }

    if (parsedEnd < parsedStart) {
      Alert.alert(
        "Invalid Date Range",
        "The end date cannot be earlier than the start date.",
      );
      return;
    }

    const assignmentData = {
      studentId: selectedStudentId,
      companyId: selectedCompanyId,
      startDate,
      endDate,
      status,
    };

    if (editingAssignment) {
      onEditAssignment({
        ...editingAssignment,
        ...assignmentData,
      });
    } else {
      onAddAssignment(assignmentData);
    }

    setModalVisible(false);
  };

  const handleStatusChange = (
    assignment: Assignment,
    newStatus: AssignmentStatus,
  ) => {
    Alert.alert(
      "Update Assignment",
      `Change this assignment's status to ${newStatus.toLowerCase()}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: () => onUpdateStatus(assignment.id, newStatus),
        },
      ],
    );
  };

  const getStatusStyle = (value: AssignmentStatus) => {
    if (value === "Active") {
      return [styles.statusBadge, styles.statusActive];
    }

    if (value === "Completed") {
      return [styles.statusBadge, styles.statusCompleted];
    }

    return [styles.statusBadge, styles.statusCancelled];
  };

  const getStatusTextStyle = (value: AssignmentStatus) => {
    if (value === "Active") return [styles.statusText, styles.statusActiveText];
    if (value === "Completed") {
      return [styles.statusText, styles.statusCompletedText];
    }
    return [styles.statusText, styles.statusCancelledText];
  };

  const activeCount = assignments.filter(
    (item) => item.status === "Active",
  ).length;
  const completedCount = assignments.filter(
    (item) => item.status === "Completed",
  ).length;
  const cancelledCount = assignments.filter(
    (item) => item.status === "Cancelled",
  ).length;

  return (
    <View style={styles.container}>
      {!isMobile && <AdminSidebar activeRoute="assignments" />}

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
            <AdminSidebar activeRoute="assignments" />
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
                <Text style={styles.title}>OJT Assignments</Text>
              </View>
            </View>

            <Pressable
              style={styles.addButton}
              onPress={openAddModal}
              disabled={students.length === 0 || companies.length === 0}
            >
              <Text style={styles.addButtonText}>
                {isMobile ? "+ Assign" : "+ New Assignment"}
              </Text>
            </Pressable>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Total Assignments</Text>
              <Text style={styles.statValue}>{assignments.length}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Active</Text>
              <Text style={styles.statValue}>{activeCount}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Completed</Text>
              <Text style={styles.statValue}>{completedCount}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Cancelled</Text>
              <Text style={styles.statValue}>{cancelledCount}</Text>
            </View>
          </View>

          <View style={styles.toolbar}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search student or company..."
              placeholderTextColor="#85817A"
              value={search}
              onChangeText={setSearch}
            />

            <View style={styles.departmentTag}>
              <Text style={styles.departmentText}>{departmentName}</Text>
            </View>
          </View>

          <View style={styles.toolbar}>
            {(["All", "Active", "Completed", "Cancelled"] as FilterType[]).map(
              (item) => (
                <Pressable
                  key={item}
                  style={[
                    styles.filterButton,
                    filter === item && styles.filterButtonActive,
                  ]}
                  onPress={() => setFilter(item)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === item && styles.filterTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ),
            )}
          </View>

          {filteredAssignments.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No assignments found</Text>
              <Text style={styles.emptyText}>
                Create an assignment or adjust your search and filters.
              </Text>
            </View>
          ) : (
            <View style={styles.list}>
              {filteredAssignments.map((assignment) => {
                const student = getStudent(assignment.studentId);
                const company = getCompany(assignment.companyId);

                return (
                  <View key={assignment.id} style={styles.assignmentCard}>
                    <View style={styles.cardTop}>
                      <View style={styles.studentAvatar}>
                        <Text style={styles.avatarText}>
                          {student?.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase() ?? "ST"}
                        </Text>
                      </View>

                      <View style={styles.studentInfo}>
                        <Text style={styles.studentName}>
                          {student?.name ?? "Unknown Student"}
                        </Text>
                        <Text style={styles.studentId}>
                          Student ID: {student?.student_id ?? "N/A"}
                        </Text>
                      </View>

                      <View style={getStatusStyle(assignment.status)}>
                        <Text style={getStatusTextStyle(assignment.status)}>
                          {assignment.status}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.companyName}>
                      {company?.company_name ?? "Company unavailable"}
                    </Text>

                    <View style={styles.detailGrid}>
                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Start Date</Text>
                        <Text style={styles.detailValue}>
                          {assignment.startDate}
                        </Text>
                      </View>

                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>
                          Expected End Date
                        </Text>
                        <Text style={styles.detailValue}>
                          {assignment.endDate}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.cardFooter}>
                      {assignment.status === "Active" && (
                        <>
                          <Pressable
                            style={styles.actionButton}
                            onPress={() =>
                              handleStatusChange(assignment, "Completed")
                            }
                          >
                            <Text style={styles.completeText}>
                              Mark Completed
                            </Text>
                          </Pressable>

                          <Pressable
                            style={styles.actionButton}
                            onPress={() =>
                              handleStatusChange(assignment, "Cancelled")
                            }
                          >
                            <Text style={styles.cancelText}>Cancel</Text>
                          </Pressable>
                        </>
                      )}

                      <Pressable
                        style={styles.actionButton}
                        onPress={() => openEditModal(assignment)}
                      >
                        <Text style={styles.editText}>Edit</Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <ScrollView
            style={{ width: "100%", maxWidth: 540, flexGrow: 0 }}
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.modalCard}>
              <View>
                <Text style={styles.modalTitle}>
                  {editingAssignment ? "Edit Assignment" : "New OJT Assignment"}
                </Text>
                <Text style={styles.modalSubtitle}>
                  Select a student, company, and training period.
                </Text>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Select Student</Text>
                <View style={styles.pickerList}>
                  <ScrollView nestedScrollEnabled>
                    {students.map((student) => (
                      <Pressable
                        key={student.id}
                        style={[
                          styles.pickerOption,
                          selectedStudentId === student.id &&
                            styles.pickerOptionSelected,
                        ]}
                        onPress={() => setSelectedStudentId(student.id)}
                      >
                        <Text style={styles.pickerOptionText}>
                          {student.name} ({student.student_id})
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
                {students.length === 0 && (
                  <Text style={styles.pickerHint}>
                    No students available. Add students first.
                  </Text>
                )}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Select Company</Text>
                <View style={styles.pickerList}>
                  <ScrollView nestedScrollEnabled>
                    {companies.map((company) => (
                      <Pressable
                        key={company.id}
                        style={[
                          styles.pickerOption,
                          selectedCompanyId === company.id &&
                            styles.pickerOptionSelected,
                        ]}
                        onPress={() => setSelectedCompanyId(company.id)}
                      >
                        <Text style={styles.pickerOptionText}>
                          {company.company_name}
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                </View>
                {companies.length === 0 && (
                  <Text style={styles.pickerHint}>
                    No companies available. Register a company first.
                  </Text>
                )}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>OJT Start Date</Text>
                <TextInput
                  style={styles.input}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#85817A"
                  value={startDate}
                  onChangeText={setStartDate}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Expected End Date</Text>
                <TextInput
                  style={styles.input}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#85817A"
                  value={endDate}
                  onChangeText={setEndDate}
                />
              </View>

              {editingAssignment && (
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Assignment Status</Text>
                  <View style={styles.statusOptions}>
                    {(
                      ["Active", "Completed", "Cancelled"] as AssignmentStatus[]
                    ).map((item) => (
                      <Pressable
                        key={item}
                        style={[
                          styles.statusOption,
                          status === item && styles.statusOptionSelected,
                        ]}
                        onPress={() => setStatus(item)}
                      >
                        <Text
                          style={[
                            styles.statusOptionText,
                            status === item && styles.statusOptionTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              )}

              <View style={styles.modalActions}>
                <Pressable
                  style={styles.cancelButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </Pressable>

                <Pressable style={styles.saveButton} onPress={handleSave}>
                  <Text style={styles.saveButtonText}>
                    {editingAssignment ? "Save Changes" : "Create Assignment"}
                  </Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}
