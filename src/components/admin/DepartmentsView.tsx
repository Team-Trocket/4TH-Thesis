import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import AdminSidebar from "../layout/AdminSidebar";

import styles from "../../styles/departments.styles";
import { Colors } from "../../theme/theme";

interface Department {
  id: number;
  name: string;
}

interface DepartmentsViewProps {
  departmentName: string;
  departments: Department[];
  loading: boolean;
  saving: boolean;
  sidebarVisible: boolean;
  isMobile: boolean;

  onDepartmentNameChange: (value: string) => void;
  onAddDepartment: () => void;
  onOpenSidebar: () => void;
  onCloseSidebar: () => void;
}

export default function DepartmentsView({
  departmentName,
  departments,
  loading,
  saving,
  sidebarVisible,
  isMobile,
  onDepartmentNameChange,
  onAddDepartment,
  onOpenSidebar,
  onCloseSidebar,
}: DepartmentsViewProps) {
  return (
    <View style={styles.appContainer}>
      <AdminSidebar
        visible={sidebarVisible}
        activeRoute="departments"
        onClose={onCloseSidebar}
      />

      <View style={styles.mainContainer}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Page Header */}
          <View style={styles.topBar}>
            <View style={styles.topBarLeft}>
              {isMobile && (
                <Pressable style={styles.menuButton} onPress={onOpenSidebar}>
                  <Text style={styles.menuButtonText}>☰</Text>
                </Pressable>
              )}

              <View>
                <Text style={styles.eyebrow}>ADMINISTRATION</Text>
                <Text style={styles.pageTitle}>Departments</Text>
              </View>
            </View>
          </View>

          <Text style={styles.subtitle}>
            Create and manage the academic departments in your school.
          </Text>

          {/* Add Department */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Add New Department</Text>

              <Text style={styles.sectionSubtitle}>
                Enter the name of the department you want to add.
              </Text>
            </View>

            <Text style={styles.label}>Department Name</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter department name"
              placeholderTextColor={Colors.textMuted}
              value={departmentName}
              onChangeText={onDepartmentNameChange}
              editable={!saving}
              onSubmitEditing={onAddDepartment}
              returnKeyType="done"
            />

            <View style={styles.formActions}>
              <Pressable
                style={[styles.addButton, saving && styles.disabledButton]}
                onPress={onAddDepartment}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color={Colors.white} />
                ) : (
                  <Text style={styles.addButtonText}>+ Add Department</Text>
                )}
              </Pressable>
            </View>
          </View>

          {/* Department List */}
          <View style={styles.card}>
            <View style={styles.listHeader}>
              <View>
                <Text style={styles.sectionTitle}>Department List</Text>

                <Text style={styles.sectionSubtitle}>
                  All departments registered in the system.
                </Text>
              </View>

              <View style={styles.countBadge}>
                <Text style={styles.countText}>{departments.length} TOTAL</Text>
              </View>
            </View>

            {loading ? (
              <View style={styles.loader}>
                <ActivityIndicator color={Colors.electricBlue} />
              </View>
            ) : departments.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyTitle}>No Departments Yet</Text>

                <Text style={styles.emptyText}>
                  Departments you create will appear here.
                </Text>
              </View>
            ) : (
              <View style={styles.departmentList}>
                {departments.map((department) => (
                  <View key={department.id} style={styles.departmentItem}>
                    <View style={styles.departmentIcon}>
                      <Text style={styles.departmentIconText}>
                        {department.name.charAt(0).toUpperCase()}
                      </Text>
                    </View>

                    <View style={styles.departmentInfo}>
                      <Text style={styles.departmentName}>
                        {department.name}
                      </Text>

                      <Text style={styles.departmentId}>
                        Department ID: {department.id}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          <Text style={styles.footer}>
            NCC OJT Management System · Department Management
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}
