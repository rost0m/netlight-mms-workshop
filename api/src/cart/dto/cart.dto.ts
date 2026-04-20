import { ApiProperty } from '@nestjs/swagger';

export class CartItemDto {
  @ApiProperty() productId!: number;
  @ApiProperty() name!: string;
  @ApiProperty() price!: number;
  @ApiProperty() image!: string;
  @ApiProperty() quantity!: number;
}

export class CartDto {
  @ApiProperty() sessionId!: string;
  @ApiProperty({ type: [CartItemDto] }) items!: CartItemDto[];
  @ApiProperty() totalItems!: number;
  @ApiProperty() totalPrice!: number;
}
