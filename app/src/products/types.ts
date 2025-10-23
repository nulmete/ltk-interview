export type Product = {
  id: number;
  name: string;
  reviews: Review[];
};

export type Review = {
  reviewer: string;
  rating: number;
  comment: string;
};
