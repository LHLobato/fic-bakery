export type ProductCategory =
  | 'Bolos & Tortas'
  | 'Doces & Confeitaria'
  | 'Pães & Fornadas'
  | 'Salgados & Cafeteria';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  unit: string;
  image: string;
  imagePosition?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  address: string;
  freeTextOrder: string;
  notes: string;
}

export interface OrderPayload {
  customer: CustomerInfo;
  items: CartItem[];
  catalogTotal: number;
}
