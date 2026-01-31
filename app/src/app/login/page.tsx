"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"USER" | "ADMIN" | "THERAPIST">("USER");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      if (role === "ADMIN") router.push("/dashboard/admin");
      else if (role === "THERAPIST") router.push("/dashboard/therapist");
      else router.push("/dashboard/user");

    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md space-y-4 p-6 border rounded-xl">

        <h2 className="text-xl font-bold text-center">Login</h2>

        <select
          className="w-full p-2 border rounded bg-background text-foreground"
          value={role}
          onChange={(e) => setRole(e.target.value as any)}
        >
          <option value="USER">User</option>
          <option value="THERAPIST">Therapist</option>
          <option value="ADMIN">Admin</option>
        </select>

        <input
          className="w-full p-2 border rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-2 border rounded"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button className="w-full" onClick={handleLogin}>
          Login
        </Button>

        <p className="text-sm text-center">
          New user?{" "}
          <Link href="/register" className="text-blue-600 underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
