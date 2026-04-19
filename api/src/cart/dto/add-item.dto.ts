export interface AddItemDto {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity?: number;
}
