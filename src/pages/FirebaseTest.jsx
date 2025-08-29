// src/pages/FirebaseTest.jsx
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider } from "../lib/firebase"; // <-- only from here

export default function FirebaseTest() {
  const [msg, setMsg] = useState("Ready");

  async function signIn() {
    try {
      await signInWithPopup(auth, googleProvider);
      setMsg("Signed in ✅");
    } catch (e) {
      setMsg("Sign-in error: " + e.message);
    }
  }

  async function writeDoc() {
    const user = auth.currentUser;
    if (!user) return setMsg("Sign in first");
    try {
      await addDoc(collection(db, "users", user.uid, "health"), {
        ping: "ok",
        at: serverTimestamp(),
      });
      setMsg("Firestore write ✅");
    } catch (e) {
      setMsg("Write error: " + e.message);
    }
  }

  return (
    <div className="p-6 space-y-3">
      <h1 className="text-xl font-semibold">Firebase Test</h1>
      <p>{msg}</p>
      <div className="flex gap-2">
        <button className="px-3 py-1 border rounded" onClick={signIn}>
          Google Sign-in
        </button>
        <button className="px-3 py-1 border rounded" onClick={writeDoc}>
          Write Firestore Doc
        </button>
      </div>
    </div>
  );
}
