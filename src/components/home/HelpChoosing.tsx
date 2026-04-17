import { Shield, Moon, Leaf, ShoppingBag } from "lucide-react";
import darkSmokeBg from "@/assets/dark-smoke-bg.jpg";

const cards = [
  { icon: Shield, label: "I need daily support" },
  { icon: Moon, label: "I want better evenings" },
  { icon: Leaf, label: "I want to feel more grounded" },
  { icon: ShoppingBag, label: "Show me everything" },
];

const HelpChoosing = () => (
  <section className="relative py-20 overflow-hidden">
    <img src={darkSmokeBg} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(67,54,23,0.9),rgba(68,93,39,0.8))]" />
    <div className="relative z-10 container mx-auto px-4">
      <div className="text-center mb-12">
        <p className="brand-chip">Guided Discovery</p>
        <h2 className="text-3xl md:text-4xl font-bold text-surface-dark-foreground mt-4 mb-3">Need Help Choosing?</h2>
        <p className="text-surface-dark-foreground/60">Let the refreshed JUST HEMP IT experience guide you toward the right product path.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {cards.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="rounded-[28px] border border-white/20 bg-white/10 backdrop-blur-sm flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-gold hover:bg-white/15 transition-all duration-300 group min-h-[240px] p-6"
          >
            <div className="h-16 w-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <Icon className="w-9 h-9 text-surface-dark-foreground/80 group-hover:text-gold transition-colors" strokeWidth={1.5} />
            </div>
            <p className="text-surface-dark-foreground text-base font-medium text-center text-balance">{label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HelpChoosing;
