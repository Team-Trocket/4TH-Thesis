import { useState } from "react";
import { Alert, useWindowDimensions } from "react-native";

import AssignmentsView, {
    Assignment,
    AssignmentCompany,
    AssignmentStatus,
    AssignmentStudent,
} from "../../components/coordinator/AssignmentsView";

// Temporary student records
const sampleStudents: AssignmentStudent[] = [
  {
    id: 1,
    student_id: "2024-0001",
    name: "Juan Dela Cruz",
  },
  {
    id: 2,
    student_id: "2024-0002",
    name: "Maria Santos",
  },
  {
    id: 3,
    student_id: "2024-0003",
    name: "Pedro Garcia",
  },
];

// Temporary company records
const sampleCompanies: AssignmentCompany[] = [
  {
    id: 1,
    company_name: "Alliance Software Inc.",
  },
  {
    id: 2,
    company_name: "TechnoRise Solutions",
  },
  {
    id: 3,
    company_name: "Global Web Services",
  },
];

// Temporary assignment records
const initialAssignments: Assignment[] = [
  {
    id: 1,
    studentId: 1,
    companyId: 1,
    startDate: "2026-11-03",
    endDate: "2027-03-03",
    status: "Active",
  },
  {
    id: 2,
    studentId: 2,
    companyId: 2,
    startDate: "2026-10-15",
    endDate: "2027-02-15",
    status: "Active",
  },
  {
    id: 3,
    studentId: 3,
    companyId: 3,
    startDate: "2026-06-01",
    endDate: "2026-10-01",
    status: "Completed",
  },
];

export default function AssignmentsScreen() {
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1100;

  const [assignments, setAssignments] =
    useState<Assignment[]>(initialAssignments);

  const [sidebarVisible, setSidebarVisible] = useState(false);

  const departmentName = "BS Information Technology";

  const addAssignment = (assignmentData: Omit<Assignment, "id">) => {
    const alreadyAssigned = assignments.some(
      (assignment) =>
        assignment.studentId === assignmentData.studentId &&
        assignment.status === "Active",
    );

    if (alreadyAssigned && assignmentData.status === "Active") {
      Alert.alert(
        "Student Already Assigned",
        "This student already has an active OJT assignment.",
      );
      return;
    }

    setAssignments((previous) => [
      ...previous,
      {
        ...assignmentData,
        id: Date.now(),
      },
    ]);
  };

  const editAssignment = (updatedAssignment: Assignment) => {
    const alreadyAssigned = assignments.some(
      (assignment) =>
        assignment.id !== updatedAssignment.id &&
        assignment.studentId === updatedAssignment.studentId &&
        assignment.status === "Active" &&
        updatedAssignment.status === "Active",
    );

    if (alreadyAssigned) {
      Alert.alert(
        "Student Already Assigned",
        "This student already has another active OJT assignment.",
      );
      return;
    }

    setAssignments((previous) =>
      previous.map((assignment) =>
        assignment.id === updatedAssignment.id ? updatedAssignment : assignment,
      ),
    );
  };

  const updateAssignmentStatus = (id: number, status: AssignmentStatus) => {
    setAssignments((previous) =>
      previous.map((assignment) =>
        assignment.id === id ? { ...assignment, status } : assignment,
      ),
    );
  };

  return (
    <AssignmentsView
      assignments={assignments}
      students={sampleStudents}
      companies={sampleCompanies}
      departmentName={departmentName}
      isMobile={isMobile}
      isTablet={isTablet}
      sidebarVisible={sidebarVisible}
      onOpenSidebar={() => setSidebarVisible(true)}
      onCloseSidebar={() => setSidebarVisible(false)}
      onAddAssignment={addAssignment}
      onEditAssignment={editAssignment}
      onUpdateStatus={updateAssignmentStatus}
    />
  );
}
