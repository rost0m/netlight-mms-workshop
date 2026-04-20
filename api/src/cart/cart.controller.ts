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
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBody,
  ApiOkResponse,
  ApiCreatedResponse,
} from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { CartDto } from './dto/cart.dto';

@ApiTags('cart')
@Controller('cart')
export class CartController {
  private readonly logger = new Logger(CartController.name);

  constructor(private readonly cartService: CartService) {}

  @Get(':sessionId')
  @ApiOperation({ summary: 'Get cart for a session' })
  @ApiParam({ name: 'sessionId', type: String })
  @ApiOkResponse({ type: CartDto })
  getCart(@Param('sessionId') sessionId: string): CartDto {
    this.logger.log(`GET /cart/${sessionId}`);
    const cart = this.cartService.getCart(sessionId);
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }

  @Post(':sessionId/items')
  @ApiOperation({ summary: 'Add an item to the cart' })
  @ApiParam({ name: 'sessionId', type: String })
  @ApiBody({ type: AddItemDto })
  @ApiCreatedResponse({ type: CartDto })
  addItem(
    @Param('sessionId') sessionId: string,
    @Body() dto: AddItemDto,
  ): CartDto {
    this.logger.log(`POST /cart/${sessionId}/items — body: ${JSON.stringify(dto)}`);
    const cart = this.cartService.addItem(sessionId, dto);
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }

  @Patch(':sessionId/items/:productId')
  @ApiOperation({ summary: 'Update quantity of a cart item' })
  @ApiParam({ name: 'sessionId', type: String })
  @ApiParam({ name: 'productId', type: Number })
  @ApiBody({ type: UpdateItemDto })
  @ApiOkResponse({ type: CartDto })
  updateItem(
    @Param('sessionId') sessionId: string,
    @Param('productId') productId: string,
    @Body() dto: UpdateItemDto,
  ): CartDto {
    this.logger.log(`PATCH /cart/${sessionId}/items/${productId} — body: ${JSON.stringify(dto)}`);
    const cart = this.cartService.updateItem(sessionId, Number(productId), dto);
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }

  @Delete(':sessionId/items/:productId')
  @ApiOperation({ summary: 'Remove an item from the cart' })
  @ApiParam({ name: 'sessionId', type: String })
  @ApiParam({ name: 'productId', type: Number })
  @ApiOkResponse({ type: CartDto })
  removeItem(
    @Param('sessionId') sessionId: string,
    @Param('productId') productId: string,
  ): CartDto {
    this.logger.log(`DELETE /cart/${sessionId}/items/${productId}`);
    const cart = this.cartService.removeItem(sessionId, Number(productId));
    this.logger.log(`Response: ${cart.items.length} items, total=${cart.totalPrice}`);
    return cart;
  }
}
