import { ProductModal } from '../ProductModal';
import { ThemeProvider } from '../ThemeProvider';
import { products } from '@/lib/mockData';
import { useState } from 'react';

export default function ProductModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <ThemeProvider>
      <div className="p-8 bg-background min-h-screen">
        <ProductModal
          product={products[0]}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          onAddToCart={(product, quantity) => console.log('Added to cart:', product, quantity)}
        />
      </div>
    </ThemeProvider>
  );
}
