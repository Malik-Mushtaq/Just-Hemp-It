import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { products } from "@/data/products";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const CheckoutPage = () => {
  const { items, totalPrice, addToCart, removeFromCart, decreaseQuantity } = useCart();
  const { isWholesaler } = useAuth();
  const moqViolations = isWholesaler
    ? items
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          const moq = product?.moq ?? 5;
          return { ...item, moq };
        })
        .filter((item) => item.quantity < item.moq)
    : [];
  const canCheckout = items.length > 0 && moqViolations.length === 0;

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="brand-hero p-8 md:p-10 mb-6">
            <div className="relative z-10">
              <p className="brand-chip">Shopping Cart</p>
              <h1 className="mt-5 text-3xl md:text-4xl font-bold">Review Your Basket</h1>
              <p className="mt-3 text-surface-dark-foreground/72">Softer cards, better spacing, and a more cohesive cart experience that matches the JUST HEMP IT brand palette.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6">
            <div className="space-y-4">
              {items.length === 0 ? (
                <div className="brand-panel p-8 text-center">
                  <p className="text-sm font-semibold text-foreground">Your cart is empty</p>
                  <p className="mt-2 text-xs text-muted-foreground">Add some products to get started.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.productId} className="brand-panel p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-4">
                        <img src={item.image} alt={item.name} className="h-16 w-16 rounded-2xl border border-border object-cover bg-white/80" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">{item.name}</p>
                          <p className="text-xs text-muted-foreground">JUST HEMP IT</p>
                          <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-foreground">{formatCurrency(item.price)}</div>
                        </div>
                      </div>
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-4 sm:justify-end">
                        <div className="flex items-center gap-2 rounded-full border border-border bg-white/70 px-2 py-1">
                          <button onClick={() => decreaseQuantity(item.productId)} className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-foreground transition hover:bg-[hsl(var(--muted)/0.9)]" aria-label="Decrease quantity">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[1.8rem] text-center text-xs font-semibold text-foreground">{item.quantity}</span>
                          <button onClick={() => addToCart({ productId: item.productId, name: item.name, price: item.price, image: item.image })} className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-foreground transition hover:bg-[hsl(var(--muted)/0.9)]" aria-label="Increase quantity">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-foreground">{formatCurrency(item.price * item.quantity)}</span>
                          <button onClick={() => removeFromCart(item.productId)} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-muted-foreground transition hover:bg-[hsl(var(--muted)/0.9)] hover:text-foreground" aria-label="Remove item">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="brand-panel p-6 h-fit">
              <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>
              <div className="space-y-3">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Coupon Code</label>
                <div className="flex gap-3">
                  <Input placeholder="Enter coupon" className="brand-input h-10" />
                  <button className="rounded-xl border border-border bg-white/80 px-4 text-xs font-semibold uppercase tracking-wide text-foreground transition hover:bg-[hsl(var(--muted)/0.9)]">
                    Apply
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t border-border pt-3 flex items-center justify-between font-semibold text-foreground">
                  <span>Total</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
              </div>

              {isWholesaler && moqViolations.length > 0 && (
                <div className="mt-4 rounded-2xl border border-border bg-white/75 p-4 text-xs text-muted-foreground">
                  Minimum order quantity not met:
                  <ul className="mt-2 space-y-1">
                    {moqViolations.map((item) => (
                      <li key={item.productId}>
                        {item.name}: {item.quantity} / {item.moq} units
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <Link
                to="/checkout-form"
                className={`mt-6 flex w-full items-center justify-center rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-[0_18px_34px_rgba(63,79,35,0.18)] transition hover:bg-primary/90 ${
                  canCheckout ? "" : "pointer-events-none opacity-60"
                }`}
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
