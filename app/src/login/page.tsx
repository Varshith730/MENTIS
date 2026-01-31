
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const router = useRouter();

  const handleAuth = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      routeUser();
    } catch {
      await createUserWithEmailAndPassword(auth, email, password);
      routeUser();
    }
  };

  const routeUser = () => {
    if (role === "admin") router.push("/admin/dashboard");
    else if (role === "doctor") router.push("/doctor/dashboard");
    else router.push("/dashboard");
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">MENTIS Login</h2>

        <input className="input" placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

        <select className="input" onChange={e=>setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="doctor">Doctor</option>
          <option value="admin">Admin</option>
        </select>

        <button className="primary-btn" onClick={handleAuth}>Login / Register</button>
      </div>
    </div>
  );
}
