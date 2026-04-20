import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Product {
  @ApiProperty() id!: number;
  @ApiProperty() name!: string;
  @ApiProperty() price!: number;
  @ApiPropertyOptional() originalPrice?: number;
  @ApiProperty() category!: string;
  @ApiProperty() description!: string;
  @ApiProperty() image!: string;
  @ApiPropertyOptional() badge?: string;
}
