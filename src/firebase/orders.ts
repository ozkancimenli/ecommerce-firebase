import { db } from "./firebaseConfig";
import {
  addDoc,
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import type { Order, CartItem } from "../types";

const COL = "orders";

export async function createOrder(userId: string, items: CartItem[]): Promise<Order> {
  const flat: Order["items"] = items.map((i) => ({
    productId: i.product.id!,
    title: i.product.title,
    price: i.product.price,
    qty: i.qty,
  }));

  const total = flat.reduce((s, x) => s + x.price * x.qty, 0);
  const now = Date.now();

  const ref = await addDoc(collection(db, COL), {
    userId,
    items: flat,
    total,
    createdAt: now,
    createdAtTS: serverTimestamp(),
  });

  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error("Order not found after creation");

  const data = snap.data() as Omit<Order, "id">;
  return { id: ref.id, ...data };
}

export async function listOrdersByUser(userId: string): Promise<Order[]> {
  const q = query(
    collection(db, "orders"),
    where("userId", "==", userId),
    orderBy("createdAtTS", "desc")
  );
  const snap = await getDocs(q);

  return snap.docs.map((d) => {
    const data = d.data() as Omit<Order, "id">;
    return { id: d.id, ...data };
  });
}


export async function getOrder(id: string): Promise<Order | null> {
  const snap = await getDoc(doc(db, COL, id));
  if (!snap.exists()) return null;

  const data = snap.data() as Omit<Order, "id">;
  return { id: snap.id, ...data };
}
