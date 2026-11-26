import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getProduct,
  getCategories,
  getCategory,
  getBrands,
  getBrand,
  getCategoryProducts,
  getBrandProducts,
} from "../api/catalog.api";
import { keys } from "../api/queryKeys";
export const useProducts = (query = "") =>
  useQuery({
    queryKey: [...keys.products, query],
    queryFn: () => getProducts(query).then((r) => r.data.data),
  });
export const useProduct = (id: string) =>
  useQuery({
    queryKey: keys.product(id),
    queryFn: () => getProduct(id).then((r) => r.data.data),
    enabled: !!id,
  });
export const useCategories = () =>
  useQuery({ queryKey: keys.categories, queryFn: () => getCategories().then((r) => r.data.data) });
export const useCategory = (id: string) =>
  useQuery({
    queryKey: keys.category(id),
    queryFn: () => getCategory(id).then((r) => r.data.data),
    enabled: !!id,
  });
export const useBrands = () =>
  useQuery({ queryKey: keys.brands, queryFn: () => getBrands().then((r) => r.data.data) });
export const useBrand = (id: string) =>
  useQuery({
    queryKey: keys.brand(id),
    queryFn: () => getBrand(id).then((r) => r.data.data),
    enabled: !!id,
  });
export const useCategoryProducts = (id: string) =>
  useQuery({
    queryKey: [...keys.products, "category", id],
    queryFn: () => getCategoryProducts(id).then((r) => r.data.data),
    enabled: !!id,
  });
export const useBrandProducts = (id: string) =>
  useQuery({
    queryKey: [...keys.products, "brand", id],
    queryFn: () => getBrandProducts(id).then((r) => r.data.data),
    enabled: !!id,
  });
