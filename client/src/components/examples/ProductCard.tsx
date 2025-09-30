import { ProductCard } from '../ProductCard';
import { products } from '@/lib/mockData';

export default function ProductCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="max-w-sm">
        <ProductCard
          product={products[0]}
          onQuickView={(product) => console.log('Quick view:', product)}
          onAddToCart={(product) => console.log('Add to cart:', product)}
        />
      </div>
    </div>
  );
}
