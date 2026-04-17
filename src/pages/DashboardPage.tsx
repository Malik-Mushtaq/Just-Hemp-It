import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { BarChart3, CreditCard, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AccountSidebar from "@/components/account/AccountSidebar";

const stats = [
  { label: "Total Orders", value: "12", icon: Package, note: "Across retail and reorder activity" },
  { label: "Total Spent", value: "$1,240.00", icon: CreditCard, note: "Tracked inside your account" },
  { label: "Recent Order", value: "ORD-1023", icon: BarChart3, note: "Awaiting the next update" },
];

const DashboardPage = () => {
  const { userName, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row">
            <AccountSidebar activePath="/dashboard" userName={userName} onLogout={() => { logout(); navigate("/"); }} />

            <main className="flex-1 space-y-6">
              <div className="brand-hero p-8 md:p-10">
                <div className="relative z-10">
                  <p className="brand-chip">Dashboard</p>
                  <h1 className="mt-5 text-3xl md:text-4xl font-bold">Welcome back, {userName}</h1>
                  <p className="mt-3 max-w-2xl text-surface-dark-foreground/72">
                    Your account area now follows the same olive, gold, and earthy visual system as the storefront, giving the whole JUST HEMP IT experience a more premium feel.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map(({ label, value, note, icon: Icon }) => (
                  <div key={label} className="brand-panel p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                        <p className="text-2xl font-semibold text-foreground mt-3">{value}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{note}</p>
                      </div>
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="brand-panel p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
                    <p className="text-sm text-muted-foreground">A cleaner activity overview for the last 30 days.</p>
                  </div>
                  <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-primary">Last 30 days</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-xs uppercase tracking-wide text-muted-foreground border-b border-border">
                        <th className="py-3">Order ID</th>
                        <th className="py-3">Date</th>
                        <th className="py-3">Items</th>
                        <th className="py-3">Total</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border text-foreground">
                        <td className="py-4 font-semibold">ORD-1023</td>
                        <td className="py-4 text-sm text-muted-foreground">Mar 31, 2026</td>
                        <td className="py-4">2</td>
                        <td className="py-4">$51.00</td>
                        <td className="py-4">
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                            Pending
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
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

export default DashboardPage;
