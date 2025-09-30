import { Button } from "@/components/ui/button";
import heroImage from '@assets/generated_images/Modern_interior_lifestyle_hero_58bbae34.png';

export function HeroSection() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    productsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-96 sm:h-[500px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern interior lifestyle"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-xl space-y-6 animate-fade-in">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Curated for Your
            <br />
            <span className="text-primary">Perfect Space</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-md">
            Discover handpicked premium products that bring elegance and functionality to your everyday life.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="text-lg"
              onClick={scrollToProducts}
              data-testid="button-shop-now"
            >
              Shop Now
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg backdrop-blur-sm bg-background/50"
              data-testid="button-view-collection"
            >
              View Collection
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
