import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="brand-page flex min-h-screen items-center justify-center px-4">
      <div className="brand-hero w-full max-w-3xl p-10 md:p-14 text-center">
        <div className="relative z-10">
          <p className="brand-chip">404</p>
          <h1 className="mt-6 text-5xl md:text-7xl font-bold">Page not found</h1>
          <p className="mt-4 text-lg text-surface-dark-foreground/72">
            The page at <span className="font-semibold">{location.pathname}</span> does not exist in this JUST HEMP IT experience.
          </p>
          <a href="/" className="mt-8 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:bg-gold/90 transition-colors">
            Return to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
