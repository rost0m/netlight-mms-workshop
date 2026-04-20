import { AddItemDto } from '../src/cart/dto/add-item.dto';

export const mockProduct = {
  id: 1,
  name: 'Wireless Headphones',
  price: 79.99,
  originalPrice: 129.99,
  category: 'Audio',
  description:
    'Over-ear headphones with 30-hour battery life and active noise cancellation.',
  image:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&q=80',
  badge: 'Best Seller',
};

export const mockAddItemDto: AddItemDto = {
  productId: 1,
  name: 'Wireless Headphones',
  price: 79.99,
  image:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&q=80',
  quantity: 1,
};

export const mockAddItemDto2: AddItemDto = {
  productId: 2,
  name: '4K Smart TV 55"',
  price: 549.99,
  image:
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop&q=80',
  quantity: 1,
};
