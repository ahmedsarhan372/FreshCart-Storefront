export const keys = {
  products: ["products"] as const,
  product: (id: string) => ["product", id] as const,
  categories: ["categories"] as const,
  category: (id: string) => ["category", id] as const,
  brands: ["brands"] as const,
  brand: (id: string) => ["brand", id] as const,
  cart: ["cart"] as const,
  wishlist: ["wishlist"] as const,
  orders: (id: string) => ["orders", id] as const,
};
