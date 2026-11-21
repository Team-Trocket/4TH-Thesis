import { useState } from "react";
import { Alert, useWindowDimensions } from "react-native";

import StudentsView, {
    Student,
} from "../../components/coordinator/StudentsView";

const initialStudents: Student[] = [
  {
    id: 1,
    student_id: "2024-0001",
    name: "Juan Dela Cruz",
    email: "juan.delacruz@example.com",
    status: "Active",
  },
  {
    id: 2,
    student_id: "2024-0002",
    name: "Maria Santos",
    email: "maria.santos@example.com",
    status: "Active",
  },
  {
    id: 3,
    student_id: "2024-0003",
    name: "Pedro Garcia",
    email: "pedro.garcia@example.com",
    status: "Active",
  },
];

export default function StudentsScreen() {
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1100;

  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const departmentName = "BS Information Technology";

  const addStudent = (studentData: Omit<Student, "id" | "status">) => {
    const duplicateId = students.some(
      (student) =>
        student.student_id.toLowerCase() ===
        studentData.student_id.toLowerCase(),
    );

    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() === studentData.email.toLowerCase(),
    );

    if (duplicateId || duplicateEmail) {
      Alert.alert(
        "Duplicate Student",
        duplicateId
          ? "This Student ID already exists."
          : "This email address is already registered.",
      );
      return;
    }

    setStudents((previous) => [
      ...previous,
      {
        ...studentData,
        id: Date.now(),
        status: "Active",
      },
    ]);
  };

  const editStudent = (updatedStudent: Student) => {
    const duplicate = students.some(
      (student) =>
        student.id !== updatedStudent.id &&
        (student.student_id.toLowerCase() ===
          updatedStudent.student_id.toLowerCase() ||
          student.email.toLowerCase() === updatedStudent.email.toLowerCase()),
    );

    if (duplicate) {
      Alert.alert(
        "Duplicate Information",
        "Another student already uses that Student ID or email.",
      );
      return;
    }

    setStudents((previous) =>
      previous.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student,
      ),
    );
  };

  const deleteStudent = (id: number) => {
    setStudents((previous) => previous.filter((student) => student.id !== id));
  };

  return (
    <StudentsView
      students={students}
      departmentName={departmentName}
      isMobile={isMobile}
      isTablet={isTablet}
      sidebarVisible={sidebarVisible}
      onOpenSidebar={() => setSidebarVisible(true)}
      onCloseSidebar={() => setSidebarVisible(false)}
      onAddStudent={addStudent}
      onEditStudent={editStudent}
      onDeleteStudent={deleteStudent}
    />
  );
}
