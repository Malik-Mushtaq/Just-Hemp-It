import { Link } from "react-router-dom";
import honeycombBg from "@/assets/honeycomb-bg.jpg";
import blogFeatured from "@/assets/blog-featured.jpg";

const FeaturedBlog = () => (
  <section className="relative py-20 overflow-hidden">
    <img src={honeycombBg} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
    <div className="absolute inset-0 bg-surface-dark/60" />

    <div className="relative z-10 container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-gold uppercase text-sm font-semibold tracking-wider mb-3">Featured Article</p>
          <h2 className="text-3xl md:text-4xl font-bold text-surface-dark-foreground leading-tight mb-6">
            Hemp Wellness 101: How to Build a Simple Daily Routine
          </h2>
          <p className="text-surface-dark-foreground/70 leading-relaxed mb-8">
            Discover how to choose the right hemp format, create a consistent schedule, and shop with confidence.
            Whether you are brand new to hemp wellness or refining your current routine, this guide covers the
            everyday essentials in a practical way.
          </p>
          <Link to="/blog" className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-md font-semibold hover:bg-accent/90 transition-colors">
            Read More
          </Link>
        </div>

        <div className="flex justify-center">
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div className="w-full h-full" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}>
              <div className="w-full h-full p-3" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", background: "hsl(49 84% 72%)" }}>
                <img
                  src={blogFeatured}
                  alt="Hemp wellness guide"
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FeaturedBlog;
