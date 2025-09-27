import type { Product } from "../types";
import { useCart } from "../context/useCart";
import "./ProductCard.css";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();

  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <p className="desc">{product.description}</p>
      <p className="price"><strong>${product.price}</strong></p>
      <button onClick={() => add(product)}>Add to Cart</button>
    </div>
  );
}
