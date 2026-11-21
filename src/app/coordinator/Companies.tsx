import { useState } from "react";
import { Alert, useWindowDimensions } from "react-native";

import CompaniesView, {
  Company,
} from "../../components/coordinator/CompaniesView";

const initialCompanies: Company[] = [
  {
    id: 1,
    company_name: "Alliance Software Inc.",
    address: "Cebu City, Cebu",
    industry: "Software Development",
  },
  {
    id: 2,
    company_name: "TechnoRise Solutions",
    address: "Mandaue City, Cebu",
    industry: "Information Technology",
  },
  {
    id: 3,
    company_name: "Global Web Services",
    address: "Lapu-Lapu City, Cebu",
    industry: "Web Development",
  },
];

export default function CompaniesScreen() {
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1100;

  const [companies, setCompanies] = useState<Company[]>(initialCompanies);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const departmentName = "BS Information Technology";

  const addCompany = (companyData: Omit<Company, "id">) => {
    const duplicate = companies.some(
      (company) =>
        company.company_name.toLowerCase() ===
        companyData.company_name.toLowerCase(),
    );

    if (duplicate) {
      Alert.alert("Duplicate Company", "This company is already registered.");
      return;
    }

    setCompanies((previous) => [
      ...previous,
      {
        ...companyData,
        id: Date.now(),
      },
    ]);
  };

  const editCompany = (updatedCompany: Company) => {
    const duplicate = companies.some(
      (company) =>
        company.id !== updatedCompany.id &&
        company.company_name.toLowerCase() ===
          updatedCompany.company_name.toLowerCase(),
    );

    if (duplicate) {
      Alert.alert(
        "Duplicate Company",
        "Another company already uses this name.",
      );
      return;
    }

    setCompanies((previous) =>
      previous.map((company) =>
        company.id === updatedCompany.id ? updatedCompany : company,
      ),
    );
  };

  const deleteCompany = (id: number) => {
    setCompanies((previous) => previous.filter((company) => company.id !== id));
  };

  return (
    <CompaniesView
      companies={companies}
      departmentName={departmentName}
      isMobile={isMobile}
      isTablet={isTablet}
      sidebarVisible={sidebarVisible}
      onOpenSidebar={() => setSidebarVisible(true)}
      onCloseSidebar={() => setSidebarVisible(false)}
      onAddCompany={addCompany}
      onEditCompany={editCompany}
      onDeleteCompany={deleteCompany}
    />
  );
}
