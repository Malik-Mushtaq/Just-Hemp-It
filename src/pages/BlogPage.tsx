import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogs";
import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";

const blogCategories = ["All", "Education", "Wellness", "Business", "Products", "Pets"];

const BlogPage = () => {
  const featured = blogPosts.find((b) => b.isFeatured);
  const otherPosts = blogPosts.filter((b) => !b.isFeatured);

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-10">
        <div className="container mx-auto px-4">
          <div className="brand-hero p-8 md:p-10 text-center">
            <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-surface-dark-foreground mb-4">JUST HEMP IT Journal</h1>
          <p className="text-surface-dark-foreground/60 max-w-lg mx-auto">
            Stay informed with practical guides, product education, and modern insights from the world of hemp wellness.
          </p>
        </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 brand-section">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            {featured && (
              <Link to={`/blog/${featured.id}`} className="mb-12 group cursor-pointer block">
                <div className="relative rounded-[30px] overflow-hidden aspect-[2/1] mb-6 shadow-[0_20px_48px_rgba(63,79,35,0.14)]">
                  <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-8">
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">{featured.category}</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-surface-dark-foreground mt-3 mb-2">{featured.title}</h2>
                    <p className="text-surface-dark-foreground/70 mb-3 max-w-xl">{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-surface-dark-foreground/50">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> {featured.author}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {featured.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="group cursor-pointer brand-panel rounded-[24px] overflow-hidden hover:shadow-[0_24px_52px_rgba(63,79,35,0.12)] transition-all"
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-semibold text-accent">{post.category}</span>
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                    </div>
                    <h3 className="font-bold text-foreground text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 mb-3">{post.excerpt}</p>
                    <span className="text-xs text-accent font-semibold">Read More -&gt;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="brand-panel p-6 mb-6 sticky top-24">
              <h3 className="font-bold text-foreground mb-4">Categories</h3>
              <ul className="space-y-2">
                {blogCategories.map((cat) => (
                  <li key={cat} className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors py-1">{cat}</li>
                ))}
              </ul>

              <h3 className="font-bold text-foreground mb-4 mt-8">Recent Posts</h3>
              <ul className="space-y-3">
                {blogPosts.slice(0, 4).map((post) => (
                  <li key={post.id}>
                    <Link to={`/blog/${post.id}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogPage;
