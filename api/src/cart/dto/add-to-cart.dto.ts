import { ApiProperty } from '@nestjs/swagger';

export class AddToCartDto {
  @ApiProperty({ example: 1, description: 'The ID of the product to add' })
  productId!: number;

  @ApiProperty({ example: 1, description: 'Quantity to add', required: false, default: 1 })
  quantity?: number;
}
