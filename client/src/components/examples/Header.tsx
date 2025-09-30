import { Header } from '../Header';
import { ThemeProvider } from '../ThemeProvider';
import { useState } from 'react';

export default function HeaderExample() {
  const [searchValue, setSearchValue] = useState('');
  const [cartCount, setCartCount] = useState(3);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header
          onCartClick={() => console.log('Cart clicked')}
          onSearchChange={setSearchValue}
          onMobileMenuClick={() => console.log('Mobile menu clicked')}
          cartItemCount={cartCount}
          searchValue={searchValue}
        />
      </div>
    </ThemeProvider>
  );
}
