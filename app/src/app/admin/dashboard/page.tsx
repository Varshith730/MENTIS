"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";

/* Simple Stat Card */
function StatCard({ title, value }: { title: string; value: any }) {
  return (
    <div className="p-4 bg-card border rounded-xl shadow-sm">
      <p className="text-sm text-muted-foreground">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();

  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  /* 🔐 Check admin role */
  useEffect(() => {
    const checkAdmin = async () => {
      const user = auth.currentUser;

      if (!user) {
        router.push("/login");
        return;
      }

      const snap = await getDoc(doc(db, "users", user.uid));

      if (!snap.exists() || snap.data().role !== "ADMIN") {
        router.push("/login");
        return;
      }

      setAuthorized(true);
      setLoading(false);
    };

    checkAdmin();
  }, [router]);

  /* 📊 Fetch analytics */
  useEffect(() => {
    if (!authorized) return;

    fetch("http://127.0.0.1:8000/admin/analytics")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => alert("Failed to load admin analytics"));
  }, [authorized]);

  if (loading) {
    return <p className="p-8">Checking admin access…</p>;
  }

  return (
    <div className="container p-8">
      <h2 className="text-2xl font-bold">Admin Portal</h2>
      <p className="text-muted-foreground">Restricted Access</p>

      {/* ✅ STATS GRID */}
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <StatCard title="Total Users" value={stats?.total_users ?? "—"} />
        <StatCard title="High Stress Cases" value={stats?.high_stress ?? "—"} />
        <StatCard title="Doctors Registered" value={stats?.doctors ?? "—"} />
      </div>
    </div>
  );
}
