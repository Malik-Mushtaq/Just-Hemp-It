import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import AccountSidebar from "@/components/account/AccountSidebar";

const ChangePasswordPage = () => {
  const { userName, logout } = useAuth();
  const navigate = useNavigate();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row">
            <AccountSidebar activePath="/change-password" userName={userName} onLogout={() => { logout(); navigate("/"); }} />

            <main className="flex-1 space-y-6">
              <div className="brand-hero p-8 md:p-10">
                <div className="relative z-10">
                  <p className="brand-chip">Security</p>
                  <h1 className="mt-5 text-3xl md:text-4xl font-bold">Change Password</h1>
                  <p className="mt-3 text-surface-dark-foreground/72">A calmer, clearer security screen that matches the updated JUST HEMP IT visual system.</p>
                </div>
              </div>

              <div className="brand-panel p-6 md:p-8 max-w-2xl">
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Current Password</label>
                    <div className="mt-2 relative">
                      <Input type={showCurrent ? "text" : "password"} placeholder="Enter your current password" className="brand-input pr-11" />
                      <button type="button" onClick={() => setShowCurrent((prev) => !prev)} className="absolute right-3 top-2.5 text-muted-foreground">
                        {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">New Password</label>
                    <div className="mt-2 relative">
                      <Input type={showNew ? "text" : "password"} placeholder="Enter your new password" className="brand-input pr-11" />
                      <button type="button" onClick={() => setShowNew((prev) => !prev)} className="absolute right-3 top-2.5 text-muted-foreground">
                        {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Confirm New Password</label>
                    <div className="mt-2 relative">
                      <Input type={showConfirm ? "text" : "password"} placeholder="Confirm your new password" className="brand-input pr-11" />
                      <button type="button" onClick={() => setShowConfirm((prev) => !prev)} className="absolute right-3 top-2.5 text-muted-foreground">
                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <button className="mt-2 w-full rounded-2xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_rgba(63,79,35,0.18)] transition hover:bg-primary/90">
                    Update Password
                  </button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ChangePasswordPage;
