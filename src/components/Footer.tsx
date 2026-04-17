import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/just-hemp-it-logo.png";

const Footer = () => {
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground">
      <div className="border-b border-primary/20">
        <div className="container mx-auto px-4 py-8 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div className="w-full md:max-w-xl text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">Stay in the Loop</h3>
            <p className="text-surface-dark-foreground/60 mt-1 text-sm sm:text-base max-w-md mx-auto md:mx-0">
              Get exclusive deals, new arrivals, and hemp wellness education straight to your inbox.
            </p>
          </div>
          <div className="flex w-full flex-col sm:flex-row md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-surface-dark border border-primary/30 text-surface-dark-foreground px-4 py-2.5 rounded-md sm:rounded-r-none w-full md:w-72 focus:outline-none focus:border-gold"
            />
            <button className="bg-accent text-accent-foreground px-5 py-2.5 rounded-md sm:rounded-l-none font-semibold hover:bg-accent/90 transition-colors whitespace-nowrap mt-2 sm:mt-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8">
        <div className="text-center lg:col-span-1 lg:text-left">
          <img src={logo} alt="JUST HEMP IT" className="h-14 sm:h-16 w-auto mb-3 mx-auto lg:mx-0" />
          <p className="text-surface-dark-foreground/60 text-sm leading-relaxed max-w-sm mx-auto lg:mx-0">
            JUST HEMP IT delivers premium hemp wellness essentials that are lab-tested,
            responsibly sourced, and available at retail and wholesale prices.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-8 text-left lg:col-span-3">
          <div className="min-w-0">
            <h4 className="font-bold text-gold mb-3 uppercase text-xs sm:text-sm tracking-wider">Shop</h4>
            <ul className="space-y-1.5 text-sm text-surface-dark-foreground/60">
              <li><Link to="/products" className="hover:text-gold transition-colors">All Products</Link></li>
              <li><Link to="/products" className="hover:text-gold transition-colors">Hemp Oils</Link></li>
              <li><Link to="/products" className="hover:text-gold transition-colors">Edibles</Link></li>
              <li><Link to="/products" className="hover:text-gold transition-colors">Topicals</Link></li>
              <li><Link to="/products" className="hover:text-gold transition-colors">Bundles</Link></li>
            </ul>
          </div>

          <div className="min-w-0">
            <h4 className="font-bold text-gold mb-3 uppercase text-xs sm:text-sm tracking-wider">Support</h4>
            <ul className="space-y-1.5 text-sm text-surface-dark-foreground/60">
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Track Order</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Shipping Info</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Returns</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div className="min-w-0">
            <h4 className="font-bold text-gold mb-3 uppercase text-xs sm:text-sm tracking-wider">Company</h4>
            <ul className="space-y-1.5 text-sm text-surface-dark-foreground/60">
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Wholesale Program</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Careers</Link></li>
            </ul>
            <div className="mt-4 hidden items-center justify-start lg:flex">
              <div className="flex gap-3 text-surface-dark-foreground/60">
                <Facebook className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
                <Youtube className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
              </div>
            </div>
          </div>

          <div className="col-span-3 mt-2 flex items-center justify-center lg:hidden">
            <div className="flex gap-3 text-surface-dark-foreground/60">
              <Facebook className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
              <Youtube className="w-5 h-5 hover:text-gold cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary/20">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left text-xs text-surface-dark-foreground/40">
          <p>(c) 2026 JUST HEMP IT. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 md:mt-0">
            <span className="hover:text-gold cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gold cursor-pointer">Terms of Service</span>
            <span className="hover:text-gold cursor-pointer">Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
