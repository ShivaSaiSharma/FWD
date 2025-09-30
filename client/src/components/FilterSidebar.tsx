import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { X, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/lib/mockData";

export type FilterState = {
  categories: string[];
  priceRange: [number, number];
  minRating: number;
};

type FilterSidebarProps = {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClose?: () => void;
  isMobile?: boolean;
};

export function FilterSidebar({ filters, onFilterChange, onClose, isMobile }: FilterSidebarProps) {
  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
    console.log('Category filter:', newCategories);
  };

  const handlePriceChange = (value: number[]) => {
    onFilterChange({ ...filters, priceRange: [value[0], value[1]] });
  };

  const handleRatingChange = (rating: number) => {
    onFilterChange({ ...filters, minRating: rating === filters.minRating ? 0 : rating });
    console.log('Rating filter:', rating);
  };

  const handleClearAll = () => {
    onFilterChange({
      categories: [],
      priceRange: [0, 200],
      minRating: 0,
    });
    console.log('Filters cleared');
  };

  const hasActiveFilters = filters.categories.length > 0 || filters.minRating > 0 || 
    filters.priceRange[0] !== 0 || filters.priceRange[1] !== 200;

  return (
    <aside className={`${isMobile ? 'h-full' : ''} space-y-6`} data-testid="filter-sidebar">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-filters">
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleClearAll}
          className="w-full"
          data-testid="button-clear-filters"
        >
          Clear All Filters
        </Button>
      )}

      <div className="space-y-4">
        <h3 className="font-medium">Categories</h3>
        <div className="space-y-3">
          {categories.slice(1).map((category) => (
            <div key={category.name} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category.name}`}
                checked={filters.categories.includes(category.name)}
                onCheckedChange={() => handleCategoryToggle(category.name)}
                data-testid={`checkbox-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label
                htmlFor={`category-${category.name}`}
                className="text-sm font-normal cursor-pointer flex-1"
              >
                {category.name}
                <span className="text-muted-foreground ml-1">({category.count})</span>
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Price Range</h3>
        <div className="space-y-4">
          <Slider
            value={filters.priceRange}
            onValueChange={handlePriceChange}
            max={200}
            step={10}
            className="w-full"
            data-testid="slider-price-range"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span data-testid="text-price-min">${filters.priceRange[0]}</span>
            <span data-testid="text-price-max">${filters.priceRange[1]}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <button
              key={rating}
              onClick={() => handleRatingChange(rating)}
              className={`flex items-center gap-2 w-full p-2 rounded-md hover-elevate ${
                filters.minRating === rating ? 'bg-accent' : ''
              }`}
              data-testid={`button-rating-${rating}`}
            >
              <div className="flex items-center">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-chart-2 text-chart-2" />
                ))}
              </div>
              <span className="text-sm">& up</span>
            </button>
          ))}
        </div>
      </div>

      {filters.categories.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium">Active Filters</h3>
          <div className="flex flex-wrap gap-2">
            {filters.categories.map((category) => (
              <Badge
                key={category}
                variant="secondary"
                className="cursor-pointer"
                onClick={() => handleCategoryToggle(category)}
                data-testid={`badge-active-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
                <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
