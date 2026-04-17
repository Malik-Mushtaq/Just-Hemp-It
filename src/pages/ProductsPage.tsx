import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { SlidersHorizontal, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useSearchParams } from "react-router-dom";

const PRODUCTS_PER_PAGE = 10;

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const searchQuery = searchParams.get("q")?.trim().toLowerCase() ?? "";
  const selectedCategory = searchParams.get("category")?.trim() ?? "";

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery) ||
        product.category.toLowerCase().includes(searchQuery);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [currentPage, filteredProducts]);

  const startItem = filteredProducts.length === 0 ? 0 : (currentPage - 1) * PRODUCTS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * PRODUCTS_PER_PAGE, filteredProducts.length);

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1);

    if (currentPage <= 3) return [1, 2, 3, 4, totalPages];
    if (currentPage >= totalPages - 2) return [1, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];

    return [1, currentPage - 1, currentPage, currentPage + 1, totalPages];
  }, [currentPage, totalPages]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtersContent = (
    <div className="space-y-6">
      <div>
        <p className="text-base font-semibold text-foreground mb-4">Category</p>
        <div className="space-y-3 text-sm">
          {categories.map((category) => (
            <label key={category} className="flex items-center gap-3 text-foreground/85">
              <input type="radio" name="category" className="h-4 w-4 accent-primary" />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-base font-semibold text-foreground mb-4">Price Range</p>
        <input type="range" min={0} max={1000} defaultValue={450} className="w-full accent-primary" />
        <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
          <span>$0.00</span>
          <span>$1,000.00</span>
        </div>
      </div>

      <div>
        <p className="text-base font-semibold text-foreground mb-4">Minimum Rating</p>
        <div className="space-y-3">
          {[5, 4, 3, 2].map((rating) => (
            <label key={rating} className="flex items-center gap-3 text-sm text-foreground/85">
              <input type="radio" name="rating" className="h-4 w-4 accent-primary" />
              <span className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-3.5 w-3.5 ${i < rating ? "fill-gold text-gold" : "text-muted-foreground/30"}`} />
                ))}
              </span>
              <span className="text-sm text-foreground/80">&amp; Up</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-base font-semibold text-foreground mb-4">Sort By</p>
        <div className="space-y-3">
          {["Most Popular", "Price: Low to High", "Price: High to Low", "Highest Rated"].map((option) => (
            <label key={option} className="flex items-center gap-3 text-sm text-foreground/85">
              <input type="radio" name="sortBy" className="h-4 w-4 accent-primary" />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="brand-page">
      <Navbar />

      <section className="brand-section py-6 md:py-10">
        <div className="container mx-auto px-4">
          <div className="brand-hero p-6 md:p-10">
            <div className="relative z-10 text-left md:text-center">
              <p className="brand-chip">Collection</p>
              <h1 className="mt-5 text-3xl md:text-5xl font-bold text-surface-dark-foreground mb-3">Products</h1>
              <p className="text-surface-dark-foreground/70 max-w-2xl md:mx-auto">
                Browse the full JUST HEMP IT range with a polished, responsive layout and logo-matched color system throughout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-section pb-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
            <aside className="brand-panel p-6 h-fit sticky top-24 hidden lg:block">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground/80 mb-5">Filters</h2>
              {filtersContent}
            </aside>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button
                        variant="outline"
                        className="lg:hidden rounded-2xl border-border bg-white/80 px-4 py-2 text-sm font-semibold text-foreground shadow-sm hover:bg-[hsl(var(--muted)/0.9)]"
                      >
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent
                      side="left"
                      className="w-[85vw] max-w-[340px] border-r border-border bg-[hsl(var(--card))] p-0"
                    >
                      <div className="h-full overflow-y-auto px-6 py-6">
                        <SheetHeader className="mb-6 text-left">
                          <SheetTitle className="text-2xl font-bold text-foreground">Filters</SheetTitle>
                        </SheetHeader>
                        {filtersContent}
                      </div>
                    </SheetContent>
                  </Sheet>

                  <div className="text-sm text-foreground/70">{filteredProducts.length} products</div>
                </div>

                <div className="text-sm text-foreground/60">
                  Showing {startItem}-{endItem} of {filteredProducts.length}
                </div>
              </div>

              {paginatedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                  {paginatedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="brand-soft-panel p-10 text-center">
                  <h3 className="text-2xl font-bold text-foreground">No products found</h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Try a different search term or category from the header search bar.
                  </p>
                </div>
              )}

              {paginatedProducts.length > 0 && totalPages > 1 && (
                <div className="mt-10">
                  <Pagination>
                    <PaginationContent className="flex-wrap justify-center gap-2">
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          onClick={(event) => {
                            event.preventDefault();
                            if (currentPage > 1) handlePageChange(currentPage - 1);
                          }}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : "border border-border bg-white/70 hover:bg-[hsl(var(--muted)/0.9)]"}
                        />
                      </PaginationItem>

                      {pageNumbers.map((page, index) => {
                        const previousPage = pageNumbers[index - 1];
                        const showEllipsis = previousPage && page - previousPage > 1;

                        return (
                          <div key={page} className="flex items-center gap-2">
                            {showEllipsis && (
                              <PaginationItem>
                                <PaginationEllipsis />
                              </PaginationItem>
                            )}
                            <PaginationItem>
                              <PaginationLink
                                href="#"
                                isActive={currentPage === page}
                                onClick={(event) => {
                                  event.preventDefault();
                                  handlePageChange(page);
                                }}
                                className={
                                  currentPage === page
                                    ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                                    : "border border-border bg-white/70 hover:bg-[hsl(var(--muted)/0.9)]"
                                }
                              >
                                {page}
                              </PaginationLink>
                            </PaginationItem>
                          </div>
                        );
                      })}

                      <PaginationItem>
                        <PaginationNext
                          href="#"
                          onClick={(event) => {
                            event.preventDefault();
                            if (currentPage < totalPages) handlePageChange(currentPage + 1);
                          }}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : "border border-border bg-white/70 hover:bg-[hsl(var(--muted)/0.9)]"}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductsPage;
