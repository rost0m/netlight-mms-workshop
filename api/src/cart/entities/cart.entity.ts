import { ApiProperty } from '@nestjs/swagger';

export class CartItemEntity {
  @ApiProperty({ example: 1, description: 'Product ID' })
  productId!: number;

  @ApiProperty({ example: 'Wireless Headphones', description: 'Product name' })
  name!: string;

  @ApiProperty({ example: 79.99, description: 'Unit price' })
  price!: number;

  @ApiProperty({ example: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', description: 'Product image URL' })
  image!: string;

  @ApiProperty({ example: 2, description: 'Quantity in cart' })
  quantity!: number;
}

export class CartEntity {
  @ApiProperty({ type: [CartItemEntity], description: 'Items currently in the cart' })
  items!: CartItemEntity[];

  @ApiProperty({ example: 159.98, description: 'Total price of all items' })
  total!: number;
}
