import { CartItem } from './cart';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  customerInfo: {
    fullName: string;
    phoneNumber: string;
    city: string;
    area: string;
    streetAddress: string;
    buildingNumber: string;
    deliveryInstructions?: string;
  };
  status: OrderStatus;
  total: number;
  createdAt: string;
  updatedAt: string;
}

