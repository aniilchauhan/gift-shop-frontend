export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    images?: string[];
    category: string;
    stock: number;
    originalPrice?: number;
    discountPercent?: number;
    rating?: number;
    ratingCount?: number;
    badge?: string;
    brand?: string;
  }
  
  export interface User {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'support' | 'manager' | 'admin';
    address?: string;
    loyaltyPoints?: number;
    tier?: 'Silver' | 'Gold' | 'Platinum';
  }
  
  export interface CartItem {
    product: Product;
    quantity: number;
  }
  
  export interface AuthState {
    user: User | null;
    token: string | null;
    loading: boolean;
  }
  
  export interface Address {
    _id: string;
    name: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    isDefault?: boolean;
  }
  
  export interface Order {
    _id: string;
    products: { product: string; quantity: number }[];
    total: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
    paymentMethod: string;
    address: string;
    createdAt: string;
  }
