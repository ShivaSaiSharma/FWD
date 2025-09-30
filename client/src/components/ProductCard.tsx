import { Heart, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { type Product } from "@/lib/mockData";

type ProductCardProps = {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
};

export function ProductCard({ product, onQuickView, onAddToCart }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
    console.log(`${isWishlisted ? 'Removed from' : 'Added to'} wishlist: ${product.name}`);
  };

  return (
    <Card 
      className="group relative overflow-hidden border-card-border hover-elevate transition-all duration-300"
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-product-${product.id}`}
        />
        
        <Button
          size="icon"
          variant="secondary"
          className={`absolute top-3 right-3 rounded-full ${isWishlisted ? 'bg-primary text-primary-foreground' : ''}`}
          onClick={handleWishlistToggle}
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </Button>

        {product.isNew && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground" data-testid="badge-new">
            New
          </Badge>
        )}

        {discount > 0 && (
          <Badge className="absolute top-3 left-3 bg-chart-2 text-white" data-testid="badge-sale">
            {discount}% OFF
          </Badge>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <Badge variant="secondary" className="text-sm" data-testid="badge-out-of-stock">
              Out of Stock
            </Badge>
          </div>
        )}

        <Button
          variant="secondary"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => onQuickView(product)}
          data-testid={`button-quick-view-${product.id}`}
        >
          Quick View
        </Button>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="h-4 w-4 fill-chart-2 text-chart-2" />
          <span className="font-medium text-foreground" data-testid={`text-rating-${product.id}`}>
            {product.rating}
          </span>
          <span>({product.reviewCount})</span>
        </div>

        <h3 
          className="font-serif text-lg font-semibold text-card-foreground line-clamp-2"
          data-testid={`text-product-name-${product.id}`}
        >
          {product.name}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-1">{product.category}</p>

        <div className="flex items-center gap-2">
          <span 
            className="text-2xl font-bold text-foreground"
            data-testid={`text-price-${product.id}`}
          >
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        <Button
          className="w-full"
          disabled={!product.inStock}
          onClick={() => onAddToCart(product)}
          data-testid={`button-add-to-cart-${product.id}`}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </Card>
  );
}
