import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/home/HeroSlider";
import CategoriesSection from "@/components/home/CategoriesSection";
import BestSellers from "@/components/home/BestSellers";
import HelpChoosing from "@/components/home/HelpChoosing";
import NewArrivals from "@/components/home/NewArrivals";
import ReviewsSection from "@/components/home/ReviewsSection";
import FeaturedBlog from "@/components/home/FeaturedBlog";
import FAQSection from "@/components/home/FAQSection";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSlider />
    <CategoriesSection />
    <BestSellers />
    <HelpChoosing />
    <NewArrivals />
    <ReviewsSection />
    <FeaturedBlog />
    <FAQSection />
    <Footer />
  </div>
);

export default Index;
