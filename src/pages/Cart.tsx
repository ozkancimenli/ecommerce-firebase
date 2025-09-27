import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth";
import { createOrder } from "../firebase/orders";
import type { CartItem } from "../types";

export default function Cart() {
  const { items, remove, clear, total } = useCart();
  const { user } = useAuth();

  const handleCheckout = async () => {
    if (!user) return alert("Please log in");
    await createOrder(user.uid, items);
    alert("Order placed!");
    clear();
  };

  return (
    <div>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <table style={{ width: "100%", marginBottom: "1rem" }}>
          <thead>
            <tr>
              <th align="left">Product</th>
              <th align="center">Qty</th>
              <th align="right">Price</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((i: CartItem) => (
              <tr key={i.product.id}>
                <td>{i.product.title}</td>
                <td align="center">{i.qty}</td>
                <td align="right">${i.product.price * i.qty}</td>
                <td>
                  <button onClick={() => remove(i.product.id!)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h3>Total: ${total}</h3>
      <button onClick={handleCheckout} disabled={!items.length}>
        Checkout
      </button>
    </div>
  );
}
