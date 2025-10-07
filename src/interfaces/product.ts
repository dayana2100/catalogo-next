export type ValidStorage = '64GB' | '128GB' | '256GB' | '512GB' | '1TB';
export type ValidTypes = 'smartphones' | 'laptops' | 'tablets' | 'accessories';

export interface Product {
  description: string;
  images: string[];
  inStock: number;
  price: number;
  storage: ValidStorage[];
  slug: string;
  tags: string[];
  title: string;
  type: ValidTypes;
  brand: 'Apple' | 'Samsung' | 'Google' | 'Sony';
}
