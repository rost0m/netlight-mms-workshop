import { ApiProperty } from '@nestjs/swagger';

export class AddItemDto {
  @ApiProperty() productId!: number;
  @ApiProperty() name!: string;
  @ApiProperty() price!: number;
  @ApiProperty() image!: string;
  @ApiProperty({ default: 1, required: false }) quantity?: number;
}
