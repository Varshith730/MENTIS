"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { db } from "@/firebase";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatWidget } from "@/components/ChatWidget";
import { Activity, Music, TrendingUp, MessageCircle } from "lucide-react";

export default function UserDashboard() {
  const { user } = useAuth();
  const [history, setHistory] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      try {
        // 1. Try Optimized Query (Requires Index)
        try {
          const qHistory = query(
            collection(db, "screenings"),
            where("userId", "==", user.uid),
            orderBy("timestamp", "desc")
          );
          const historySnap = await getDocs(qHistory);
          const historyData = historySnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            date: doc.data().timestamp ? new Date(doc.data().timestamp.toDate()).toLocaleDateString() : 'N/A',
            time: doc.data().timestamp ? new Date(doc.data().timestamp.toDate()).toLocaleTimeString() : 'N/A',
            timestampVal: doc.data().timestamp // Keep for sorting if needed
          }));
          const uniqueHistory = historyData.filter((item, index, self) =>
            index === self.findIndex((t) => (
              t.timestampVal?.seconds === item.timestampVal?.seconds
            ))
          );
          setHistory(uniqueHistory);
        } catch (indexError: any) {
          // 2. Fallback: Client-side Sorting (If Index Missing)
          console.warn("Index missing, falling back to client-side sort.", indexError);
          const qFallback = query(
            collection(db, "screenings"),
            where("userId", "==", user.uid)
          );
          const historySnap = await getDocs(qFallback);
          const historyData = historySnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            date: doc.data().timestamp ? new Date(doc.data().timestamp.toDate()).toLocaleDateString() : 'N/A',
            time: doc.data().timestamp ? new Date(doc.data().timestamp.toDate()).toLocaleTimeString() : 'N/A',
            timestampVal: doc.data().timestamp
          }));
          // Sort in memory
          historyData.sort((a, b) => (b.timestampVal?.seconds || 0) - (a.timestampVal?.seconds || 0));

          const uniqueFallbackHistory = historyData.filter((item, index, self) =>
            index === self.findIndex((t) => (
              t.timestampVal?.seconds === item.timestampVal?.seconds
            ))
          );
          setHistory(uniqueFallbackHistory);
        }

        // Fetch Notes from Therapist
        const qNotes = query(collection(db, "notes"), where("userId", "==", user.uid), orderBy("timestamp", "desc"));
        const notesSnap = await getDocs(qNotes);
        const notesData = notesSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          date: doc.data().timestamp ? new Date(doc.data().timestamp.toDate()).toLocaleDateString() : 'Just now'
        }));
        setNotes(notesData);

      } catch (error: any) {
        console.error("Error fetching dashboard data:", error);
        // Alert user if strictly an index error for visibility
        if (error.code === 'failed-precondition') {
          console.log("INDEX REQUIRED: Check console for link");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user]);

  if (loading) return <div className="p-8 flex items-center justify-center min-h-[50vh]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

  const latestScreening = history.length > 0 ? history[0] : null;

  return (
    <div className="min-h-[calc(100vh-4rem)] p-4 md:p-8 bg-muted/10 space-y-8 relative">
      <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user?.name || "User"}</h1>
          <p className="text-muted-foreground">Your mental wellness journey.</p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" className="gap-2" onClick={() => setIsChatOpen(!isChatOpen)}>
            <MessageCircle className="h-4 w-4" /> Chat with AI
          </Button>
          <Link href="/screening">
            <Button className="gap-2">
              <Activity className="h-4 w-4" /> New Assessment
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* ... (Existing Cards - Unchanged) ... */}
        {/* Latest Status Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Latest Check-in</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {latestScreening ? latestScreening.riskLevel : "No Data"}
            </div>
            <p className="text-xs text-muted-foreground">
              {latestScreening ? `Score: ${latestScreening.score}/30` : "Take your first screening"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Assessments</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{history.length}</div>
            <p className="text-xs text-muted-foreground">Lifetime checks</p>
          </CardContent>
        </Card>

        <Card className="items-center justify-center flex bg-gradient-to-br from-primary/10 to-accent/10 border-dashed cursor-pointer hover:bg-muted/50 transition-colors">
          <Link href="/music" className="flex items-center gap-2 p-4 w-full h-full justify-center">
            <Music className="h-5 w-5 text-primary" />
            <span className="font-semibold text-primary">Relax with Music</span>
          </Link>
        </Card>

      </div>

      {/* DOCTOR NOTES SECTION */}
      {notes.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" /> Doctor's Prescriptions & Notes
          </h3>
          <div className="grid gap-4">
            {notes.map((note) => (
              <div key={note.id} className="p-6 bg-card border border-l-4 border-l-primary rounded-r-xl shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg">{note.therapistName || "Doctor's Note"}</h4>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">{note.date}</span>
                </div>
                <p className="text-foreground whitespace-pre-wrap">{note.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts */}
      {history.length > 1 && (
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Stress Trend Over Time</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[...history].reverse()}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 40]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* History List */}
      <h3 className="text-xl font-semibold mt-8">Recent Assessments</h3>
      <div className="space-y-4">
        {history.map((item) => (
          <div key={item.id} className="p-4 bg-card border rounded-xl flex justify-between items-center">
            <div>
              <div className="font-semibold">Assessment Result: {item.riskLevel}</div>
              <div className="text-sm text-muted-foreground">{item.date} at {item.time}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-lg">{item.score}</div>
              <div className="text-xs text-muted-foreground">Score</div>
            </div>
          </div>
        ))}
        {history.length === 0 && (
          <div className="text-center p-8 text-muted-foreground">No assessments yet. Start one today!</div>
        )}
      </div>

    </div>
  );
}
