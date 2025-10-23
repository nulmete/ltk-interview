const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

const products = [
  {
    id: 1,
    name: "product 1",
    reviews: [
      {
        comment: "comment for product 1",
        reviewer: "some reviewer",
        rating: 2,
      },
    ],
  },
  {
    id: 2,
    name: "product 2",
    reviews: [],
  },
];

app.use(cors());
app.use(express.json());

app.get("/products", (_req, res) => {
  res.send(products);
});

app.post("/products/:productId/reviews", (req, res) => {
  if (!isReviewValid(req.body)) {
    return res.status(400).send("Invalid review provided");
  }

  const product = products.find((p) => p.id === +req.params.productId);
  if (!product) {
    return res.status(404).send("Product not found");
  }

  product.reviews.push(req.body);
  res.status(201).send(product);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

const isReviewValid = (review) => {
  if (!review.reviewer || review.reviewer === "") return false;
  if (!review.rating || review.rating < 1 || review.rating > 5) return false;
  if (!review.comment || review.comment === "") return false;
  return true;
};
