import { api } from "./client";
import type { ApiEnvelope, Cart, Order, Product } from "../types/store";
export const getCart = () => api.get<ApiEnvelope<Cart>>("/cart");
export const addToCart = (productId: string) => api.post("/cart", { productId });
export const updateCartItem = (id: string, count: number) =>
  count < 1 ? api.delete(`/cart/${id}`) : api.put(`/cart/${id}`, { count });
export const removeCartItem = (id: string) => api.delete(`/cart/${id}`);
export const clearCart = () => api.delete("/cart");
export const getWishlist = () => api.get<ApiEnvelope<Product[]>>("/wishlist");
export const addToWishlist = (productId: string) => api.post("/wishlist", { productId });
export const removeWishlistItem = (id: string) => api.delete(`/wishlist/${id}`);
export const createCashOrder = (cartId: string, shippingAddress: object) =>
  api.post(`/orders/${cartId}`, { shippingAddress });
export const createCheckoutSession = (cartId: string, shippingAddress: object, url: string) =>
  api.post(`/orders/checkout-session/${cartId}?url=${encodeURIComponent(url)}`, {
    shippingAddress,
  });
export const getOrders = (userId: string) =>
  api.get<ApiEnvelope<Order[]>>(`/orders/user/${userId}`);
