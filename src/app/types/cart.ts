import { Product } from './product';

export interface CartItem {
  id: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
  imageSrc?: string;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, size: string, color: string, quantity?: number, imageSrcOverride?: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}
