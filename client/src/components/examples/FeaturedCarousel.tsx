import { FeaturedCarousel } from '../FeaturedCarousel';
import { ThemeProvider } from '../ThemeProvider';
import { products } from '@/lib/mockData';

export default function FeaturedCarouselExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <FeaturedCarousel
          products={products}
          onQuickView={(product) => console.log('Quick view:', product)}
          onAddToCart={(product) => console.log('Add to cart:', product)}
        />
      </div>
    </ThemeProvider>
  );
}
