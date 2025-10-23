import { apiClient } from "../lib/api-client";
import type { Product, Review } from "./types";

export const getProducts = async () => {
  const { data } = await apiClient.get<Product[]>("/products");
  return data;
};

export const addReview = async (id: string, review: Review) => {
  const { data } = await apiClient.post<Product>(
    `/products/${id}/reviews`,
    review
  );
  return data;
};
