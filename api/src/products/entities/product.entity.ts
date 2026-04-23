import { ApiProperty } from '@nestjs/swagger';

export class ProductEntity {
  @ApiProperty({ example: 1, description: 'Unique product ID' })
  id!: number;

  @ApiProperty({ example: 'Wireless Headphones', description: 'Product name' })
  name!: string;

  @ApiProperty({ example: 79.99, description: 'Current selling price' })
  price!: number;

  @ApiProperty({ example: 129.99, description: 'Original price before discount', required: false })
  originalPrice?: number;

  @ApiProperty({ example: 'Audio', description: 'Product category' })
  category!: string;

  @ApiProperty({ example: 'Over-ear headphones with 30-hour battery life.', description: 'Product description' })
  description!: string;

  @ApiProperty({ example: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', description: 'Product image URL' })
  image!: string;

  @ApiProperty({ example: 'Best Seller', description: 'Optional promotional badge', required: false })
  badge?: string;
}
