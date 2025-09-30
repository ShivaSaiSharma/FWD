import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { ProductCard } from './ProductCard';
import { type Product } from '@/lib/mockData';

type FeaturedCarouselProps = {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
};

export function FeaturedCarousel({ products, onQuickView, onAddToCart }: FeaturedCarouselProps) {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">Featured Products</h2>
          <p className="text-muted-foreground">Handpicked items just for you</p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="!pb-12"
          data-testid="carousel-featured"
        >
          {products.slice(0, 6).map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard
                product={product}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
