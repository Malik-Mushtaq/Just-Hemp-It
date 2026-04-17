import { createContext, useContext, useState, ReactNode } from "react";

interface WholesalerProfile {
  contactFirstName: string;
  contactLastName: string;
  contactEmail: string;
  contactPhone: string;
  businessLegalName: string;
  businessDbaName: string;
  businessAddress1: string;
  businessAddress2: string;
  businessCountry: string;
  businessState: string;
  businessCity: string;
  businessZip: string;
  heardAbout: string;
  referredByRep: string;
  documents: {
    salesTaxCertificate: string;
    federalEin: string;
    businessLicense: string;
    voidCheque: string;
    stateIssuedId: string;
  };
}

interface AuthContextType {
  isWholesaler: boolean;
  isLoggedIn: boolean;
  userName: string;
  userRole: "retailer" | "wholesale" | null;
  wholesalerProfile: WholesalerProfile | null;
  loginRetailer: (name?: string) => void;
  loginWholesale: (name?: string) => void;
  registerWholesaler: (profile: WholesalerProfile) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userRole, setUserRole] = useState<"retailer" | "wholesale" | null>(null);
  const [userName, setUserName] = useState("Guest");
  const [wholesalerProfile, setWholesalerProfile] = useState<WholesalerProfile | null>(null);

  const defaultWholesaleProfile: WholesalerProfile = {
    contactFirstName: "Malik",
    contactLastName: "Mushtaq Ali",
    contactEmail: "malik20mushtaqali+1@gmail.com",
    contactPhone: "+1 555-123-4567",
    businessLegalName: "JUST HEMP IT Wholesale",
    businessDbaName: "JUST HEMP IT",
    businessAddress1: "123 Hemp Lane",
    businessAddress2: "Suite 200",
    businessCountry: "USA",
    businessState: "California",
    businessCity: "Los Angeles",
    businessZip: "90001",
    heardAbout: "Referral",
    referredByRep: "Yes",
    documents: {
      salesTaxCertificate: "sales-tax.pdf",
      federalEin: "ein-document.pdf",
      businessLicense: "business-license.pdf",
      voidCheque: "void-cheque.pdf",
      stateIssuedId: "state-id.pdf",
    },
  };

  const loginRetailer = (name?: string) => {
    setUserRole("retailer");
    setUserName(name?.trim() || "Retail Partner");
  };

  const loginWholesale = (name?: string) => {
    setUserRole("wholesale");
    setUserName(name?.trim() || "Wholesale Partner");
    setWholesalerProfile((prev) => prev ?? defaultWholesaleProfile);
  };

  const registerWholesaler = (profile: WholesalerProfile) => {
    setWholesalerProfile(profile);
  };

  const logout = () => {
    setUserRole(null);
    setUserName("Guest");
    setWholesalerProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isWholesaler: userRole === "wholesale",
        isLoggedIn: userRole !== null,
        userRole,
        wholesalerProfile,
        userName,
        loginRetailer,
        loginWholesale,
        registerWholesaler,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
