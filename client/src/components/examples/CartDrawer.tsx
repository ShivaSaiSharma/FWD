import { CartDrawer, type CartItem } from '../CartDrawer';
import { ThemeProvider } from '../ThemeProvider';
import { products } from '@/lib/mockData';
import { useState } from 'react';

export default function CartDrawerExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items, setItems] = useState<CartItem[]>([
    { product: products[0], quantity: 2 },
    { product: products[1], quantity: 1 },
  ]);

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setItems(items.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (productId: string) => {
    setItems(items.filter(item => item.product.id !== productId));
  };

  return (
    <ThemeProvider>
      <div className="p-8 bg-background min-h-screen">
        <CartDrawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          items={items}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </div>
    </ThemeProvider>
  );
}
