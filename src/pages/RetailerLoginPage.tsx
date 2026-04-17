import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

const RetailerLoginPage = () => {
  const { loginRetailer } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 lg:grid-cols-[1fr_460px] items-stretch">
            <div className="brand-hero p-8 md:p-10 lg:p-12">
              <div className="relative z-10 max-w-xl">
                <p className="brand-chip">Retail Partner Portal</p>
                <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">Welcome back to the JUST HEMP IT retail desk.</h1>
                <p className="mt-4 text-base md:text-lg text-surface-dark-foreground/75">
                  Sign in to review orders, keep your product mix fresh, and stay aligned with the latest brand releases.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <p className="text-sm font-semibold">Retail-first support</p>
                    <p className="mt-2 text-sm text-surface-dark-foreground/70">Order tracking, account updates, and quick access to your essentials.</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <p className="text-sm font-semibold">Logo-led visual system</p>
                    <p className="mt-2 text-sm text-surface-dark-foreground/70">Olive, gold, and earthy neutrals carried across every customer touchpoint.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="brand-panel p-6 md:p-10">
              <div className="text-center mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">Retailer Login</p>
                <h1 className="text-3xl font-bold text-foreground mt-2">Sign In</h1>
                <p className="text-sm text-muted-foreground mt-2">
                  Access your retail account and manage your JUST HEMP IT activity.
                </p>
              </div>

              <form
                className="space-y-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (
                    email.trim().toLowerCase() === "malik20mushtaqali@gmail.com" &&
                    password === "malik123"
                  ) {
                    setError("");
                    loginRetailer("Malik Mushtaq Ali");
                    navigate("/");
                  } else {
                    setError("Invalid retailer email or password.");
                  }
                }}
              >
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                  <Input
                    type="email"
                    placeholder="you@retailshop.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="brand-input"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Password</label>
                  <Input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="brand-input"
                  />
                </div>
                {error && <p className="text-xs text-red-500">{error}</p>}

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_rgba(63,79,35,0.18)] hover:bg-primary/90 transition-colors"
                >
                  Login
                </button>
                <p className="text-xs text-muted-foreground text-center">
                  Need an account?{" "}
                  <Link to="/retailer-signup" className="text-primary font-semibold hover:underline">
                    Retailer Signup
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RetailerLoginPage;
