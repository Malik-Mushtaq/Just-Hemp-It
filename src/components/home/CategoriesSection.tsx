import { Droplets, Cookie, Sparkles, Wind, Heart, Package, LucideIcon } from "lucide-react";
import { categories } from "@/data/products";

const iconMap: Record<string, LucideIcon> = { Droplets, Cookie, Sparkles, Wind, Heart, Package };

const CategoriesSection = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Shop by Category</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Explore our full range of premium hemp wellness products, organized to make shopping simple.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon] || Droplets;
          return (
            <div key={cat.name} className="group cursor-pointer text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-semibold text-foreground text-sm">{cat.name}</h3>
              <p className="text-xs text-muted-foreground">{cat.description}</p>
              <p className="text-xs text-gold mt-1">{cat.count} Products</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default CategoriesSection;
