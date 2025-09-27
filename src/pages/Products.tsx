import { useEffect, useState } from "react";
import { listProducts, deleteProduct } from "../firebase/products";
import type { Product } from "../types";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    listProducts().then(setProducts);
  }, []);

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>Products</h2>
      <Link to="/products/new">Add New Product</Link>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.title} - ${p.price}{" "}
            <Link to={`/products/${p.id}`}>Edit</Link>{" "}
            <button onClick={() => handleDelete(p.id!)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
