import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [
  {
    image: hero1,
    headline: "Pure Hemp. Honest Wellness.",
    sub: "Lab-tested hemp essentials inspired by the JUST HEMP IT palette and crafted for everyday routines.",
  },
  {
    image: hero2,
    headline: "From Seed to Shelf",
    sub: "From our farm partners to your doorstep - clean, potent, and naturally grounded.",
  },
  {
    image: hero3,
    headline: "Retail & Wholesale Ready",
    sub: "Whether you shop for yourself or stock your shelves, JUST HEMP IT keeps quality consistent.",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <img src={s.image} alt={s.headline} className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/90 via-surface-dark/60 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-xl animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-surface-dark-foreground leading-tight mb-4">
            {slides[current].headline}
          </h1>
          <p className="text-lg md:text-xl text-surface-dark-foreground/70 mb-8">
            {slides[current].sub}
          </p>
          <div className="flex gap-4">
            <Link to="/products" className="bg-accent text-accent-foreground px-8 py-3 rounded-md font-semibold hover:bg-accent/90 transition-colors">
              Shop Retail
            </Link>
            <Link to="/contact" className="border border-gold text-gold px-8 py-3 rounded-md font-semibold hover:bg-gold hover:text-gold-foreground transition-colors">
              Apply for Wholesale
            </Link>
          </div>
        </div>
      </div>

      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-surface-dark/50 p-2 rounded-full text-surface-dark-foreground hover:bg-surface-dark transition-colors">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-surface-dark/50 p-2 rounded-full text-surface-dark-foreground hover:bg-surface-dark transition-colors">
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`w-3 h-3 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-surface-dark-foreground/30"}`} />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
