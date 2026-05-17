export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  images: string[] | null;
  category: string | null;
  stripe_price_id: string | null;
  active: boolean;
  created_at: string;
  slug?: string;
  discount?: number;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string | null;
}

export interface Order {
  id: string;
  stripe_session_id: string | null;
  customer_email: string;
  customer_name: string | null;
  items: CartItem[];
  total: number;
  status: string;
  shipping_address: Record<string, string> | null;
  created_at: string;
}
