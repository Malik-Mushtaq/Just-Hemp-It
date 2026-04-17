import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AccountSidebar from "@/components/account/AccountSidebar";

const cards = [
  { id: 1, brand: "VISA", last4: "4242", expiry: "02/27", isDefault: true },
  { id: 2, brand: "MC", last4: "8888", expiry: "08/28", isDefault: false },
];

const PaymentMethodsPage = () => {
  const { userName, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row">
            <AccountSidebar activePath="/payment-methods" userName={userName} onLogout={() => { logout(); navigate("/"); }} />

            <main className="flex-1 space-y-6">
              <div className="brand-hero p-8 md:p-10">
                <div className="relative z-10">
                  <p className="brand-chip">Payment</p>
                  <h1 className="mt-5 text-3xl md:text-4xl font-bold">Payment Methods</h1>
                  <p className="mt-3 text-surface-dark-foreground/72">Manage saved cards inside a cleaner, more premium-looking account flow.</p>
                </div>
              </div>

              <div className="brand-panel p-6">
                <div className="grid gap-4">
                  {cards.map((card) => (
                    <div
                      key={card.id}
                      className="rounded-3xl border border-border bg-white/75 px-5 py-4 sm:flex sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-11 w-16 rounded-2xl bg-[linear-gradient(135deg,hsl(var(--surface-dark)),hsl(var(--primary)))] flex items-center justify-center text-[10px] font-bold text-surface-dark-foreground shadow-md">
                          {card.brand}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{card.brand} ending in {card.last4}</p>
                          <p className="text-xs text-muted-foreground mt-1">Expires {card.expiry}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-3 text-xs font-semibold sm:mt-0">
                        {card.isDefault && (
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-wide text-primary">
                            Default
                          </span>
                        )}
                        <button className="text-red-600 hover:underline">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/75 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-foreground transition hover:bg-[hsl(var(--muted)/0.9)]">
                  <Plus className="h-4 w-4" />
                  Add New Card
                </button>
              </div>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PaymentMethodsPage;
