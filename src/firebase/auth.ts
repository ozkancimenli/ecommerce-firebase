import { auth, db } from "./firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  reauthenticateWithCredential,
  EmailAuthProvider,
  deleteUser,
  type User,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import type { UserProfile } from "../types";

export async function register(email: string, password: string, name?: string) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (name) await updateProfile(cred.user, { displayName: name });

  const userRef = doc(db, "users", cred.user.uid);
  const profile: UserProfile = {
    uid: cred.user.uid,
    email: cred.user.email ?? email,
    name,
    createdAt: Date.now(),
  };
  await setDoc(userRef, { ...profile, createdAtTS: serverTimestamp() });
  return cred.user;
}

export async function login(email: string, password: string) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

export async function logout() {
  await signOut(auth);
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    uid,
    email: d.email,
    name: d.name,
    address: d.address,
    createdAt: d.createdAt ?? Date.now(),
  };
}

export async function updateUserProfile(
  uid: string,
  data: Partial<UserProfile>
) {
  await setDoc(doc(db, "users", uid), data, { merge: true });
}

export async function deleteUserDoc(uid: string) {
  await deleteDoc(doc(db, "users", uid));
}

// Reauthenticate current user
export async function reauthenticate(user: User, email: string, password: string) {
  const credential = EmailAuthProvider.credential(email, password);
  await reauthenticateWithCredential(user, credential);
}

// Delete Firebase Auth account
export async function deleteAuthAccount(user: User) {
  await deleteUser(user);
}
