import { Product } from "./components";
import { useProducts } from "./hooks";

export const Products = () => {
  const { data, isLoading, error } = useProducts();

  if (isLoading) return <div>Loading...</div>;

  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Products</h1>
      {data?.length === 0 && <div>No products found</div>}
      {data?.length &&
        data.length > 0 &&
        data.map((p) => <Product key={`product-${p.id}`} product={p} />)}
    </div>
  );
};
