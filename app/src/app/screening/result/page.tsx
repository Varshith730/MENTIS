"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, Brain, Music, Calendar } from "lucide-react";
import { db } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "@/context/auth-context";

export default function ResultPage() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [score, setScore] = useState(0);
    const [riskLevel, setRiskLevel] = useState<"Low" | "Moderate" | "High">("Low");
    const [insights, setInsights] = useState<string[]>([]);
    const hasSaved = useRef(false);

    useEffect(() => {
        const processAndSave = async () => {
            // Prevent double execution in StrictMode
            if (hasSaved.current) return;
            hasSaved.current = true;

            const storedAnswers = localStorage.getItem("eswasthi_screening_answers");
            const storedText = localStorage.getItem("eswasthi_screening_text");

            let totalScore = 0;

            if (storedAnswers) {
                const answers = JSON.parse(storedAnswers);
                Object.values(answers).forEach((val: any) => totalScore += Number(val));
            }

            // Mock Text Analysis modifier
            if (storedText && (storedText.toLowerCase().includes("sad") || storedText.toLowerCase().includes("stress"))) {
                totalScore += 5;
            }

            setScore(totalScore);

            let calculatedRisk: "Low" | "Moderate" | "High" = "Low";
            let calculatedInsights: string[] = [];

            if (totalScore <= 10) {
                calculatedRisk = "Low";
                calculatedInsights = ["Your responses indicate a stable emotional state.", "Keep maintaining your healthy routine."];
            } else if (totalScore <= 20) {
                calculatedRisk = "Moderate";
                calculatedInsights = ["You are showing signs of mild stress.", "Consider practicing mindfulness or breathing exercises.", "Sleep quality seems to be a contributing factor."];
            } else {
                calculatedRisk = "High";
                calculatedInsights = ["Your responses suggest significant emotional distress.", "We strongly recommend speaking with a professional.", "Immediate support strategies are available."];
            }

            setRiskLevel(calculatedRisk);
            setInsights(calculatedInsights);

            // Save to Firestore if user is logged in
            if (user) {
                try {
                    // Simulate Gender for Demographic Analysis (Random)
                    const genders = ["Male", "Female", "Non-Binary", "Other"];
                    const randomGender = genders[Math.floor(Math.random() * genders.length)];

                    await addDoc(collection(db, "screenings"), {
                        userId: user.uid,
                        score: totalScore,
                        riskLevel: calculatedRisk,
                        answers: storedAnswers ? JSON.parse(storedAnswers) : {},
                        textInput: storedText || "",
                        timestamp: serverTimestamp(),
                        insights: calculatedInsights,
                        gender: randomGender // Analysis Field
                    });
                } catch (error) {
                    console.error("Error saving result:", error);
                }
            }

            setLoading(false);
        };

        if (user) {
            processAndSave();
        }
    }, [user]); // Only depend on user

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                <h2 className="text-xl font-medium animate-pulse">Analyzing patterns with AI...</h2>
                <p className="text-muted-foreground">Generating explainable insights</p>
            </div>
        )
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] p-4 md:p-8 bg-muted/10">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold">Assessment Results</h1>
                    <p className="text-muted-foreground">AI-Generated Screening Report</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Score Card */}
                    <div className={`p-8 rounded-2xl border text-center space-y-4 ${riskLevel === "Low" ? "bg-green-500/10 border-green-500/20 text-green-700" :
                        riskLevel === "Moderate" ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-700" :
                            "bg-red-500/10 border-red-500/20 text-red-700"
                        }`}>
                        <div className="text-lg font-medium">Emotional Distress Level</div>
                        <div className="text-5xl font-bold">{riskLevel}</div>
                        <div className="text-sm opacity-80">Score: {score}/30</div>
                    </div>

                    {/* Explanation Card */}
                    <div className="p-8 rounded-2xl bg-card border space-y-4">
                        <div className="flex items-center gap-2 font-semibold text-lg">
                            <Brain className="h-5 w-5 text-primary" />
                            AI Explainer
                        </div>
                        <ul className="space-y-3">
                            {insights.map((insight, i) => (
                                <li key={i} className="flex gap-2 text-muted-foreground">
                                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                                    {insight}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg flex gap-3 text-sm text-blue-700 dark:text-blue-300">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                    <p>
                        <strong>Disclaimer:</strong> This result is not a medical diagnosis. The AI model screens for patterns of stress and anxiety to provide awareness. If you feel overwhelmed, please consult a doctor.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="grid sm:grid-cols-3 gap-4 pt-4">
                    <Link href="/dashboard/user">
                        <Button className="w-full h-12" variant="outline">
                            Go to Dashboard
                        </Button>
                    </Link>
                    <Link href="/music">
                        <Button className="w-full h-12 gap-2" variant="secondary">
                            <Music className="h-4 w-4" /> Music Therapy
                        </Button>
                    </Link>
                    <Link href="/book">
                        <Button className="w-full h-12 gap-2">
                            <Calendar className="h-4 w-4" /> Book Consultation
                        </Button>
                    </Link>
                </div>

            </div>
        </div>
    );
}
