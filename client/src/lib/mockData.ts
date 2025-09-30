import vaseImage from '@assets/generated_images/White_ceramic_vase_product_4a535e8a.png';
import handbagImage from '@assets/generated_images/Brown_leather_handbag_product_4922d451.png';
import speakerImage from '@assets/generated_images/Black_bluetooth_speaker_product_b96e51d5.png';
import blanketImage from '@assets/generated_images/Cream_throw_blanket_product_c234fd3d.png';
import mugImage from '@assets/generated_images/Green_ceramic_coffee_mug_1ccadf7e.png';
import bottleImage from '@assets/generated_images/Rose_gold_water_bottle_3214f894.png';
import sunglassesImage from '@assets/generated_images/Tortoiseshell_sunglasses_product_0a3e99ea.png';
import candleImage from '@assets/generated_images/Amber_glass_scented_candle_9cad7ecb.png';

export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  description: string;
  isNew?: boolean;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Minimalist Ceramic Vase",
    price: 49.99,
    originalPrice: 79.99,
    image: vaseImage,
    category: "Home Decor",
    rating: 4.8,
    reviewCount: 124,
    description: "Elegant white ceramic vase with a minimalist design. Perfect for modern interiors and fresh flowers.",
    inStock: true,
  },
  {
    id: "2",
    name: "Luxury Leather Crossbody",
    price: 189.99,
    image: handbagImage,
    category: "Fashion",
    rating: 4.9,
    reviewCount: 89,
    description: "Premium cognac leather handbag with adjustable strap. Handcrafted quality meets timeless style.",
    isNew: true,
    inStock: true,
  },
  {
    id: "3",
    name: "Wireless Bluetooth Speaker",
    price: 79.99,
    originalPrice: 99.99,
    image: speakerImage,
    category: "Electronics",
    rating: 4.7,
    reviewCount: 256,
    description: "Portable wireless speaker with premium sound quality. 12-hour battery life and water-resistant design.",
    inStock: true,
  },
  {
    id: "4",
    name: "Organic Cotton Throw",
    price: 64.99,
    image: blanketImage,
    category: "Home Decor",
    rating: 4.6,
    reviewCount: 78,
    description: "Soft organic cotton blanket in cream. Perfect for cozy evenings and sustainable living.",
    inStock: true,
  },
  {
    id: "5",
    name: "Artisan Coffee Mug",
    price: 24.99,
    image: mugImage,
    category: "Kitchen",
    rating: 4.8,
    reviewCount: 145,
    description: "Handcrafted ceramic mug in sage green glaze. Each piece is unique with artisanal charm.",
    isNew: true,
    inStock: true,
  },
  {
    id: "6",
    name: "Insulated Water Bottle",
    price: 34.99,
    image: bottleImage,
    category: "Lifestyle",
    rating: 4.9,
    reviewCount: 312,
    description: "Stainless steel water bottle in rose gold. Keeps drinks cold for 24 hours, hot for 12 hours.",
    inStock: true,
  },
  {
    id: "7",
    name: "Classic Aviator Sunglasses",
    price: 129.99,
    originalPrice: 159.99,
    image: sunglassesImage,
    category: "Fashion",
    rating: 4.7,
    reviewCount: 201,
    description: "Timeless tortoiseshell sunglasses with UV protection. Designer quality at an accessible price.",
    inStock: true,
  },
  {
    id: "8",
    name: "Scented Soy Candle",
    price: 29.99,
    image: candleImage,
    category: "Home Decor",
    rating: 4.8,
    reviewCount: 167,
    description: "Natural soy wax candle in amber glass. Warm vanilla and sandalwood scent for 45 hours.",
    inStock: false,
  },
];

export const categories = [
  { name: "All Products", count: products.length },
  { name: "Home Decor", count: products.filter(p => p.category === "Home Decor").length },
  { name: "Fashion", count: products.filter(p => p.category === "Fashion").length },
  { name: "Electronics", count: products.filter(p => p.category === "Electronics").length },
  { name: "Kitchen", count: products.filter(p => p.category === "Kitchen").length },
  { name: "Lifestyle", count: products.filter(p => p.category === "Lifestyle").length },
];
