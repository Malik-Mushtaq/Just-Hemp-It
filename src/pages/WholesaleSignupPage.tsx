import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { UploadCloud } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const uploadDocs = [
  { title: "Sales Tax Certificate", note: "PDF, PNG, JPG" },
  { title: "Federal EIN Document (FEIN)", note: "PDF, PNG, JPG" },
  { title: "Business License", note: "PDF, PNG, JPG" },
  { title: "Void Cheque", note: "PDF, PNG, JPG" },
  { title: "State Issued ID", note: "PDF, PNG, JPG" },
];

const WholesaleSignupPage = () => {
  const { registerWholesaler, loginWholesale } = useAuth();
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    contactFirstName: "",
    contactLastName: "",
    contactEmail: "",
    contactPhone: "",
    businessLegalName: "",
    businessDbaName: "",
    businessAddress1: "",
    businessAddress2: "",
    businessCountry: "USA",
    businessState: "Select State *",
    businessCity: "",
    businessZip: "",
    heardAbout: "How did you hear about this?",
    referredByRep: "Refer by Sales Rep",
    documents: {
      salesTaxCertificate: "Not uploaded",
      federalEin: "Not uploaded",
      businessLicense: "Not uploaded",
      voidCheque: "Not uploaded",
      stateIssuedId: "Not uploaded",
    },
  });

  const updateField = (key: string, value: string) =>
    setFormState((prev) => ({ ...prev, [key]: value }));

  const updateDoc = (key: keyof typeof formState.documents, value: string) =>
    setFormState((prev) => ({ ...prev, documents: { ...prev.documents, [key]: value } }));

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto brand-panel p-6 md:p-10">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">Wholesale Access</p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Create Your Account</h1>
              <p className="text-sm text-muted-foreground mt-2">
                Please fill out all required fields below to register with JUST HEMP IT wholesale.
              </p>
            </div>

            <form
              className="space-y-8"
              onSubmit={(event) => {
                event.preventDefault();
                registerWholesaler(formState);
                loginWholesale(`${formState.contactFirstName} ${formState.contactLastName}`.trim());
                navigate("/dashboard");
              }}
            >
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/70 mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="First Name *" value={formState.contactFirstName} onChange={(event) => updateField("contactFirstName", event.target.value)} className="brand-input" />
                  <Input placeholder="Last Name *" value={formState.contactLastName} onChange={(event) => updateField("contactLastName", event.target.value)} className="brand-input" />
                  <Input type="email" placeholder="Email *" value={formState.contactEmail} onChange={(event) => updateField("contactEmail", event.target.value)} className="brand-input" />
                  <Input type="tel" placeholder="Phone *" value={formState.contactPhone} onChange={(event) => updateField("contactPhone", event.target.value)} className="brand-input" />
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/70 mb-4">Business Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Legal Business Name *" value={formState.businessLegalName} onChange={(event) => updateField("businessLegalName", event.target.value)} className="brand-input" />
                  <Input placeholder="DBA Name" value={formState.businessDbaName} onChange={(event) => updateField("businessDbaName", event.target.value)} className="brand-input" />
                  <Input placeholder="Address 1 *" value={formState.businessAddress1} onChange={(event) => updateField("businessAddress1", event.target.value)} className="brand-input" />
                  <Input placeholder="Address 2" value={formState.businessAddress2} onChange={(event) => updateField("businessAddress2", event.target.value)} className="brand-input" />
                  <select
                    className="brand-input h-10 w-full rounded-md px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2"
                    value={formState.businessCountry}
                    onChange={(event) => updateField("businessCountry", event.target.value)}
                  >
                    <option>USA</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Other</option>
                  </select>
                  <select
                    className="brand-input h-10 w-full rounded-md px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2"
                    value={formState.businessState}
                    onChange={(event) => updateField("businessState", event.target.value)}
                  >
                    <option>Select State *</option>
                    <option>California</option>
                    <option>Florida</option>
                    <option>New York</option>
                    <option>Texas</option>
                  </select>
                  <Input placeholder="City *" value={formState.businessCity} onChange={(event) => updateField("businessCity", event.target.value)} className="brand-input" />
                  <Input placeholder="ZIP Code *" value={formState.businessZip} onChange={(event) => updateField("businessZip", event.target.value)} className="brand-input" />
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/70 mb-4">Additional Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select
                    className="brand-input h-10 w-full rounded-md px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2"
                    value={formState.heardAbout}
                    onChange={(event) => updateField("heardAbout", event.target.value)}
                  >
                    <option>How did you hear about this?</option>
                    <option>Referral</option>
                    <option>Social Media</option>
                    <option>Search Engine</option>
                    <option>Trade Show</option>
                  </select>
                  <select
                    className="brand-input h-10 w-full rounded-md px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2"
                    value={formState.referredByRep}
                    onChange={(event) => updateField("referredByRep", event.target.value)}
                  >
                    <option>Refer by Sales Rep</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/70 mb-4">Upload Required Documents</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {uploadDocs.map((doc) => (
                    <label
                      key={doc.title}
                      className="flex flex-col items-center justify-center gap-2 border border-dashed border-border rounded-2xl bg-white/60 p-4 text-center cursor-pointer hover:border-primary/60 hover:bg-primary/5 transition-colors"
                    >
                      <UploadCloud className="w-6 h-6 text-primary" />
                      <p className="text-xs font-semibold text-foreground">{doc.title}</p>
                      <p className="text-[11px] text-muted-foreground">{doc.note}</p>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(event) => {
                          const fileName = event.target.files?.[0]?.name || "Not uploaded";
                          if (doc.title === "Sales Tax Certificate") updateDoc("salesTaxCertificate", fileName);
                          if (doc.title === "Federal EIN Document (FEIN)") updateDoc("federalEin", fileName);
                          if (doc.title === "Business License") updateDoc("businessLicense", fileName);
                          if (doc.title === "Void Cheque") updateDoc("voidCheque", fileName);
                          if (doc.title === "State Issued ID") updateDoc("stateIssuedId", fileName);
                        }}
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/70 mb-4">Agreements</h2>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <label className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1 h-4 w-4 accent-primary" />
                    <span>I have read, understand and agree to be bound by the above.</span>
                  </label>
                  <label className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1 h-4 w-4 accent-primary" />
                    <span>I agree that I am a business and that I am selling this account for RESALE purposes only.</span>
                  </label>
                  <label className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1 h-4 w-4 accent-primary" />
                    <span>I have read and agree to JUST HEMP IT Terms of Use &amp; Privacy Policy.</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4">
                <button
                  type="submit"
                  className="w-full md:w-60 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_rgba(63,79,35,0.18)] hover:bg-primary/90 transition-colors"
                >
                  Sign Up
                </button>
                <p className="text-xs text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/wholesale-login" className="text-primary font-semibold hover:underline">
                    Login
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WholesaleSignupPage;
