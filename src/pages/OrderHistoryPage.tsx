import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AccountSidebar from "@/components/account/AccountSidebar";

const OrderHistoryPage = () => {
  const { userName, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row">
            <AccountSidebar activePath="/order-history" userName={userName} onLogout={() => { logout(); navigate("/"); }} />

            <main className="flex-1 space-y-6">
              <div className="brand-hero p-8 md:p-10">
                <div className="relative z-10">
                  <p className="brand-chip">Orders</p>
                  <h1 className="mt-5 text-3xl md:text-4xl font-bold">Order History</h1>
                  <p className="mt-3 text-surface-dark-foreground/72">Track what you ordered, when it shipped, and how your account activity is evolving over time.</p>
                </div>
              </div>

              <div className="brand-panel p-6 md:p-8">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="brand-soft-panel p-5">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Latest Order</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">ORD-1023</p>
                  </div>
                  <div className="brand-soft-panel p-5">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Average Basket</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">$103.33</p>
                  </div>
                  <div className="brand-soft-panel p-5">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Most Recent Status</p>
                    <p className="mt-2 text-2xl font-semibold text-primary">Pending</p>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl border border-dashed border-border bg-white/60 p-8 text-center">
                  <p className="text-lg font-semibold text-foreground">Order history module ready for live data</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    The layout is now prepared for a richer table or timeline once real orders are connected.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Page 1 of 1</span>
                <div className="flex items-center gap-2">
                  <button className="inline-flex items-center gap-1 rounded-full border border-border bg-white/70 px-3 py-2 text-xs font-semibold text-muted-foreground">
                    <ChevronLeft className="h-3 w-3" />
                    Previous
                  </button>
                  <button className="inline-flex items-center gap-1 rounded-full border border-border bg-white/70 px-3 py-2 text-xs font-semibold text-muted-foreground">
                    Next
                    <ChevronRight className="h-3 w-3" />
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

export default OrderHistoryPage;
