import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What kinds of hemp products do you offer?", a: "JUST HEMP IT offers hemp oils, gummies, topical care, wellness capsules, pet formulas, and lifestyle bundles designed for daily routines." },
  { q: "How do I qualify for wholesale pricing?", a: "To access wholesale pricing, simply create an account and apply through our Wholesale Portal. We review applications within 24-48 hours. Minimum order requirements may apply." },
  { q: "What shipping options are available?", a: "We offer free standard shipping on orders over $50. Expedited (2-3 days) and overnight shipping are also available. All orders are shipped discreetly with full tracking." },
  { q: "Are your products lab tested?", a: "Yes. Every product undergoes rigorous third-party lab testing for potency, purity, and safety. Certificates of Analysis (COAs) are available on each product page." },
  { q: "What is your return policy?", a: "We offer a 30-day satisfaction guarantee. If you are not completely satisfied, contact our support team for a full refund or exchange." },
  { q: "How should I start a hemp wellness routine?", a: "Start with the product format that fits your lifestyle, begin with a modest serving, and stay consistent for several days before adjusting. Our product pages include guidance for easy comparison." },
];

const FAQSection = () => (
  <section className="py-16 bg-muted">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Frequently Asked Questions</h2>
        <p className="text-muted-foreground">Find quick answers to common questions about JUST HEMP IT and our hemp wellness products.</p>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-lg border border-border px-6">
            <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
