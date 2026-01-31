
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DoctorLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      router.push("/doctor/dashboard");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Doctor Login</h2>
        <p className="subtitle">Authorized access for healthcare professionals</p>

        <input className="input" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

        <button className="primary-btn" onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}
