import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const FREE_SHIPPING_THRESHOLD = 50;

const CartDrawer = ({ children }: { children: ReactNode }) => {
  const { items, totalPrice, addToCart, removeFromCart, decreaseQuantity } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l border-[#e6ded3] bg-[#fbf8f3] p-0 text-foreground sm:max-w-md"
      >
        <div className="flex items-center justify-between border-b border-[#e6ded3] px-6 py-5 pr-14">
          <SheetTitle className="text-base font-semibold text-foreground">Your Cart</SheetTitle>
        </div>

        <ScrollArea className="flex-1 px-6 py-5">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#e6ded3] bg-white/70 p-6 text-center">
              <p className="text-sm font-semibold text-foreground">Your cart is empty</p>
              <p className="mt-2 text-xs text-muted-foreground">Add some products to get started.</p>
              <Link
                to="/products"
                className="mt-4 inline-flex items-center justify-center rounded-full border border-[#d9cfbf] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-foreground transition hover:bg-[#f2ede4]"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="rounded-2xl border border-[#e6ded3] bg-white/90 p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                  <div className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 rounded-xl border border-[#e6ded3] object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="mt-1 text-xs text-muted-foreground">Price per item</p>
                      <p className="mt-1 text-sm font-semibold text-foreground">{formatCurrency(item.price)}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-full border border-[#e6ded3] bg-[#fbf8f3] px-2 py-1">
                          <button
                            onClick={() => decreaseQuantity(item.productId)}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#d9cfbf] bg-white text-foreground transition hover:bg-[#f2ede4]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[1.5rem] text-center text-xs font-semibold text-foreground">{item.quantity}</span>
                          <button
                            onClick={() => addToCart({ productId: item.productId, name: item.name, price: item.price, image: item.image })}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#d9cfbf] bg-white text-foreground transition hover:bg-[#f2ede4]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted-foreground transition hover:bg-[#f2ede4] hover:text-foreground"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        <div className="border-t border-[#e6ded3] px-6 py-5">
          <div className="flex items-center justify-between text-sm font-semibold text-foreground">
            <span>Subtotal</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {remaining > 0 ? `Add ${formatCurrency(remaining)} more for free shipping!` : "You're eligible for free shipping!"}
          </p>
          <div className="mt-4 space-y-3">
            <SheetClose asChild>
              <Link
                to="/checkout"
                className="flex w-full items-center justify-center rounded-full bg-[#40512b] py-2.5 text-sm font-semibold text-white transition hover:bg-[#364525]"
              >
                Checkout
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link
                to="/products"
                className="flex w-full items-center justify-center rounded-full border border-[#d9cfbf] bg-white py-2.5 text-sm font-semibold text-foreground transition hover:bg-[#f2ede4]"
              >
                View All Products
              </Link>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
