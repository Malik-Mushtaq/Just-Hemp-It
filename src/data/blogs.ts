export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  image: string;
  isFeatured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Complete Guide to Hemp Oil: Benefits, Routine & Usage",
    excerpt: "Discover everything you need to know about hemp oil - from daily wellness benefits to building a routine that feels right for you.",
    content: "",
    category: "Education",
    date: "March 28, 2026",
    author: "Dr. Sarah Mitchell",
    image: "https://images.unsplash.com/photo-1616362258734-6418d768e2d0?w=800&h=500&fit=crop",
    isFeatured: true,
  },
  {
    id: "2",
    title: "Hemp for Evening Rituals: How to Create a Better Wind-Down",
    excerpt: "Looking for a calmer nighttime routine? Learn how hemp products can support a more intentional evening reset.",
    content: "",
    category: "Wellness",
    date: "March 22, 2026",
    author: "James Parker",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&h=500&fit=crop",
  },
  {
    id: "3",
    title: "Wholesale Hemp: Building a Modern Wellness Business in 2026",
    excerpt: "A practical guide to entering the hemp wholesale market, from sourcing standout products to creating a trusted retail experience.",
    content: "",
    category: "Business",
    date: "March 15, 2026",
    author: "Michael Chen",
    image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&h=500&fit=crop",
  },
  {
    id: "4",
    title: "Hemp Topicals: Your Guide to Balms, Creams, and Daily Comfort",
    excerpt: "Explore how hemp topicals fit into skincare and body care routines with our straightforward product guide.",
    content: "",
    category: "Products",
    date: "March 10, 2026",
    author: "Dr. Sarah Mitchell",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&h=500&fit=crop",
  },
  {
    id: "5",
    title: "The Science Behind Hemp Wellness: What Shoppers Should Know",
    excerpt: "Take a closer look at the ideas behind hemp wellness and the quality markers that matter when choosing products.",
    content: "",
    category: "Education",
    date: "March 5, 2026",
    author: "Dr. Emily Roberts",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&fit=crop",
  },
  {
    id: "6",
    title: "Hemp for Pets: Safe Ways to Support Your Furry Friends",
    excerpt: "Learn what to look for in pet-friendly hemp products, including quality signals, formats, and simple serving tips.",
    content: "",
    category: "Pets",
    date: "February 28, 2026",
    author: "James Parker",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=500&fit=crop",
  },
];
