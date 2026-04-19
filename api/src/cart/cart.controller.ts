import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Logger,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Controller('cart')
export class CartController {
  private readonly logger = new Logger(CartController.name);

  constructor(private readonly cartService: CartService) {}

  @Get(':sessionId')
  getCart(@Param('sessionId') sessionId: string) {
    this.logger.log(`GET /cart/${sessionId}`);
    const cart = this.cartService.getCart(sessionId);
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }

  @Post(':sessionId/items')
  addItem(
    @Param('sessionId') sessionId: string,
    @Body() dto: AddItemDto,
  ) {
    this.logger.log(`POST /cart/${sessionId}/items — body: ${JSON.stringify(dto)}`);
    const cart = this.cartService.addItem(sessionId, dto);
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }

  @Patch(':sessionId/items/:productId')
  updateItem(
    @Param('sessionId') sessionId: string,
    @Param('productId') productId: string,
    @Body() dto: UpdateItemDto,
  ) {
    this.logger.log(`PATCH /cart/${sessionId}/items/${productId} — body: ${JSON.stringify(dto)}`);
    const cart = this.cartService.updateItem(sessionId, Number(productId), dto);
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }

  @Delete(':sessionId/items/:productId')
  removeItem(
    @Param('sessionId') sessionId: string,
    @Param('productId') productId: string,
  ) {
    this.logger.log(`DELETE /cart/${sessionId}/items/${productId}`);
    const cart = this.cartService.removeItem(sessionId, Number(productId));
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }
}
