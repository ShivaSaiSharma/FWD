import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Minus, Plus, Heart } from "lucide-react";
import { type Product } from "@/lib/mockData";
import { useState } from "react";

type ProductModalProps = {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
};

export function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0" data-testid="modal-product">
        <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-8">
          <div className="space-y-4">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
                data-testid="img-modal-product"
              />
              {product.isNew && (
                <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                  New
                </Badge>
              )}
              {discount > 0 && (
                <Badge className="absolute top-3 left-3 bg-chart-2 text-white">
                  {discount}% OFF
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <DialogHeader>
              <DialogTitle className="font-serif text-3xl font-bold text-card-foreground" data-testid="text-modal-product-name">
                {product.name}
              </DialogTitle>
            </DialogHeader>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-chart-2 text-chart-2'
                        : 'text-muted'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground" data-testid="text-modal-reviews">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-foreground" data-testid="text-modal-price">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-2xl text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Category</p>
              <Badge variant="secondary" data-testid="badge-modal-category">{product.category}</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Description</p>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-modal-description">
                {product.description}
              </p>
            </div>

            {product.inStock ? (
              <>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Quantity</p>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium" data-testid="text-quantity">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handleAddToCart}
                    data-testid="button-modal-add-to-cart"
                  >
                    Add to Cart - ${(product.price * quantity).toFixed(2)}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={`h-11 w-11 ${isWishlisted ? 'bg-primary text-primary-foreground' : ''}`}
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    data-testid="button-modal-wishlist"
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </Button>
                </div>
              </>
            ) : (
              <Badge variant="secondary" className="w-full text-center py-3">
                Out of Stock
              </Badge>
            )}

            <div className="pt-4 border-t space-y-2 text-sm text-muted-foreground">
              <p>✓ Free shipping on orders over $50</p>
              <p>✓ 30-day return policy</p>
              <p>✓ Secure checkout</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
