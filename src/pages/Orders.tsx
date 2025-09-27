import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";
import { listOrdersByUser } from "../firebase/orders";
import type { Order } from "../types";
import { Link } from "react-router-dom";
import "./Orders.css";

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (user) {
      listOrdersByUser(user.uid).then(setOrders);
    }
  }, [user]);

  return (
    <div className="orders-container">
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p className="empty">No orders yet.</p>
      ) : (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <Link to={`/orders/${o.id}`} className="order-link">
                    {o.id}
                  </Link>
                </td>
                <td>{new Date(o.createdAt).toLocaleString()}</td>
                <td>${o.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
