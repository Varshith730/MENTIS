"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Video, FileText, User, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { db } from "@/firebase";
import { collection, query, where, getDocs, orderBy, limit, doc, getDoc } from "firebase/firestore";

// Static mock data for demo population (Fallback)
const MOCK_PATIENTS = [
    { id: "User-8291", risk: "High", timestamp: "2 hours ago", notes: "Reported severe anxiety spike.", score: 28 },
    { id: "User-1923", risk: "Moderate", timestamp: "Yesterday", notes: "Improving sleep patterns.", score: 18 },
    { id: "User-4421", risk: "Low", timestamp: "3 days ago", notes: "Routine check-up.", score: 8 },
];

export default function TherapistDashboard() {
    const [filter, setFilter] = useState("All");
    const [patients, setPatients] = useState<any[]>(MOCK_PATIENTS);
    const [loading, setLoading] = useState(true);
    const [consultationCount, setConsultationCount] = useState(128); // Dynamic

    // Modal State
    const [selectedPatient, setSelectedPatient] = useState<any | null>(null);
    const [patientHistory, setPatientHistory] = useState<any[]>([]); // New History State
    const [isNoteOpen, setIsNoteOpen] = useState(false);
    const [isReportOpen, setIsReportOpen] = useState(false);
    const [noteContent, setNoteContent] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 1. Fetch Patients (High/Moderate Risk)
                const q = query(collection(db, "screenings"), orderBy("timestamp", "desc"), limit(20));
                const querySnapshot = await getDocs(q);

                const realPatients = querySnapshot.docs.map(doc => {
                    const data = doc.data();
                    // Anonymize: Use User ID instead of Real Name
                    const anonymizedId = data.userId ? `User-${data.userId.substr(0, 6).toUpperCase()}` : 'Guest-User';
                    return {
                        id: anonymizedId,
                        userId: data.userId, // Store distinct userId for notes
                        risk: data.riskLevel,
                        timestamp: data.timestamp ? new Date(data.timestamp.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now",
                        notes: data.textInput || "No notes provided.",
                        score: data.score,
                        insights: data.insights || []
                    };
                });

                if (realPatients.length > 0) setPatients(realPatients);

                // 2. Fetch Consultation Count (Count of Notes)
                const notesSnap = await getDocs(collection(db, "notes"));
                // If count is 0, default to 12 just to show something, else show real
                setConsultationCount(notesSnap.size > 0 ? notesSnap.size : 12);

            } catch (err) {
                console.error("Error fetching data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleOpenNote = (patient: any) => {
        setSelectedPatient(patient);
        setNoteContent("");
        setIsNoteOpen(true);
    };

    const handleOpenReport = async (patient: any) => {
        setSelectedPatient(patient);
        setPatientHistory([]); // Reset
        setIsReportOpen(true);

        // Fetch History
        if (patient.userId) {
            try {
                const q = query(
                    collection(db, "screenings"),
                    where("userId", "==", patient.userId),
                    orderBy("timestamp", "desc"),
                    limit(5)
                );
                const snap = await getDocs(q);
                const history = snap.docs.map(doc => ({
                    ...doc.data(),
                    date: doc.data().timestamp ? new Date(doc.data().timestamp.toDate()).toLocaleDateString() : 'N/A'
                }));
                setPatientHistory(history);
            } catch (e) {
                console.error("Error fetching patient history", e);
            }
        }
    };

    const handleSaveNote = async () => {
        if (!selectedPatient || !noteContent) return;
        try {
            // Save to 'notes' collection
            await import("firebase/firestore").then(({ addDoc, collection, serverTimestamp }) => {
                addDoc(collection(db, "notes"), {
                    userId: selectedPatient.userId,
                    therapistName: "Dr. Mentis (Psychiatrist)", // Professional Title
                    content: noteContent,
                    timestamp: serverTimestamp(),
                    patientName: selectedPatient.id
                });
            });
            alert("Prescription sent successfully!");
            setIsNoteOpen(false);
            setConsultationCount(prev => prev + 1); // Increment real-time
        } catch (e) {
            console.error("Error saving note:", e);
            alert("Failed to save note.");
        }
    };

    const filteredPatients = filter === "All" ? patients : patients.filter(p => p.risk === filter);

    return (
        <div className="min-h-[calc(100vh-4rem)] p-4 md:p-8 bg-muted/10">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">Therapist Dashboard</h1>
                        <p className="text-muted-foreground">Monitoring community mental health trends.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" className="gap-2">
                            <FileText className="h-4 w-4" /> Reports
                        </Button>
                        <Button className="gap-2">
                            <Video className="h-4 w-4" /> Start Open Session
                        </Button>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid md:grid-cols-4 gap-4">
                    <StatsCard title="Assigned Users" value={patients.length.toString()} icon={<User className="h-5 w-5" />} />
                    <StatsCard title="High Risk Alerts" value={patients.filter(p => p.risk === "High").length.toString()} icon={<AlertCircle className="h-5 w-5 text-red-500" />} />
                    <StatsCard title="Pending Reviews" value="5" icon={<FileText className="h-5 w-5 text-yellow-500" />} />
                    <StatsCard title="Total Consultations" value={consultationCount.toString()} icon={<Video className="h-5 w-5 text-blue-500" />} />
                </div>

                {/* Patient List */}
                <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b flex flex-col sm:flex-row justify-between items-center gap-4">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" /> Patient Queue
                        </h3>
                        <div className="flex gap-2 items-center">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <input
                                    placeholder="Search ID..."
                                    className="pl-9 pr-4 h-10 rounded-lg border bg-muted/50 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-full sm:w-64"
                                />
                            </div>
                            <select
                                className="h-10 rounded-lg border bg-muted/50 text-sm px-3 focus:outline-none focus:ring-1 focus:ring-primary"
                                onChange={(e) => setFilter(e.target.value)}
                                value={filter}
                            >
                                <option value="All">All Risks</option>
                                <option value="High">High Risk</option>
                                <option value="Moderate">Moderate Risk</option>
                                <option value="Low">Low Risk</option>
                            </select>
                        </div>
                    </div>

                    <div className="divide-y text-right md:text-left">
                        {filteredPatients.map((patient, idx) => (
                            <div key={idx} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-muted/30 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "w-12 h-12 rounded-full flex items-center justify-center font-bold text-white",
                                        patient.risk === "High" ? "bg-red-500" : patient.risk === "Moderate" ? "bg-yellow-500" : "bg-green-500"
                                    )}>
                                        {patient.risk ? patient.risk[0] : "?"}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-left">{patient.id}</h4>
                                        <p className="text-sm text-muted-foreground text-left">Last Check-in: {patient.timestamp}</p>
                                    </div>
                                </div>

                                <div className="flex-1 sm:px-8 w-full">
                                    <p className="text-sm truncate max-w-md bg-muted/50 p-2 rounded text-muted-foreground text-left">
                                        <span className="font-semibold">Note:</span> {patient.notes}
                                        <span className="ml-2 px-2 py-0.5 bg-background rounded border text-xs">Score: {patient.score}</span>
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
                                    <Button size="sm" variant="ghost" onClick={() => handleOpenReport(patient)}>
                                        Reports
                                    </Button>
                                    <Link href={`/video?id=${patient.id}`} className="flex-1 sm:flex-none">
                                        <Button size="sm" className={cn("w-full gap-2", patient.risk === "High" ? "bg-red-600 hover:bg-red-700" : "")}>
                                            <Video className="h-4 w-4" /> Consult
                                        </Button>
                                    </Link>
                                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none" onClick={() => handleOpenNote(patient)}>
                                        <FileText className="h-4 w-4" /> Rx / Note
                                    </Button>
                                </div>
                            </div>
                        ))}
                        {filteredPatients.length === 0 && (
                            <div className="p-8 text-center text-muted-foreground">No patients found matching this filter.</div>
                        )}
                    </div>
                </div>

            </div>

            {/* Note/Prescription Modal */}
            {isNoteOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                    <div className="bg-background rounded-xl p-6 w-full max-w-md space-y-4 shadow-xl border-t-4 border-primary">
                        <div className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            <h3 className="text-lg font-bold">Write Prescription</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">Patient: {selectedPatient?.id} (ID: {selectedPatient?.userId})</p>

                        <textarea
                            className="w-full min-h-[150px] p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm bg-muted/30"
                            placeholder="Rx: Diagnosis, Medication, Advice..."
                            value={noteContent}
                            onChange={(e) => setNoteContent(e.target.value)}
                        />
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => setIsNoteOpen(false)}>Cancel</Button>
                            <Button onClick={handleSaveNote} className="gap-2">
                                <FileText className="h-4 w-4" /> Send Prescription
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Report Modal */}
            {isReportOpen && selectedPatient && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                    <div className="bg-background rounded-xl p-6 w-full max-w-2xl space-y-6 shadow-xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center border-b pb-4">
                            <div>
                                <h3 className="text-xl font-bold">Clinical Report & History</h3>
                                <p className="text-muted-foreground">Patient: {selectedPatient.id}</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => setIsReportOpen(false)}>✕</Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-muted/50 rounded-lg text-center">
                                <p className="text-sm font-medium mb-1">Current Risk</p>
                                <div className={`text-2xl font-bold ${selectedPatient.risk === "High" ? "text-red-500" : "text-green-600"}`}>{selectedPatient.risk}</div>
                            </div>
                            <div className="p-4 bg-muted/50 rounded-lg text-center">
                                <p className="text-sm font-medium mb-1">Latest Score</p>
                                <div className="text-2xl font-bold">{selectedPatient.score}/30</div>
                            </div>
                        </div>

                        {/* History Visualization */}
                        <div className="space-y-3">
                            <h4 className="font-semibold flex items-center gap-2">
                                <Search className="h-4 w-4" /> Stress Level History (Last 5 Sessions)
                            </h4>
                            <div className="bg-card border rounded-lg p-4">
                                {patientHistory.length > 0 ? (
                                    <div className="space-y-3">
                                        {patientHistory.map((record, i) => (
                                            <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0 last:pb-0">
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-muted-foreground">{record.date}</span>
                                                    <span className={`text-xs px-2 py-0.5 rounded-full w-fit mt-1 ${record.riskLevel === 'High' ? 'bg-red-100 text-red-700' :
                                                        record.riskLevel === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                                                            'bg-green-100 text-green-700'
                                                        }`}>
                                                        {record.riskLevel}
                                                    </span>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-bold">{record.score} / 30</div>
                                                    <div className="text-xs text-muted-foreground">Score</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center text-muted-foreground py-4">Loading history or no previous records...</div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h4 className="font-semibold flex items-center gap-2">
                                <FileText className="h-4 w-4" /> Latest Session Insights
                            </h4>
                            <div className="bg-muted/30 p-4 rounded-lg">
                                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                                    {selectedPatient.insights && selectedPatient.insights.length > 0 ? (
                                        selectedPatient.insights.map((insight: string, i: number) => <li key={i}>{insight}</li>)
                                    ) : (
                                        <li>No specific insights recorded.</li>
                                    )}
                                </ul>
                            </div>
                        </div>

                        <div className="flex justify-end pt-2 border-t">
                            <Button className="w-full" onClick={() => setIsReportOpen(false)}>Close Report</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function StatsCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
    return (
        <div className="p-6 rounded-xl bg-card border shadow-sm flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <h2 className="text-2xl font-bold">{value}</h2>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
                {icon}
            </div>
        </div>
    )
}
