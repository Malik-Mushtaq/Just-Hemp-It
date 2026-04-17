import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

const RetailerSignupPage = () => (
  <div className="brand-page">
    <Navbar />

    <section className="brand-section py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 lg:grid-cols-[1fr_560px] items-stretch">
          <div className="brand-hero p-8 md:p-10 lg:p-12">
            <div className="relative z-10 max-w-xl">
              <p className="brand-chip">Retail Signup</p>
              <h1 className="mt-6 text-4xl md:text-5xl font-bold leading-tight">Open a retail account with the JUST HEMP IT brand system behind you.</h1>
              <p className="mt-4 text-base md:text-lg text-surface-dark-foreground/75">
                Register once and we’ll help you get set up with product access, partner support, and the refreshed storefront experience.
              </p>
            </div>
          </div>

          <div className="brand-panel p-6 md:p-10">
            <div className="text-center mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">Retailer Access</p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2">Create a Retailer Account</h1>
              <p className="text-sm text-muted-foreground mt-2">
                Quick signup for retail partners. We will follow up with account details.
              </p>
            </div>

            <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Full Name</label>
                <Input type="text" placeholder="Jordan Lee" className="brand-input" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                <Input type="email" placeholder="jordan@retailshop.com" className="brand-input" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Phone Number</label>
                <Input type="tel" placeholder="+1 (555) 000-1122" className="brand-input" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">Password</label>
                <Input type="password" placeholder="Create a password" className="brand-input" />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_rgba(63,79,35,0.18)] hover:bg-primary/90 transition-colors"
              >
                Create Retailer Account
              </button>
              <p className="text-xs text-muted-foreground text-center">
                Already have an account?{" "}
                <Link to="/retailer-login" className="text-primary font-semibold hover:underline">
                  Login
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

export default RetailerSignupPage;
