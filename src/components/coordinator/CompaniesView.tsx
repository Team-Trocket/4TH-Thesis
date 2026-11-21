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

import styles from "../../styles/companies.styles";
import AdminSidebar from "../layout/AdminSidebar";

export interface Company {
  id: number;
  company_name: string;
  address: string;
  industry: string;
}

interface CompaniesViewProps {
  companies: Company[];
  departmentName: string;
  isMobile: boolean;
  isTablet: boolean;
  sidebarVisible: boolean;
  onOpenSidebar: () => void;
  onCloseSidebar: () => void;
  onAddCompany: (company: Omit<Company, "id">) => void;
  onEditCompany: (company: Company) => void;
  onDeleteCompany: (id: number) => void;
}

export default function CompaniesView({
  companies,
  departmentName,
  isMobile,
  isTablet,
  sidebarVisible,
  onOpenSidebar,
  onCloseSidebar,
  onAddCompany,
  onEditCompany,
  onDeleteCompany,
}: CompaniesViewProps) {
  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);

  const [companyName, setCompanyName] = useState("");
  const [address, setAddress] = useState("");
  const [industry, setIndustry] = useState("");

  const filteredCompanies = companies.filter((company) =>
    `${company.company_name} ${company.address} ${company.industry}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const openAddModal = () => {
    setEditingCompany(null);
    setCompanyName("");
    setAddress("");
    setIndustry("");
    setModalVisible(true);
  };

  const openEditModal = (company: Company) => {
    setEditingCompany(company);
    setCompanyName(company.company_name);
    setAddress(company.address);
    setIndustry(company.industry);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!companyName.trim() || !address.trim() || !industry.trim()) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    const companyData = {
      company_name: companyName.trim(),
      address: address.trim(),
      industry: industry.trim(),
    };

    if (editingCompany) {
      onEditCompany({
        ...editingCompany,
        ...companyData,
      });
    } else {
      onAddCompany(companyData);
    }

    setModalVisible(false);
  };

  const confirmDelete = (company: Company) => {
    Alert.alert(
      "Delete Company",
      `Are you sure you want to delete ${company.company_name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDeleteCompany(company.id),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {!isMobile && (
        <AdminSidebar activeRoute="companies" onClose={onCloseSidebar} />
      )}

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
            <AdminSidebar activeRoute="companies" onClose={onCloseSidebar} />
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
                <Text style={styles.title}>Manage Companies</Text>
              </View>
            </View>

            <Pressable style={styles.addButton} onPress={openAddModal}>
              <Text style={styles.addButtonText}>
                {isMobile ? "+ Add" : "+ Add Company"}
              </Text>
            </Pressable>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Registered Companies</Text>
              <Text style={styles.statValue}>{companies.length}</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Industries</Text>
              <Text style={styles.statValue}>
                {new Set(companies.map((company) => company.industry)).size}
              </Text>
            </View>
          </View>

          <View style={styles.toolbar}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search company, address, or industry..."
              placeholderTextColor="#85817A"
              value={search}
              onChangeText={setSearch}
            />

            <View style={styles.departmentTag}>
              <Text style={styles.departmentText}>{departmentName}</Text>
            </View>
          </View>

          {filteredCompanies.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No companies found</Text>
              <Text style={styles.emptyText}>
                Add a company or try a different search.
              </Text>
            </View>
          ) : (
            <View style={styles.list}>
              {filteredCompanies.map((company) => (
                <View key={company.id} style={styles.companyCard}>
                  <View style={styles.companyTop}>
                    <View style={styles.companyIcon}>
                      <Text style={styles.companyIconText}>▦</Text>
                    </View>

                    <View style={styles.companyInfo}>
                      <Text style={styles.companyName}>
                        {company.company_name}
                      </Text>
                      <Text style={styles.companyIndustry}>
                        {company.industry}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.companyDetails}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>⌖</Text>
                      <Text style={styles.detailText}>{company.address}</Text>
                    </View>
                  </View>

                  <View style={styles.cardFooter}>
                    <Pressable
                      style={styles.actionButton}
                      onPress={() => openEditModal(company)}
                    >
                      <Text style={styles.editText}>Edit</Text>
                    </Pressable>

                    <Pressable
                      style={styles.actionButton}
                      onPress={() => confirmDelete(company)}
                    >
                      <Text style={styles.deleteText}>Delete</Text>
                    </Pressable>
                  </View>
                </View>
              ))}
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
          <View style={styles.modalCard}>
            <View>
              <Text style={styles.modalTitle}>
                {editingCompany ? "Edit Company" : "Register Company"}
              </Text>
              <Text style={styles.modalSubtitle}>
                Enter the company's information below.
              </Text>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Company Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter company name"
                value={companyName}
                onChangeText={setCompanyName}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Company Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter company address"
                value={address}
                onChangeText={setAddress}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Industry</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Information Technology"
                value={industry}
                onChangeText={setIndustry}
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
                  {editingCompany ? "Save Changes" : "Register Company"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
