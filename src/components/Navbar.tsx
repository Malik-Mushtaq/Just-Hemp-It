import { FormEvent, useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { CircleUserRound, LogOut, Menu, Search, ShoppingCart } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { categories } from "@/data/products";
import logo from "@/assets/just-hemp-it-logo.png";
import CartDrawer from "@/components/CartDrawer";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Blogs", to: "/blog" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const categoryOptions = ["All Products", ...categories.map((category) => category.name)];

const Navbar = () => {
  const { isLoggedIn, isWholesaler, userName, logout } = useAuth();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") ?? "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") ?? "All Products");

  useEffect(() => {
    setSearchTerm(searchParams.get("q") ?? "");
    setSelectedCategory(searchParams.get("category") ?? "All Products");
  }, [searchParams]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const submitSearch = (event?: FormEvent) => {
    event?.preventDefault();

    const params = new URLSearchParams();
    const normalizedSearch = searchTerm.trim();
    const normalizedCategory = selectedCategory.trim();

    if (normalizedSearch) {
      params.set("q", normalizedSearch);
    }

    if (normalizedCategory && normalizedCategory !== "All Products") {
      params.set("category", normalizedCategory);
    }

    navigate({
      pathname: "/products",
      search: params.toString(),
    });

    setMobileOpen(false);
  };

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    [
      "relative pb-2 text-[12px] font-semibold uppercase tracking-[0.22em] transition-colors after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:rounded-full after:transition-transform after:duration-200 after:content-['']",
      isActive
        ? "text-primary after:scale-x-100 after:bg-primary"
        : "text-foreground/70 hover:text-primary after:scale-x-0 after:bg-primary/80 hover:after:scale-x-100",
    ].join(" ");

  return (
    <nav className="sticky top-0 z-50 border-b border-primary/15 bg-[hsl(var(--card)/0.96)] backdrop-blur-xl shadow-[0_10px_35px_rgba(74,58,24,0.06)]">
      <div className="container mx-auto px-4">
        <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8 lg:min-h-[112px]">
          <form
            onSubmit={submitSearch}
            className="justify-self-start flex items-center rounded-full border border-[hsl(var(--border)/0.9)] bg-white/90 px-2 py-2 shadow-[0_10px_24px_rgba(74,58,24,0.08)]"
          >
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="rounded-full border-0 bg-transparent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground outline-none"
              aria-label="Product category"
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <div className="mx-2 h-6 w-px bg-border/80" />

            <Search className="ml-1 h-4 w-4 text-muted-foreground" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              type="search"
              placeholder="Search products"
              className="w-[220px] bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />

            <button
              type="submit"
              className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Search
            </button>
          </form>

          <Link to="/" className="justify-self-center">
            <img src={logo} alt="JUST HEMP IT" className="h-24 w-auto object-contain drop-shadow-[0_12px_18px_rgba(62,76,31,0.28)]" />
          </Link>

          <div className="justify-self-end flex items-center gap-5">
            {!isLoggedIn && (
              <>
                <Link
                  to="/retailer-login"
                  className="rounded-full bg-surface-dark px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-surface-dark-foreground transition-colors hover:bg-surface-dark/90"
                >
                  Retailer Signin
                </Link>
                <Link
                  to="/wholesale-login"
                  className="rounded-full border border-primary/60 bg-primary/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary/15"
                >
                  Wholesale Signin
                </Link>
              </>
            )}

            {isLoggedIn && (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <CircleUserRound className="h-4 w-4" />
                  <span>{userName}</span>
                </Link>
                <button onClick={handleLogout} className="text-foreground/70 transition-colors hover:text-primary" aria-label="Logout">
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            )}

            <CartDrawer>
              <button className="relative text-foreground/75 transition-colors hover:text-primary" aria-label="Open cart">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground">
                    {totalItems}
                  </span>
                )}
              </button>
            </CartDrawer>
          </div>
        </div>

        <div className="hidden border-t border-primary/10 lg:block">
          <div className="flex items-center justify-center gap-10 py-4">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClassName}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="lg:hidden">
          <div className="flex min-h-[86px] items-center justify-between gap-3 py-3">
            <button onClick={() => setMobileOpen(true)} className="text-foreground" aria-label="Toggle navigation menu">
              <Menu className="h-6 w-6" />
            </button>

            <Link to="/" className="flex-1 flex justify-center">
              <img src={logo} alt="JUST HEMP IT" className="h-16 w-auto object-contain" />
            </Link>

            <div className="flex items-center gap-3">
              {!isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <Link
                    to="/retailer-login"
                    className="rounded-full bg-surface-dark px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-surface-dark-foreground"
                  >
                    Retailer
                  </Link>
                  <Link
                    to="/wholesale-login"
                    className="rounded-full border border-primary/60 bg-primary/8 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary"
                  >
                    Wholesale
                  </Link>
                </div>
              ) : (
                <Link to="/dashboard" className="text-foreground/75" aria-label="Account">
                  <CircleUserRound className="h-5 w-5" />
                </Link>
              )}

              <CartDrawer>
                <button className="relative text-foreground/75" aria-label="Open cart">
                  <ShoppingCart className="h-5 w-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground">
                      {totalItems}
                    </span>
                  )}
                </button>
              </CartDrawer>
            </div>
          </div>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetContent
              side="left"
              className="flex h-[100dvh] w-[88vw] max-w-[360px] flex-col overflow-hidden border-r border-primary/15 bg-[hsl(var(--card)/0.98)] p-0 shadow-[0_24px_60px_rgba(37,28,12,0.22)]"
            >
              <SheetHeader className="shrink-0 border-b border-primary/10 px-5 py-5 text-left">
                <SheetTitle className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Menu</SheetTitle>
                <SheetDescription className="mt-1 text-sm text-muted-foreground">
                  Browse pages and search products
                </SheetDescription>
              </SheetHeader>

              <div className="min-h-0 flex-1 overflow-y-auto">
                <div className="px-5 py-5">
                  <form onSubmit={submitSearch} className="space-y-3">
                    <select
                      value={selectedCategory}
                      onChange={(event) => setSelectedCategory(event.target.value)}
                      className="brand-input w-full rounded-2xl px-4 py-3 text-sm text-foreground outline-none"
                      aria-label="Mobile product category"
                    >
                      {categoryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    <div className="brand-input flex items-center rounded-2xl px-4 py-3">
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <input
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        type="search"
                        placeholder="Search products"
                        className="w-full bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                    >
                      Search
                    </button>
                  </form>

                  <div className="mt-6 space-y-1 border-t border-primary/10 pt-5">
                    {navLinks.map((link) => (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          [
                            "block rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition-colors",
                            isActive ? "bg-primary/10 text-primary" : "text-foreground/75 hover:bg-muted/60 hover:text-primary",
                          ].join(" ")
                        }
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </div>
                  
                  <div className="mt-6 border-t border-primary/10 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                    {!isLoggedIn ? (
                      <div className="space-y-3">
                        <p className="px-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          Sign In As
                        </p>
                        <Link
                          to="/retailer-login"
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-2xl bg-surface-dark px-4 py-3 text-center text-sm font-semibold text-surface-dark-foreground"
                        >
                          Retailer Signin
                        </Link>
                        <Link
                          to="/wholesale-login"
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-2xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_rgba(90,120,50,0.18)]"
                        >
                          Wholesale Signin
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <Link
                          to="/dashboard"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-2xl border border-primary/20 px-4 py-3 text-sm font-medium text-foreground/80"
                        >
                          <CircleUserRound className="h-4 w-4" />
                          <span>{userName}</span>
                        </Link>
                        <button
                          onClick={() => {
                            handleLogout();
                            setMobileOpen(false);
                          }}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-muted px-4 py-3 text-sm font-semibold text-foreground/80"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {isLoggedIn && isWholesaler && (
        <div className="bg-gold py-1 text-center text-xs font-semibold tracking-wide text-gold-foreground">
          Wholesale pricing active - you're seeing discounted prices
        </div>
      )}
    </nav>
  );
};

export default Navbar;
