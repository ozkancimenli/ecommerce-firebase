import { db } from "./firebaseConfig";
import {
  addDoc,
  collection,
  getDocs,
  doc,
  getDoc,
  deleteDoc,
  serverTimestamp,
  updateDoc,
  query,
  orderBy,
} from "firebase/firestore";
import type { Product } from "../types";

const COL = "products";

export async function listProducts(): Promise<Product[]> {
  const q = query(collection(db, COL), orderBy("createdAtTS", "desc"));
  const snap = await getDocs(q);

  return snap.docs.map((d) => {
    const data = d.data() as Omit<Product, "id">;
    return { id: d.id, ...data };
  });
}

export async function getProduct(id: string): Promise<Product | null> {
  const snap = await getDoc(doc(db, COL, id));
  if (!snap.exists()) return null;

  const data = snap.data() as Omit<Product, "id">;
  return { id: snap.id, ...data };
}

export async function createProduct(data: Omit<Product, "id">): Promise<Product> {
  const now = Date.now();
  const docRef = await addDoc(collection(db, COL), {
    ...data,
    createdAt: now,
    updatedAt: now,
    createdAtTS: serverTimestamp(),
  });
  const snap = await getDoc(docRef);
  if (!snap.exists()) throw new Error("Product not found after creation");

  const saved = snap.data() as Omit<Product, "id">;
  return { id: docRef.id, ...saved };
}

export async function updateProduct(id: string, data: Partial<Product>): Promise<Product | null> {
  await updateDoc(doc(db, COL, id), { ...data, updatedAt: Date.now() });
  return getProduct(id);
}

export async function deleteProduct(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id));
}
