import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const BestSellers = () => {
  const bestSellers = products.filter((p) => p.isBestSeller);

  return (
    <section className="py-16 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="brand-panel p-8 md:p-10">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary/70">Favorites</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-3">Best Sellers</h2>
            <p className="text-muted-foreground">Our most popular hemp essentials, chosen for consistency, feel, and everyday usability.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
