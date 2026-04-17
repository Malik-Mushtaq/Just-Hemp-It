import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import parallaxBg from "@/assets/parallax-bg.jpg";

const reviews = [
  { name: "Sarah M.", quote: "The hemp oil is smooth, effective, and feels noticeably more premium than anything else I have tried.", rating: 5 },
  { name: "James T.", quote: "The JUST HEMP IT wholesale program is easy to work with. Fast shipping, reliable quality, and strong margins.", rating: 5 },
  { name: "Emily R.", quote: "Their evening tincture has become part of my nightly routine. Calm, clean, and beautifully made.", rating: 5 },
  { name: "David L.", quote: "The gummies taste great and the consistency is excellent. The branding and packaging also look fantastic in-store.", rating: 5 },
  { name: "Lisa K.", quote: "My dog loves the pet drops. Calmer days, easier walks, and a brand I genuinely trust.", rating: 5 },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{ backgroundImage: `url(${parallaxBg})` }}
      />
      <div className="absolute inset-0 bg-surface-dark/70" />

      <div className="relative z-10 container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-surface-dark-foreground text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="max-w-2xl mx-auto relative">
          <div className="bg-surface-dark/60 backdrop-blur-sm rounded-xl p-8 md:p-12 border border-surface-dark-foreground/10">
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: reviews[current].rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-surface-dark-foreground text-lg md:text-xl text-center italic leading-relaxed mb-6">
              "{reviews[current].quote}"
            </p>
            <p className="text-gold text-center font-semibold">- {reviews[current].name}</p>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={() => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)} className="bg-surface-dark/50 p-2 rounded-full text-surface-dark-foreground hover:bg-surface-dark transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-surface-dark-foreground/30"}`} />
              ))}
            </div>
            <button onClick={() => setCurrent((c) => (c + 1) % reviews.length)} className="bg-surface-dark/50 p-2 rounded-full text-surface-dark-foreground hover:bg-surface-dark transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
