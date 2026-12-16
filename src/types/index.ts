export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  wholesalePrice?: number;
  category: string;
  subcategory: string;
  images: string[];
  specs: Record<string, string>;
  inStock: boolean;
  deliveryDays: number;
  deliveryDaysMax?: number;
  supplierArticle: string;
  isWholesale?: boolean;
  brand?: string;
  unit?: string;
  minOrder?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// Статусы заказа согласно спецификации:
// новый → ожидает оплаты → оплачен → на подтверждении → в закупке → в пути → завершён
// Боковые: отменён, возврат
export type OrderStatus =
  | 'new'
  | 'awaiting_payment'
  | 'paid'
  | 'confirming'
  | 'purchasing'
  | 'shipping'
  | 'completed'
  | 'cancelled'
  | 'refund';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  customer: CustomerInfo;
  createdAt: string;
  paymentMethod: string;
  paidOnline: boolean;
  note?: string;
}

export interface CustomerInfo {
  type: 'individual' | 'ip' | 'company';
  name: string;
  email: string;
  phone: string;
  company?: string;
  inn?: string;
  address: string;
  comment?: string;
}

export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  type: 'individual' | 'ip' | 'company';
  isWholesale: boolean;
  orders: Order[];
}

export interface WholesaleRequest {
  id: string;
  company: string;
  inn: string;
  contactName: string;
  phone: string;
  email: string;
  city: string;
  description: string;
  status: 'new' | 'processing' | 'quoted' | 'completed' | 'declined';
  createdAt: string;
}
