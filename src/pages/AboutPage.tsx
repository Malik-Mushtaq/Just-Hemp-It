import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import aboutHero from "@/assets/about-hero.jpg";
import hero2 from "@/assets/hero-2.jpg";
import blogFeatured from "@/assets/blog-featured.jpg";

const AboutPage = () => (
  <div className="brand-page">
    <Navbar />

    <section className="brand-section relative h-[440px] overflow-hidden">
      <img src={aboutHero} alt="Our Team" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-surface-dark/70" />
      <div className="absolute left-6 top-6 z-10 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-sm md:left-10 md:top-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-surface-dark-foreground md:text-sm">
          JUST HEMP IT
        </p>
      </div>
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-surface-dark-foreground mb-4">Our Story</h1>
          <p className="text-surface-dark-foreground/70 max-w-lg mx-auto">
            From a small hemp vision to a modern wellness brand built on quality, trust, and grounded design.
          </p>
        </div>
      </div>
    </section>

    <section className="brand-section py-16 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="brand-panel p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At JUST HEMP IT, we believe hemp wellness should feel elevated, approachable, and beautifully
              curated. Founded to connect honest sourcing with modern presentation, our mission is to bring
              small-batch quality to everyday routines.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We partner directly with certified organic hemp farms across Colorado, Oregon, and Kentucky to
              ensure every product meets our rigorous quality standards. From seed to shelf, we stay close to
              every step of the process.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden">
            <img src={hero2} alt="Hemp Farm" className="w-full h-80 object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>

    <section className="brand-section py-16 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="brand-panel p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 rounded-xl overflow-hidden">
            <img src={blogFeatured} alt="Lab Testing" className="w-full h-80 object-cover" loading="lazy" />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-foreground mb-6">Quality & Testing</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Every batch is tested by independent, ISO-certified laboratories. We verify potency, purity,
              pesticides, heavy metals, and residual solvents so every JUST HEMP IT product meets a high standard.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our Certificates of Analysis (COAs) are publicly available on each product page, because
              transparency is not just a buzzword - it is our foundation.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="brand-section py-16 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="brand-panel p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Retail & Wholesale</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Whether you are shopping for personal wellness or stocking shelves for your business, we have
              you covered. Our dual-pricing model keeps retail pricing accessible while offering strong margins
              for verified wholesale partners.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Wholesale partners enjoy dedicated account support, flexible ordering, and priority fulfillment
              across the JUST HEMP IT catalog.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary/10 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-primary">5K+</p>
              <p className="text-sm text-muted-foreground mt-1">Happy Customers</p>
            </div>
            <div className="bg-gold/10 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-gold">500+</p>
              <p className="text-sm text-muted-foreground mt-1">Wholesale Partners</p>
            </div>
            <div className="bg-accent/10 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-accent">50+</p>
              <p className="text-sm text-muted-foreground mt-1">Products</p>
            </div>
            <div className="bg-primary/10 rounded-lg p-6 text-center">
              <p className="text-3xl font-bold text-primary">99.9%</p>
              <p className="text-sm text-muted-foreground mt-1">Purity Tested</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="brand-section py-16 bg-transparent">
      <div className="container mx-auto px-4 text-center">
        <div className="brand-panel p-8 md:p-10">
        <h2 className="text-3xl font-bold text-foreground mb-3">Our Facilities</h2>
        <p className="text-muted-foreground mb-12 max-w-lg mx-auto">
          State-of-the-art processing and quality control facilities that support the JUST HEMP IT standard.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[aboutHero, hero2, blogFeatured].map((img, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden aspect-[4/3]">
              <img src={img} alt={`Facility ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
              {i === 0 && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-surface-dark/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.26em] text-surface-dark-foreground">
                      JUST HEMP IT
                    </p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default AboutPage;
