import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import Index from "./pages/Index";
import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import RetailerSignupPage from "./pages/RetailerSignupPage";
import WholesaleSignupPage from "./pages/WholesaleSignupPage";
import RetailerLoginPage from "./pages/RetailerLoginPage";
import WholesaleLoginPage from "./pages/WholesaleLoginPage";
import CheckoutPage from "./pages/CheckoutPage";
import CheckoutFormPage from "./pages/CheckoutFormPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import PaymentMethodsPage from "./pages/PaymentMethodsPage";
import OrderHistoryPage from "./pages/OrderHistoryPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:id" element={<BlogDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/retailer-login" element={<RetailerLoginPage />} />
              <Route path="/wholesale-login" element={<WholesaleLoginPage />} />
              <Route path="/retailer-signup" element={<RetailerSignupPage />} />
              <Route path="/wholesale-signup" element={<WholesaleSignupPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/checkout-form" element={<CheckoutFormPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/payment-methods" element={<PaymentMethodsPage />} />
              <Route path="/order-history" element={<OrderHistoryPage />} />
              <Route path="/change-password" element={<ChangePasswordPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
