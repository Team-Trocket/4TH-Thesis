import React, { createContext, useContext, useState } from "react";

export type Department = {
  id: string;
  name: string;
};

export type Coordinator = {
  id: string;
  name: string;
  email: string;
  password: string;
  departmentId: string;
};

export type Student = {
  id: string;
  studentId: string;
  name: string;
  email: string;
  departmentId: string;
};

type AppDataContextType = {
  departments: Department[];
  coordinators: Coordinator[];
  students: Student[];
  addDepartment: (name: string) => boolean;
  addCoordinator: (
    name: string,
    email: string,
    password: string,
    departmentId: string,
  ) => boolean;
  addStudent: (
    studentId: string,
    name: string,
    email: string,
    departmentId: string,
  ) => boolean;
};

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [coordinators, setCoordinators] = useState<Coordinator[]>([]);
  const [students, setStudents] = useState<Student[]>([]);

  const addDepartment = (name: string) => {
    const cleanName = name.trim();

    if (
      !cleanName ||
      departments.some(
        (department) =>
          department.name.toLowerCase() === cleanName.toLowerCase(),
      )
    ) {
      return false;
    }

    setDepartments((current) => [
      ...current,
      { id: Date.now().toString(), name: cleanName },
    ]);

    return true;
  };

  const addCoordinator = (
    name: string,
    email: string,
    password: string,
    departmentId: string,
  ) => {
    const cleanEmail = email.trim().toLowerCase();

    if (
      !name.trim() ||
      !cleanEmail ||
      !password.trim() ||
      !departmentId ||
      !departments.some((department) => department.id === departmentId) ||
      coordinators.some((coordinator) => coordinator.email === cleanEmail)
    ) {
      return false;
    }

    setCoordinators((current) => [
      ...current,
      {
        id: Date.now().toString(),
        name: name.trim(),
        email: cleanEmail,
        password: password,
        departmentId,
      },
    ]);

    return true;
  };

  const addStudent = (
    studentId: string,
    name: string,
    email: string,
    departmentId: string,
  ) => {
    const cleanStudentId = studentId.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();

    if (
      !cleanStudentId ||
      !name.trim() ||
      !cleanEmail ||
      !departmentId ||
      !departments.some((department) => department.id === departmentId) ||
      students.some(
        (student) =>
          student.studentId.toLowerCase() === cleanStudentId ||
          student.email === cleanEmail,
      )
    ) {
      return false;
    }

    setStudents((current) => [
      ...current,
      {
        id: Date.now().toString(),
        studentId: studentId.trim(),
        name: name.trim(),
        email: cleanEmail,
        departmentId,
      },
    ]);

    return true;
  };

  return (
    <AppDataContext.Provider
      value={{
        departments,
        coordinators,
        students,
        addDepartment,
        addCoordinator,
        addStudent,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }

  return context;
}
