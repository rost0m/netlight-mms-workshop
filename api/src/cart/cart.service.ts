import { Injectable, NotFoundException } from '@nestjs/common';

import { ProductsService } from '../products/products.service';
import { Cart, CartItem } from './cart.types';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartService {
  private readonly cart: Cart = { items: [], total: 0 };

  constructor(private readonly productsService: ProductsService) {}

  private recalcTotal(): void {
    this.cart.total = this.cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }

  getCart(): Cart {
    return this.cart;
  }

  addItem(dto: AddToCartDto): Cart {
    const product = this.productsService.findOne(String(dto.productId));
    if (!product) {
      throw new NotFoundException(`Product #${dto.productId} not found`);
    }

    const existing = this.cart.items.find((i) => i.productId === dto.productId);
    if (existing) {
      existing.quantity += dto.quantity ?? 1;
    } else {
      const item: CartItem = {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: dto.quantity ?? 1,
      };
      this.cart.items.push(item);
    }

    this.recalcTotal();
    return this.cart;
  }

  updateItem(productId: number, dto: UpdateCartItemDto): Cart {
    const item = this.cart.items.find((i) => i.productId === productId);
    if (!item) {
      throw new NotFoundException(`Cart item #${productId} not found`);
    }

    if (dto.quantity <= 0) {
      this.cart.items = this.cart.items.filter((i) => i.productId !== productId);
    } else {
      item.quantity = dto.quantity;
    }

    this.recalcTotal();
    return this.cart;
  }

  removeItem(productId: number): Cart {
    this.cart.items = this.cart.items.filter((i) => i.productId !== productId);
    this.recalcTotal();
    return this.cart;
  }

  clearCart(): Cart {
    this.cart.items = [];
    this.cart.total = 0;
    return this.cart;
  }
}
