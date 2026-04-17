import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blogs";
import { Calendar, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const fallbackParagraphs = [
  "Hemp wellness continues to grow because shoppers want routines that feel both natural and intentional.",
  "In this guide, we break down the essentials, highlight practical tips, and explain how to choose products that match your lifestyle.",
  "If you are new to hemp products, begin with a simple routine, stay consistent, and adjust gradually based on your preferences.",
];

const BlogDetailPage = () => {
  const { id } = useParams();
  const post = blogPosts.find((item) => item.id === id);
  const related = blogPosts.filter((item) => item.id !== id).slice(0, 3);

  if (!post) {
    return (
      <div className="brand-page">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-3">Blog Not Found</h1>
          <p className="text-sm text-muted-foreground mb-6">The article you are looking for does not exist.</p>
          <Link to="/blog" className="text-sm font-semibold text-primary hover:underline">Back to Blog</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const paragraphs = post.content ? post.content.split("\n").filter((line) => line.trim().length > 0) : fallbackParagraphs;

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="brand-hero p-8 md:p-10">
            <div className="relative z-10">
              <Link to="/blog" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-surface-dark-foreground shadow-sm hover:bg-white/15 transition-colors">
                <span className="text-xs">&larr;</span>
                Back to Blog
              </Link>
              <div className="mt-6">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-surface-dark-foreground">{post.category}</span>
                <h1 className="text-3xl md:text-5xl font-bold text-surface-dark-foreground mt-4">{post.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-xs text-surface-dark-foreground/70 mt-4">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-section pb-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="brand-panel overflow-hidden">
            <img src={post.image} alt={post.title} className="w-full h-72 md:h-[420px] object-cover" />
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.5fr_0.9fr] gap-8">
            <article className="brand-panel p-6 md:p-8 space-y-5 text-sm leading-relaxed text-foreground/90">
              <p className="text-base font-semibold text-foreground">{post.excerpt}</p>
              {paragraphs.map((paragraph, index) => (
                <p key={`${post.id}-p-${index}`}>{paragraph}</p>
              ))}
            </article>

            <aside className="space-y-6">
              <div className="brand-panel p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">About the author</p>
                <p className="text-sm font-semibold text-foreground mt-3">{post.author}</p>
                <p className="text-xs text-muted-foreground mt-2">Wellness educator and hemp enthusiast focused on clear, practical guidance for everyday use.</p>
              </div>

              <div className="brand-panel p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Quick summary</p>
                <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                  <li>Practical tips to choose the right hemp product.</li>
                  <li>Understand consistency and routine for better results.</li>
                  <li>Learn how to read labels and spot quality indicators.</li>
                </ul>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-foreground">Related Blogs</h2>
                <Link to="/blog" className="text-xs font-semibold text-primary hover:underline">View all</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <Link key={item.id} to={`/blog/${item.id}`} className="group brand-panel overflow-hidden hover:shadow-[0_24px_52px_rgba(63,79,35,0.12)] transition-all">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs font-semibold text-accent">{item.category}</p>
                      <h3 className="mt-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{item.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogDetailPage;
