import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import AccountSidebar from "@/components/account/AccountSidebar";

const inputClass = "brand-input";

const ProfilePage = () => {
  const { userName, logout, userRole, wholesalerProfile } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row">
            <AccountSidebar activePath="/profile" userName={userName} onLogout={() => { logout(); navigate("/"); }} />

            <main className="flex-1 space-y-6">
              <div className="brand-hero p-8 md:p-10">
                <div className="relative z-10">
                  <p className="brand-chip">My Profile</p>
                  <h1 className="mt-5 text-3xl md:text-4xl font-bold">Personal Information</h1>
                  <p className="mt-3 text-surface-dark-foreground/72">
                    Updated with a cleaner hierarchy, softer cards, and consistent logo-matched colors across your full account profile.
                  </p>
                </div>
              </div>

              {userRole === "wholesale" && wholesalerProfile ? (
                <>
                  <div className="brand-panel p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Contact Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="First Name" defaultValue={wholesalerProfile.contactFirstName} className={inputClass} />
                      <Input placeholder="Last Name" defaultValue={wholesalerProfile.contactLastName} className={inputClass} />
                      <Input placeholder="Email" defaultValue={wholesalerProfile.contactEmail} className={inputClass} />
                      <Input placeholder="Phone" defaultValue={wholesalerProfile.contactPhone} className={inputClass} />
                    </div>
                  </div>

                  <div className="brand-panel p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Business Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="Legal Business Name" defaultValue={wholesalerProfile.businessLegalName} className={inputClass} />
                      <Input placeholder="DBA Name" defaultValue={wholesalerProfile.businessDbaName} className={inputClass} />
                      <Input placeholder="Address 1" defaultValue={wholesalerProfile.businessAddress1} className={inputClass} />
                      <Input placeholder="Address 2" defaultValue={wholesalerProfile.businessAddress2} className={inputClass} />
                      <Input placeholder="Country" defaultValue={wholesalerProfile.businessCountry} className={inputClass} />
                      <Input placeholder="State" defaultValue={wholesalerProfile.businessState} className={inputClass} />
                      <Input placeholder="City" defaultValue={wholesalerProfile.businessCity} className={inputClass} />
                      <Input placeholder="ZIP Code" defaultValue={wholesalerProfile.businessZip} className={inputClass} />
                    </div>
                  </div>

                  <div className="brand-panel p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Additional Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="Heard About" defaultValue={wholesalerProfile.heardAbout} className={inputClass} />
                      <Input placeholder="Referred By Sales Rep" defaultValue={wholesalerProfile.referredByRep} className={inputClass} />
                    </div>
                  </div>

                  <div className="brand-panel p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Uploaded Documents</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="rounded-2xl border border-border bg-white/75 px-4 py-3"><span className="block text-xs uppercase tracking-wide mb-1">Sales Tax Certificate</span><span className="font-semibold text-foreground">{wholesalerProfile.documents.salesTaxCertificate}</span></div>
                      <div className="rounded-2xl border border-border bg-white/75 px-4 py-3"><span className="block text-xs uppercase tracking-wide mb-1">Federal EIN Document</span><span className="font-semibold text-foreground">{wholesalerProfile.documents.federalEin}</span></div>
                      <div className="rounded-2xl border border-border bg-white/75 px-4 py-3"><span className="block text-xs uppercase tracking-wide mb-1">Business License</span><span className="font-semibold text-foreground">{wholesalerProfile.documents.businessLicense}</span></div>
                      <div className="rounded-2xl border border-border bg-white/75 px-4 py-3"><span className="block text-xs uppercase tracking-wide mb-1">Void Cheque</span><span className="font-semibold text-foreground">{wholesalerProfile.documents.voidCheque}</span></div>
                      <div className="rounded-2xl border border-border bg-white/75 px-4 py-3"><span className="block text-xs uppercase tracking-wide mb-1">State Issued ID</span><span className="font-semibold text-foreground">{wholesalerProfile.documents.stateIssuedId}</span></div>
                    </div>
                    <button className="mt-5 rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_rgba(63,79,35,0.18)] transition hover:bg-primary/90">
                      Save Changes
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="brand-panel p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Personal Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="First Name" defaultValue="Malik" className={inputClass} />
                      <Input placeholder="Last Name" defaultValue="Mushtaq Ali" className={inputClass} />
                      <Input placeholder="Email" defaultValue="malik20mushtaqali@gmail.com" className={inputClass} />
                      <Input placeholder="Phone" defaultValue="+1 555-123-4567" className={inputClass} />
                      <Input placeholder="Date of Birth" defaultValue="" className={inputClass} />
                      <select className="brand-input h-10 w-full rounded-md px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2">
                        <option>Select gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Prefer not to say</option>
                      </select>
                    </div>
                  </div>

                  <div className="brand-panel p-6">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Address</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="Street Address" defaultValue="123 Hemp Lane" className={inputClass} />
                      <Input placeholder="Street Number" defaultValue="2" className={inputClass} />
                      <Input placeholder="Postcode" defaultValue="97201" className={inputClass} />
                      <Input placeholder="City" defaultValue="Portland" className={inputClass} />
                      <Input placeholder="Country" defaultValue="United States" className={inputClass} />
                    </div>
                    <button className="mt-5 rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_rgba(63,79,35,0.18)] transition hover:bg-primary/90">
                      Save Changes
                    </button>
                  </div>
                </>
              )}
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProfilePage;
