import { Injectable } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  image: string;
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    originalPrice: 129.99,
    category: 'Audio',
    description: 'Over-ear headphones with 30-hour battery life and active noise cancellation.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&q=80',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: '4K Smart TV 55"',
    price: 549.99,
    originalPrice: 899.99,
    category: 'TVs',
    description: 'Ultra HD display with built-in streaming apps and voice control.',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop&q=80',
    badge: 'Top Deal',
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: 129.99,
    category: 'Peripherals',
    description: 'RGB backlit mechanical keyboard with tactile switches for precision typing.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop&q=80',
  },
  {
    id: 4,
    name: 'Smartphone Pro Max',
    price: 799.99,
    originalPrice: 999.99,
    category: 'Phones',
    description: 'Latest flagship smartphone with a triple-lens pro camera system.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&q=80',
    badge: 'New',
  },
  {
    id: 5,
    name: 'Laptop Ultra Slim',
    price: 999.99,
    originalPrice: 1299.99,
    category: 'Laptops',
    description: '15-inch display, 16 GB RAM, 512 GB SSD built for professionals on the go.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&q=80',
    badge: 'Top Deal',
  },
  {
    id: 6,
    name: 'True Wireless Earbuds',
    price: 49.99,
    originalPrice: 79.99,
    category: 'Audio',
    description: 'Compact earbuds with active noise cancellation and 24-hour total battery.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400&h=300&fit=crop&q=80',
  },
  {
    id: 7,
    name: 'Gaming Mouse',
    price: 59.99,
    category: 'Peripherals',
    description: 'Ergonomic gaming mouse with 16 000 DPI sensor and programmable buttons.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop&q=80',
  },
  {
    id: 8,
    name: '20 000 mAh Power Bank',
    price: 29.99,
    originalPrice: 39.99,
    category: 'Accessories',
    description: 'Slim portable charger with 65 W fast charging for all your devices.',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=300&fit=crop&q=80',
  },
  {
    id: 9,
    name: 'Smart Watch Series X',
    price: 199.99,
    originalPrice: 249.99,
    category: 'Wearables',
    description: 'Always-on display, GPS, health tracking, and 7-day battery life.',
    image: 'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400&h=300&fit=crop&q=80',
    badge: 'New',
  },
];

@Injectable()
export class ProductsService {
  findAll(): Product[] {
    return products;
  }

  findOne(id: string): Product | null {
    return products.find((p) => p.id === Number(id)) ?? null;
  }
}
