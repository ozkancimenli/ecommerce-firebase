import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createProduct, getProduct, updateProduct } from "../firebase/products";
import ProductForm from "../components/ProductForm";
import type { Product } from "../types";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState<Product | undefined>();

  useEffect(() => {
    if (id && id !== "new") {
      getProduct(id).then((p) => {
        if (p) setInitial(p);
      });
    }
  }, [id]);

  const handleSave = async (data: {
    title: string;
    description: string;
    price: number;
  }) => {
    if (id === "new") {
      await createProduct({
        ...data,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
    } else if (id) {
      await updateProduct(id, { ...data });
    }
    navigate("/products");
  };

  return (
    <div>
      <h2>{id === "new" ? "New Product" : "Edit Product"}</h2>
      <ProductForm initial={initial} onSave={handleSave} />
    </div>
  );
}
