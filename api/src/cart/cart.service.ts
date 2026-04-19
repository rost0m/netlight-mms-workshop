import { Injectable } from '@nestjs/common';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Cart {
  sessionId: string;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

@Injectable()
export class CartService {
  private carts = new Map<string, CartItem[]>();

  getCart(sessionId: string): Cart {
    const items = this.carts.get(sessionId) ?? [];
    return this.buildCart(sessionId, items);
  }

  addItem(sessionId: string, dto: AddItemDto): Cart {
    const items = this.carts.get(sessionId) ?? [];
    const existing = items.find((i) => i.productId === dto.productId);

    if (existing) {
      existing.quantity += dto.quantity ?? 1;
    } else {
      items.push({
        productId: dto.productId,
        name: dto.name,
        price: dto.price,
        image: dto.image,
        quantity: dto.quantity ?? 1,
      });
    }

    this.carts.set(sessionId, items);
    return this.buildCart(sessionId, items);
  }

  updateItem(sessionId: string, productId: number, dto: UpdateItemDto): Cart {
    const items = this.carts.get(sessionId) ?? [];

    if (dto.quantity <= 0) {
      return this.removeItem(sessionId, productId);
    }

    const item = items.find((i) => i.productId === productId);
    if (item) {
      item.quantity = dto.quantity;
    }

    this.carts.set(sessionId, items);
    return this.buildCart(sessionId, items);
  }

  removeItem(sessionId: string, productId: number): Cart {
    let items = this.carts.get(sessionId) ?? [];
    items = items.filter((i) => i.productId !== productId);
    this.carts.set(sessionId, items);
    return this.buildCart(sessionId, items);
  }

  private buildCart(sessionId: string, items: CartItem[]): Cart {
    return {
      sessionId,
      items,
      totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    };
  }
}
