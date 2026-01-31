"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Star, Video, ArrowLeft, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { db } from "@/firebase";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";

interface Therapist {
    id: string;
    name: string;
    specialty: string;
    rating: number;
    reviews: number;
    availability: string;
    image?: string;
}

export default function BookPage() {
    const router = useRouter();
    const [therapists, setTherapists] = useState<Therapist[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTherapists = async () => {
            try {
                // Query users with role 'THERAPIST'
                const q = query(collection(db, "users"), where("role", "==", "THERAPIST"));
                const querySnapshot = await getDocs(q);

                const doctors: Therapist[] = [];
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    doctors.push({
                        id: doc.id,
                        name: data.name || "Unknown Doctor",
                        specialty: data.specialty || data.occupation || "Mental Health Professional",
                        rating: data.rating || 5.0, // Default for now
                        reviews: data.reviews || 0,
                        availability: "Available Now",
                        image: data.photoURL // Optional
                    });
                });

                setTherapists(doctors);
            } catch (error) {
                console.error("Error fetching therapists:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTherapists();
    }, []);

    // Helper to seed default doctors if missing
    const seedDefaultTherapists = async () => {
        setLoading(true);
        try {
            // 1. Dr. Mentis
            await addDoc(collection(db, "users"), {
                name: "Dr. Mentis",
                email: "doctors@mentis.com",
                role: "THERAPIST",
                specialty: "Clinical Psychologist",
                rating: 4.9,
                reviews: 120,
                occupation: "Psychologist"
            });
            // 2. Dr. Rathan
            await addDoc(collection(db, "users"), {
                name: "Dr. Rathan",
                email: "rathan@mentis.com",
                role: "THERAPIST",
                specialty: "Psychiatrist",
                rating: 4.8,
                reviews: 85,
                occupation: "Psychiatrist"
            });
            alert("Default doctors added! Refreshing...");
            window.location.reload();
        } catch (error) {
            console.error("Error seeding doctors:", error);
            alert("Failed to seed doctors.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen bg-muted/10 p-4 md:p-8">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex items-center gap-4">
                    <Link href="/screening/result">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">Book a Consultation</h1>
                        <p className="text-muted-foreground">Connect with licensed professionals for personalized support.</p>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-muted-foreground">Finding specialists...</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && therapists.length === 0 && (
                    <div className="text-center py-12 p-8 border border-dashed rounded-xl bg-card">
                        <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <User className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">No Doctors Available</h3>
                        <p className="text-muted-foreground max-w-md mx-auto">
                            There are currently no registered therapists in our directory. Please check back later or contact support.
                        </p>
                        <Button variant="outline" onClick={seedDefaultTherapists} className="mt-4">
                            Seed Default Doctors (Admin)
                        </Button>
                    </div>
                )}

                {/* Therapist List */}
                <div className="grid gap-4">
                    {therapists.map((therapist) => (
                        <div key={therapist.id} className="bg-card border rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm hover:shadow-md transition-shadow">

                            {/* Avatar */}
                            <div className="h-24 w-24 rounded-full bg-primary/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
                                {therapist.image ? (
                                    <img src={therapist.image} alt={therapist.name} className="h-full w-full object-cover" />
                                ) : (
                                    <User className="h-10 w-10 text-primary/50" />
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 text-center md:text-left space-y-2">
                                <div className="flex flex-col md:flex-row items-center gap-2 justify-between">
                                    <h3 className="text-xl font-semibold">{therapist.name}</h3>
                                    <div className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full text-sm font-medium">
                                        <Star className="h-3 w-3 fill-current" />
                                        {therapist.rating} ({therapist.reviews} reviews)
                                    </div>
                                </div>
                                <p className="text-primary font-medium">{therapist.specialty}</p>
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" />
                                        {therapist.availability}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Video className="h-4 w-4" />
                                        Video Consultation
                                    </div>
                                </div>
                            </div>

                            {/* Action */}
                            <div className="flex-shrink-0">
                                <Link href="/video">
                                    <Button size="default" className="gap-2 px-6 whitespace-nowrap">
                                        Connect Now <Video className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
