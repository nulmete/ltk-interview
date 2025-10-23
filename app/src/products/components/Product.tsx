import { useState, type ChangeEvent } from "react";
import { useAddProductReview } from "../hooks";
import type { Product as ProductType, Review } from "../types";
import { useQueryClient } from "@tanstack/react-query";

type ProductProps = {
  product: ProductType;
};

export const Product = ({ product }: ProductProps) => {
  const { mutate } = useAddProductReview();

  const queryClient = useQueryClient();

  const handleAddReview = (productId: number, review: Review) => {
    mutate(
      {
        productId: productId.toString(),
        review,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["products"] });
        },
      }
    );
  };

  const [review, setReview] = useState<Review>({
    reviewer: "",
    rating: 1,
    comment: "",
  });

  const handleReviewChange = (e: ChangeEvent<HTMLInputElement>) => {
    // TODO: form validation
    setReview({ ...review, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div>{product.name}</div>
      <div>
        <h2>Reviews</h2>
        {product.reviews.map((review, i) => (
          <ProductReview key={`${product.id}-review-${i}`} review={review} />
        ))}
        <hr />
        <h3>Add review</h3>
        <form>
          <input
            type="text"
            placeholder="Reviewer"
            value={review.reviewer}
            name="reviewer"
            onChange={handleReviewChange}
          />
          <input
            type="number"
            placeholder="Rating"
            min={1}
            max={5}
            value={review.rating}
            name="rating"
            onChange={handleReviewChange}
          />
          <input
            type="text"
            placeholder="Comment"
            value={review.comment}
            name="comment"
            onChange={handleReviewChange}
          />
          <button
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              handleAddReview(product.id, review);
            }}
          >
            Add review
          </button>
        </form>
      </div>
    </div>
  );
};

type ProductReviewProps = {
  review: Review;
};

const ProductReview = ({ review }: ProductReviewProps) => {
  return (
    <div>
      <div>Reviewer: {review.reviewer}</div>
      <div>Rating: {review.rating}</div>
      <div>Comment: {review.comment}</div>
    </div>
  );
};
