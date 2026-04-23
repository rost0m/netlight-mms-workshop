import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';

import { CartService } from './cart.service';
import { Cart } from './cart.types';
import { CartEntity } from './entities/cart.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@ApiTags('cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Get the current cart' })
  @ApiResponse({ status: 200, description: 'Returns the current cart', type: CartEntity })
  getCart(): Cart {
    return this.cartService.getCart();
  }

  @Post('items')
  @ApiOperation({ summary: 'Add an item to the cart' })
  @ApiBody({ type: AddToCartDto })
  @ApiResponse({ status: 201, description: 'Item added — returns updated cart', type: CartEntity })
  addItem(@Body() dto: AddToCartDto): Cart {
    return this.cartService.addItem(dto);
  }

  @Put('items/:productId')
  @ApiOperation({ summary: 'Update quantity of a cart item' })
  @ApiParam({ name: 'productId', description: 'Product ID', example: 1 })
  @ApiBody({ type: UpdateCartItemDto })
  @ApiResponse({ status: 200, description: 'Item updated — returns updated cart', type: CartEntity })
  @ApiResponse({ status: 404, description: 'Item not found in cart' })
  updateItem(
    @Param('productId', ParseIntPipe) productId: number,
    @Body() dto: UpdateCartItemDto,
  ): Cart {
    return this.cartService.updateItem(productId, dto);
  }

  @Delete('items/:productId')
  @ApiOperation({ summary: 'Remove an item from the cart' })
  @ApiParam({ name: 'productId', description: 'Product ID', example: 1 })
  @ApiResponse({ status: 200, description: 'Item removed — returns updated cart', type: CartEntity })
  removeItem(@Param('productId', ParseIntPipe) productId: number): Cart {
    return this.cartService.removeItem(productId);
  }

  @Delete()
  @ApiOperation({ summary: 'Clear the entire cart' })
  @ApiResponse({ status: 200, description: 'Cart cleared — returns empty cart', type: CartEntity })
  clearCart(): Cart {
    return this.cartService.clearCart();
  }
}
