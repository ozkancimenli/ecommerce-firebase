import { useAuth } from "../context/useAuth";
import {
  getUserProfile,
  updateUserProfile,
  deleteUserDoc,
  reauthenticate,
  deleteAuthAccount,
} from "../firebase/auth";
import { useEffect, useState } from "react";

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  // For re-auth
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user) {
      getUserProfile(user.uid).then((p) => {
        if (p) {
          setName(p.name ?? "");
          setAddress(p.address ?? "");
        }
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (user) {
      await updateUserProfile(user.uid, { name, address });
      alert("Profile updated!");
    }
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    if (!confirm("This will permanently delete your Auth account and Firestore data. Continue?"))
      return;

    try {
      await reauthenticate(user, email, password);
      await deleteUserDoc(user.uid);
      await deleteAuthAccount(user);
      alert("Your account has been deleted.");
    } catch (err) {
      if (err instanceof Error) {
        alert("Error deleting account: " + err.message);
      } else {
        alert("An unexpected error occurred.");
      }
    }
  };

  if (!user) return <p>Please log in</p>;

  return (
    <div>
      <h2>Profile</h2>
      <p>Email: {user.email}</p>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <br />
      <button onClick={handleSave}>Save</button>

      <hr />
      <h3>Delete Account</h3>
      <input
        type="email"
        placeholder="Re-enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Re-enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button
        style={{ background: "crimson", color: "white" }}
        onClick={handleDeleteAccount}
      >
        Delete My Account
      </button>
    </div>
  );
}
