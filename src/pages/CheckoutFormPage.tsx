import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { products } from "@/data/products";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const CheckoutFormPage = () => {
  const { items, totalPrice } = useCart();
  const { isWholesaler } = useAuth();
  const firstItem = items[0];
  const moqViolations = isWholesaler
    ? items
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          const moq = product?.moq ?? 5;
          return { ...item, moq };
        })
        .filter((item) => item.quantity < item.moq)
    : [];

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="brand-hero p-8 md:p-10 mb-6">
            <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="brand-chip">Checkout</p>
                <h1 className="mt-5 text-3xl md:text-4xl font-bold">Complete Your Order</h1>
                <p className="mt-3 text-surface-dark-foreground/72">A more premium checkout layout built around the JUST HEMP IT color system.</p>
              </div>
              <Link to="/checkout" className="text-xs font-semibold uppercase tracking-wide text-surface-dark-foreground hover:underline">
                Back to cart
              </Link>
            </div>
          </div>

          {isWholesaler && moqViolations.length > 0 && (
            <div className="mb-6 brand-panel p-4 text-xs text-muted-foreground">
              Minimum order quantity not met. Please update quantities in your cart before completing checkout.
              <ul className="mt-2 space-y-1">
                {moqViolations.map((item) => (
                  <li key={item.productId}>
                    {item.name}: {item.quantity} / {item.moq} units
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-6">
            <div className="space-y-6">
              <div className="brand-panel p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="First Name" className="brand-input" />
                  <Input placeholder="Last Name" className="brand-input" />
                </div>
                <div className="mt-4 space-y-4">
                  <Input placeholder="Street Address" className="brand-input" />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input placeholder="City" className="brand-input" />
                    <Input placeholder="State" className="brand-input" />
                    <Input placeholder="ZIP Code" className="brand-input" />
                  </div>
                  <Input placeholder="Phone Number" className="brand-input" />
                  <Input placeholder="Email Address" type="email" className="brand-input" />
                </div>
              </div>

              <div className="brand-panel p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Shipping Rules</h2>
                <div className="space-y-3 text-sm">
                  {[
                    { title: "Medium Order Shipping", price: "$50.00", desc: "Reduced shipping for medium orders", note: "Applies from $50.00" },
                    { title: "Free Shipping", price: "Free", desc: "Free shipping for large orders", note: "Applies from $100.00" },
                    { title: "Rule of thumb", price: "$20.00", desc: "Fallback test rule", note: "Applies from $120.00" },
                  ].map((rule) => (
                    <div key={rule.title} className="rounded-2xl border border-border bg-white/75 px-4 py-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-foreground">{rule.title}</p>
                        <p className="text-[11px] text-muted-foreground mt-1">{rule.desc}</p>
                        <p className="text-[11px] text-muted-foreground">{rule.note}</p>
                      </div>
                      <span className="text-xs font-semibold text-foreground">{rule.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="brand-panel p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-foreground">Pay with Card</p>
                    <p className="text-[11px] text-muted-foreground">Visa, Mastercard and more · SSL secured</p>
                  </div>
                  <div className="text-xs font-semibold text-foreground">USD {totalPrice.toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div className="brand-panel p-6 h-fit">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">Order Summary</h2>
              {firstItem && (
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <span>{firstItem.name}</span>
                  <span>{formatCurrency(firstItem.price * firstItem.quantity)}</span>
                </div>
              )}
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
              </div>
              <div className="border-t border-border mt-4 pt-3 flex items-center justify-between text-sm font-semibold text-foreground">
                <span>Total</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground">
                <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
                Secure payment - your data is protected
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CheckoutFormPage;
