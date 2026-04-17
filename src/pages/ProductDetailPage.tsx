import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";

const ProductDetailPage = () => {
  const { id } = useParams();
  const { isWholesaler } = useAuth();
  const { addToCart } = useCart();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f7f4ef]">
        <Navbar />
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-foreground mb-3">Product not found</h1>
            <p className="text-muted-foreground mb-6">The product you are looking for no longer exists.</p>
            <Link to="/products" className="inline-flex items-center rounded-full border border-[#e6ded3] bg-white px-5 py-2 text-sm font-semibold text-foreground/80 hover:bg-[#f2ede6] transition-colors">
              Back to Products
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const price = isWholesaler ? product.wholesalePrice : product.retailPrice;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#f7f4ef]">
      <Navbar />

      <section className="bg-surface-dark py-10">
        <div className="container mx-auto px-4">
          <div className="text-sm text-surface-dark-foreground/70 mb-3">
            <Link to="/products" className="hover:text-surface-dark-foreground">Products</Link> / {product.name}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-surface-dark-foreground">{product.name}</h1>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10">
            <div className="bg-white/80 border border-[#e6ded3] rounded-2xl p-6">
              <div className="relative aspect-[4/3] rounded-xl bg-white overflow-hidden border border-[#efe7db]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-8"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                {isWholesaler && (
                  <span className="absolute top-4 right-4 bg-gold text-gold-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">
                    Wholesale
                  </span>
                )}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-xs text-foreground/70">
                <div className="rounded-lg border border-[#efe7db] bg-[#fbf8f3] p-3">
                  <p className="font-semibold text-foreground mb-1">Lab Tested</p>
                  <p>Third-party verified</p>
                </div>
                <div className="rounded-lg border border-[#efe7db] bg-[#fbf8f3] p-3">
                  <p className="font-semibold text-foreground mb-1">Hemp Source</p>
                  <p>Organically grown</p>
                </div>
                <div className="rounded-lg border border-[#efe7db] bg-[#fbf8f3] p-3">
                  <p className="font-semibold text-foreground mb-1">Free Shipping</p>
                  <p>Orders $75+</p>
                </div>
              </div>
            </div>

            <div className="bg-white/80 border border-[#e6ded3] rounded-2xl p-6 h-fit">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{product.category}</div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-muted-foreground/30"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="text-2xl font-semibold text-foreground">${price.toFixed(2)}</div>
                {isWholesaler && (
                  <div className="text-sm text-muted-foreground line-through">${product.retailPrice.toFixed(2)}</div>
                )}
              </div>

              <p className="text-sm text-foreground/70 leading-relaxed mb-6">{product.description}</p>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-2 rounded-full border border-[#e6ded3] bg-white px-3 py-2 text-sm text-foreground/80">
                  <button className="p-1 hover:text-foreground">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center font-semibold">1</span>
                  <button className="p-1 hover:text-foreground">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() => addToCart({ productId: product.id, name: product.name, price, image: product.image })}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>

              <div className="border-t border-[#efe7db] pt-4 text-xs text-foreground/70 space-y-2">
                <div className="flex justify-between">
                  <span>Ingredients</span>
                  <span className="text-foreground/60">Hemp extract + natural terpenes</span>
                </div>
                <div className="flex justify-between">
                  <span>Suggested Use</span>
                  <span className="text-foreground/60">Start low, go slow</span>
                </div>
                <div className="flex justify-between">
                  <span>Returns</span>
                  <span className="text-foreground/60">30-day guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-foreground">Related Products</h2>
                <Link to="/products" className="text-sm text-foreground/60 hover:text-foreground">View all</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link key={p.id} to={`/products/${p.id}`} className="group bg-[#fbf8f3] rounded-2xl overflow-hidden border border-[#e6ded3] hover:shadow-md transition-all duration-300">
                    <div className="aspect-[4/3] bg-white">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain p-4" />
                    </div>
                    <div className="p-4">
                      <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">{p.category}</p>
                      <p className="text-sm font-semibold text-foreground group-hover:text-foreground/70">{p.name}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
