import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { productsSeed } from "../data/productsSeed";

export default function SeedProducts() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSeed = async () => {
    setLoading(true);
    try {
      for (const p of productsSeed) {
        await addDoc(collection(db, "products"), {
          ...p,
          createdAt: Date.now(),
          createdAtTS: serverTimestamp(),
        });
      }
      setDone(true);
    } catch (err) {
      console.error("Seeding error:", err);
      alert("Failed to seed products.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Seed Products</h2>
      <h3>100 items</h3>
      <button onClick={handleSeed} disabled={loading || done}>
        {loading ? "Seeding..." : done ? "Seeded ✅" : "Seed Products"}
      </button>
    </div>
  );
}
