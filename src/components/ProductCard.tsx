import { ShoppingCart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/data/products";

const ProductCard = ({ product }: { product: Product }) => {
  const { isWholesaler } = useAuth();
  const { addToCart } = useCart();
  const price = isWholesaler ? product.wholesalePrice : product.retailPrice;
  const moq = product.moq ?? 5;
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={handleNavigate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleNavigate();
        }
      }}
      className="group cursor-pointer rounded-[28px] overflow-hidden border border-[hsl(var(--border)/0.8)] bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(249,246,239,0.95))] shadow-[0_16px_38px_rgba(74,58,24,0.08)] hover:shadow-[0_24px_52px_rgba(63,79,35,0.14)] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      aria-label={`View details for ${product.name}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_top,hsl(var(--gold)/0.14),transparent_42%),white] block">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain p-5 group-hover:scale-[1.04] transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}
        {isWholesaler && (
          <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
            Wholesale
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-[11px] text-muted-foreground uppercase tracking-[0.22em] mb-2">{product.category}</p>
        <div className="font-semibold text-foreground text-base leading-tight mb-3 line-clamp-2 block group-hover:text-primary transition-colors">
          {product.name}
        </div>

        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-muted-foreground/30"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
        </div>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 text-sm">
            <span className="text-foreground/60">From </span>
            <span className="text-xl font-semibold text-foreground">${price.toFixed(2)}</span>
            {isWholesaler && (
              <span className="text-xs text-muted-foreground line-through ml-2">${product.retailPrice.toFixed(2)}</span>
            )}
            {isWholesaler && (
              <div className="mt-1 text-[11px] text-muted-foreground">MOQ: {moq} units</div>
            )}
          </div>
          <button
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              addToCart({ productId: product.id, name: product.name, price, image: product.image });
            }}
            className="flex w-full items-center justify-center gap-1 rounded-full border border-border bg-white/80 px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-[hsl(var(--muted)/0.9)] transition-colors sm:w-auto sm:justify-start"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
