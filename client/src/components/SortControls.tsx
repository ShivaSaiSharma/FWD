import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type SortOption = "featured" | "price-low" | "price-high" | "rating" | "newest";

type SortControlsProps = {
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  resultCount: number;
};

export function SortControls({ sortBy, onSortChange, resultCount }: SortControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground" data-testid="text-result-count">
        Showing <span className="font-medium text-foreground">{resultCount}</span> products
      </p>

      <div className="flex items-center gap-2 w-full sm:w-auto">
        <label htmlFor="sort" className="text-sm font-medium whitespace-nowrap">
          Sort by:
        </label>
        <Select value={sortBy} onValueChange={(value) => onSortChange(value as SortOption)}>
          <SelectTrigger className="w-full sm:w-48" id="sort" data-testid="select-sort">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured" data-testid="option-featured">Featured</SelectItem>
            <SelectItem value="price-low" data-testid="option-price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high" data-testid="option-price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating" data-testid="option-rating">Highest Rated</SelectItem>
            <SelectItem value="newest" data-testid="option-newest">Newest</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
