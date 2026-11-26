import { api } from "./client";
import type { ApiEnvelope, Brand, Category, Product } from "../types/store";
export const getProducts = (query = "") =>
  api.get<ApiEnvelope<Product[]>>(`/products${query || "?limit=24"}`);
export const getProduct = (id: string) => api.get<ApiEnvelope<Product>>(`/products/${id}`);
export const getCategories = () => api.get<ApiEnvelope<Category[]>>("/categories");
export const getCategory = (id: string) => api.get<ApiEnvelope<Category>>(`/categories/${id}`);
export const getBrands = () => api.get<ApiEnvelope<Brand[]>>("/brands?limit=24");
export const getBrand = (id: string) => api.get<ApiEnvelope<Brand>>(`/brands/${id}`);
export const getCategoryProducts = (id: string) =>
  api.get<ApiEnvelope<Product[]>>(`/products?category[in]=${id}&limit=24`);
export const getBrandProducts = (id: string) =>
  api.get<ApiEnvelope<Product[]>>(`/products?brand=${id}&limit=24`);
