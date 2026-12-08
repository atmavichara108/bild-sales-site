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
  supplierArticle: string;
  isWholesale?: boolean;
  brand?: string;
  unit?: string;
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

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'new' | 'paid' | 'processing' | 'shipped' | 'completed';
  customer: CustomerInfo;
  createdAt: string;
  paymentMethod: string;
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
