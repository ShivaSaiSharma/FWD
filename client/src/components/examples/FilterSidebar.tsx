import { FilterSidebar, type FilterState } from '../FilterSidebar';
import { ThemeProvider } from '../ThemeProvider';
import { useState } from 'react';

export default function FilterSidebarExample() {
  const [filters, setFilters] = useState<FilterState>({
    categories: ['Home Decor'],
    priceRange: [0, 200],
    minRating: 0,
  });

  return (
    <ThemeProvider>
      <div className="p-8 bg-background">
        <div className="max-w-xs">
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
