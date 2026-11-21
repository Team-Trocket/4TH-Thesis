import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

import AdminSidebar from "../layout/AdminSidebar";

import styles from "../../styles/coordinators.styles";
import { Colors } from "../../theme/theme";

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

interface CoordinatorsViewProps {
  departments: Department[];
  coordinators: Coordinator[];

  name: string;
  email: string;
  password: string;
  selectedDepartment: number | null;

  showDepartments: boolean;
  loading: boolean;
  saving: boolean;
  sidebarVisible: boolean;
  isMobile: boolean;

  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSelectDepartment: (id: number) => void;
  onToggleDepartments: () => void;

  onAddCoordinator: () => void;
  onOpenSidebar: () => void;
  onCloseSidebar: () => void;
  onBack: () => void;
}

export default function CoordinatorsView({
  departments,
  coordinators,
  name,
  email,
  password,
  selectedDepartment,
  showDepartments,
  loading,
  saving,
  sidebarVisible,
  isMobile,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onSelectDepartment,
  onToggleDepartments,
  onAddCoordinator,
  onOpenSidebar,
  onCloseSidebar,
  onBack,
}: CoordinatorsViewProps) {
  const selectedDepartmentName = departments.find(
    (department) => department.id === selectedDepartment,
  )?.name;

  return (
    <View style={styles.appContainer}>
      <AdminSidebar
        visible={sidebarVisible}
        activeRoute="coordinators"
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
          {/* Header */}
          <View style={styles.topBar}>
            <View style={styles.topBarLeft}>
              {isMobile && (
                <Pressable style={styles.menuButton} onPress={onOpenSidebar}>
                  <Text style={styles.menuButtonText}>☰</Text>
                </Pressable>
              )}

              <View>
                <Text style={styles.eyebrow}>ADMINISTRATION</Text>
                <Text style={styles.pageTitle}>Coordinators</Text>
              </View>
            </View>
          </View>

          <Text style={styles.subtitle}>
            Create coordinator accounts and assign them to their respective
            departments.
          </Text>

          {/* Add Coordinator Form */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Add New Coordinator</Text>
              <Text style={styles.sectionSubtitle}>
                Enter the coordinator's information below.
              </Text>
            </View>

            <View style={styles.formGrid}>
              <View style={styles.field}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter coordinator name"
                  placeholderTextColor="#85817A"
                  value={name}
                  onChangeText={onNameChange}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter email address"
                  placeholderTextColor="#85817A"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={onEmailChange}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Password</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Minimum 6 characters"
                  placeholderTextColor="#85817A"
                  secureTextEntry
                  value={password}
                  onChangeText={onPasswordChange}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Department</Text>

                <Pressable
                  style={styles.dropdown}
                  onPress={onToggleDepartments}
                >
                  <Text style={styles.dropdownText}>
                    {selectedDepartmentName || "Select a department"}
                  </Text>

                  <Text style={styles.dropdownArrow}>
                    {showDepartments ? "▲" : "▼"}
                  </Text>
                </Pressable>

                {showDepartments && (
                  <View style={styles.dropdownList}>
                    {departments.length === 0 ? (
                      <View style={styles.departmentOption}>
                        <Text style={styles.emptyText}>
                          No departments available. Add a department first.
                        </Text>
                      </View>
                    ) : (
                      departments.map((department) => (
                        <Pressable
                          key={department.id}
                          style={styles.departmentOption}
                          onPress={() => onSelectDepartment(department.id)}
                        >
                          <Text style={styles.departmentOptionText}>
                            {department.name}
                          </Text>
                        </Pressable>
                      ))
                    )}
                  </View>
                )}
              </View>
            </View>

            <View style={styles.formActions}>
              <Pressable
                style={[
                  styles.addButton,
                  (departments.length === 0 || saving) && styles.disabledButton,
                ]}
                onPress={onAddCoordinator}
                disabled={departments.length === 0 || saving}
              >
                {saving ? (
                  <ActivityIndicator color={Colors.white} />
                ) : (
                  <Text style={styles.addButtonText}>+ Add Coordinator</Text>
                )}
              </Pressable>
            </View>
          </View>

          {/* Coordinator List */}
          <View style={styles.card}>
            <View style={styles.listHeader}>
              <View>
                <Text style={styles.sectionTitle}>Coordinator List</Text>
                <Text style={styles.sectionSubtitle}>
                  View all registered system coordinators.
                </Text>
              </View>

              <View style={styles.countBadge}>
                <Text style={styles.countText}>
                  {coordinators.length} TOTAL
                </Text>
              </View>
            </View>

            {loading ? (
              <View style={styles.loader}>
                <ActivityIndicator color={Colors.electricBlue} />
              </View>
            ) : coordinators.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyTitle}>No Coordinators Yet</Text>
                <Text style={styles.emptyText}>
                  Coordinator accounts will appear here after they are created.
                </Text>
              </View>
            ) : (
              <View style={styles.coordinatorList}>
                {coordinators.map((coordinator) => (
                  <View key={coordinator.id} style={styles.coordinatorItem}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {coordinator.name.charAt(0).toUpperCase()}
                      </Text>
                    </View>

                    <View style={styles.coordinatorInfo}>
                      <Text style={styles.coordinatorName}>
                        {coordinator.name}
                      </Text>

                      <Text style={styles.coordinatorEmail}>
                        {coordinator.email}
                      </Text>

                      <View style={styles.departmentBadge}>
                        <Text style={styles.departmentText}>
                          {coordinator.department?.name || "No department"}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          <Text style={styles.subtitle}>
            NCC OJT Management System · Coordinator Management
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}
