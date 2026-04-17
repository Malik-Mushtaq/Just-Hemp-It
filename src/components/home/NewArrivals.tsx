import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const NewArrivals = () => {
  const newProducts = products.filter((p) => p.isNewArrival);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">New Arrivals</h2>
          <p className="text-muted-foreground">Fresh additions to the JUST HEMP IT hemp wellness collection.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
