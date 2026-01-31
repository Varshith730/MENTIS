"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/firebase";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [occupation, setOccupation] = useState("");

  const handleRegister = async () => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", res.user.uid), {
        name,
        email,
        age: Number(age),
        occupation,
        role: "USER",
        createdAt: new Date(),
      });

      router.push("/dashboard/user");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md space-y-4 p-6 border rounded-xl">

        <h2 className="text-xl font-bold text-center">Register</h2>

        <input className="w-full p-2 border rounded" placeholder="Name" onChange={e => setName(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" className="w-full p-2 border rounded" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <input type="number" className="w-full p-2 border rounded" placeholder="Age" onChange={e => setAge(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Occupation" onChange={e => setOccupation(e.target.value)} />

        <Button className="w-full" onClick={handleRegister}>
          Register
        </Button>
      </div>
    </div>
  );
}
