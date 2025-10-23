import { useMutation, useQuery } from "@tanstack/react-query";
import { addReview, getProducts } from "./service";
import type { Review } from "./types";

export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
};

export const useAddProductReview = () => {
  return useMutation({
    mutationFn: ({
      productId,
      review,
    }: {
      productId: string;
      review: Review;
    }) => addReview(productId, review),
  });
};
