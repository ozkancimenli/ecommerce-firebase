import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrder } from "../firebase/orders";
import type { Order } from "../types";

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (id) getOrder(id).then(setOrder);
  }, [id]);

  if (!order) return <p>Loading...</p>;

  return (
    <div>
      <h2>Order {order.id}</h2>
      <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
      <p><strong>Total: ${order.total}</strong></p>
      <h3>Items</h3>
      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <th align="left">Product</th>
            <th align="center">Qty</th>
            <th align="right">Price</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((i, idx) => (
            <tr key={idx}>
              <td>{i.title}</td>
              <td align="center">{i.qty}</td>
              <td align="right">${i.price * i.qty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
