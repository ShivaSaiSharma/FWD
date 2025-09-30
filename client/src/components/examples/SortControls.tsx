import { SortControls, type SortOption } from '../SortControls';
import { ThemeProvider } from '../ThemeProvider';
import { useState } from 'react';

export default function SortControlsExample() {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  return (
    <ThemeProvider>
      <div className="p-8 bg-background">
        <SortControls
          sortBy={sortBy}
          onSortChange={setSortBy}
          resultCount={24}
        />
      </div>
    </ThemeProvider>
  );
}
