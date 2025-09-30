import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { FilterSidebar, type FilterState } from "@/components/FilterSidebar";
import { SortControls, type SortOption } from "@/components/SortControls";
import { ProductCard } from "@/components/ProductCard";
import { ProductModal } from "@/components/ProductModal";
import { CartDrawer, type CartItem } from "@/components/CartDrawer";
import { products, type Product } from "@/lib/mockData";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

export default function Home() {
  const [searchValue, setSearchValue] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 200],
    minRating: 0,
  });
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        product.category.toLowerCase().includes(searchValue.toLowerCase()) ||
        product.description.toLowerCase().includes(searchValue.toLowerCase());
      
      const matchesCategory = filters.categories.length === 0 ||
        filters.categories.includes(product.category);
      
      const matchesPrice = product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1];
      
      const matchesRating = product.rating >= filters.minRating;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchValue, filters, sortBy]);

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    console.log(`Added ${quantity}x ${product.name} to cart`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    console.log('Removed item from cart:', productId);
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setIsCartOpen(true)}
        onSearchChange={setSearchValue}
        onMobileMenuClick={() => setIsMobileFilterOpen(true)}
        cartItemCount={totalCartItems}
        searchValue={searchValue}
      />

      <main>
        <HeroSection />

        <FeaturedCarousel
          products={products}
          onQuickView={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />

        <section id="products" className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-8">
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24">
                  <FilterSidebar
                    filters={filters}
                    onFilterChange={setFilters}
                  />
                </div>
              </aside>

              <div className="flex-1 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <SortControls
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    resultCount={filteredAndSortedProducts.length}
                  />
                  
                  <Button
                    variant="outline"
                    className="lg:hidden"
                    onClick={() => setIsMobileFilterOpen(true)}
                    data-testid="button-mobile-filters"
                  >
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </div>

                {filteredAndSortedProducts.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <p className="text-xl font-medium">No products found</p>
                    <p className="text-muted-foreground">
                      Try adjusting your filters or search terms
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setFilters({
                          categories: [],
                          priceRange: [0, 200],
                          minRating: 0,
                        });
                        setSearchValue("");
                      }}
                      data-testid="button-clear-all"
                    >
                      Clear all filters
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                    {filteredAndSortedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onQuickView={setSelectedProduct}
                        onAddToCart={handleAddToCart}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <Sheet open={isMobileFilterOpen} onOpenChange={setIsMobileFilterOpen}>
        <SheetContent side="left" className="w-full sm:max-w-md">
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
            onClose={() => setIsMobileFilterOpen(false)}
            isMobile
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
