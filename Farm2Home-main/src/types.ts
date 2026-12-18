export type UserRole = 'Farmer' | 'Customer';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  role: UserRole;
}

export interface Product {
  id: number;
  farmerId: number;
  farmerName: string;
  farmerPhone: string;
  name: string;
  category: string;
  description: string;
  quantity: number;
  price: number;
  quality: string;
  location: string;
  isAvailable: boolean;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'Order Placed' | 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered';

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  farmerId: number;
  farmerName: string;
  farmerLocation: string;
  productName: string;
  quantity: number;
  pricePerKg: number;
  totalPrice: number;
}

export interface Order {
  id: number;
  customerId: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
}
