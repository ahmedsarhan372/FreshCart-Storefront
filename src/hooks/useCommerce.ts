import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
  getWishlist,
  addToWishlist,
  removeWishlistItem,
  getOrders,
} from "../api/commerce.api";
import { keys } from "../api/queryKeys";
import { useAuth } from "./useAuth";
export function useCart() {
  const qc = useQueryClient(),
    { user } = useAuth(),
    query = useQuery({
      queryKey: keys.cart,
      queryFn: () => getCart().then((r) => r.data.data),
      enabled: !!user,
    });
  const refresh = () => qc.invalidateQueries({ queryKey: keys.cart });
  return {
    ...query,
    add: useMutation({ mutationFn: addToCart, onSuccess: refresh }),
    update: useMutation({
      mutationFn: ({ id, count }: { id: string; count: number }) => updateCartItem(id, count),
      onSuccess: refresh,
    }),
    remove: useMutation({ mutationFn: removeCartItem, onSuccess: refresh }),
  };
}
export function useWishlist() {
  const qc = useQueryClient(),
    { user } = useAuth(),
    query = useQuery({
      queryKey: keys.wishlist,
      queryFn: () => getWishlist().then((r) => r.data.data),
      enabled: !!user,
    });
  const refresh = () => qc.invalidateQueries({ queryKey: keys.wishlist });
  return {
    ...query,
    add: useMutation({ mutationFn: addToWishlist, onSuccess: refresh }),
    remove: useMutation({ mutationFn: removeWishlistItem, onSuccess: refresh }),
  };
}
export function useOrders() {
  const { user } = useAuth();
  return useQuery({
    queryKey: keys.orders(user?._id || ""),
    queryFn: () => getOrders(user!._id).then((r) => r.data.data),
    enabled: !!user?._id,
  });
}
