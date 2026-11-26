export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}
export interface Category {
  _id: string;
  name: string;
  image: string;
}
export interface Brand {
  _id: string;
  name: string;
  image: string;
}
export interface Product {
  _id: string;
  title: string;
  description?: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  ratingsAverage?: number;
  ratingsQuantity?: number;
  category?: Category;
  brand?: Brand;
}
export interface CartItem {
  _id: string;
  count: number;
  price: number;
  product: Product;
}
export interface Cart {
  _id: string;
  products: CartItem[];
  totalCartPrice: number;
}
export interface Order {
  _id: string;
  createdAt: string;
  totalOrderPrice: number;
  isDelivered: boolean;
  paymentMethodType: string;
  cartItems: CartItem[];
}
export interface ApiEnvelope<T> {
  data: T;
  message?: string;
  status?: string;
}
export interface AuthPayload {
  token?: string;
  user?: User;
  data?: { token?: string; user?: User };
}
