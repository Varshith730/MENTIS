"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Heart, Shield, Users, ArrowRight } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="py-20 px-6 text-center bg-primary/5">
                <div className="max-w-3xl mx-auto space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        <BrainCircuit className="h-4 w-4" />
                        <span>Hackathon Project 2024</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                        Reimagining <span className="text-primary">Mental Healthcare</span> Access
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        Project <strong>e-Swasthi</strong> is an AI-powered platform designed to bridge the gap between initial screening and professional care, making mental health support accessible, stigma-free, and immediate.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">Our Mission</h2>
                        <p className="text-muted-foreground text-lg">
                            Mental health issues often go undetected due to lack of awareness or fear of judgment. Our goal is to provide a <span className="text-foreground font-semibold">safe, anonymous first step</span>.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg h-fit">
                                    <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Privacy First</h3>
                                    <p className="text-sm text-muted-foreground">Screenings are anonymous. You own your data.</p>
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg h-fit">
                                    <BrainCircuit className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">AI-Driven Insights</h3>
                                    <p className="text-sm text-muted-foreground">Smart analysis of your responses to suggest personalized care paths.</p>
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg h-fit">
                                    <Heart className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Holistic Support</h3>
                                    <p className="text-sm text-muted-foreground">From music therapy to professional consultations.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-muted/50 rounded-3xl p-8 border border-border/50 text-center">
                        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mb-6">
                            <Users className="h-16 w-16 text-primary/50" />
                        </div>
                        <p className="italic text-muted-foreground">"Early detection is the key to effective intervention."</p>
                    </div>
                </div>
            </section>

            {/* Team / Context */}
            <section className="py-20 bg-muted/20 border-y">
                <div className="max-w-4xl mx-auto text-center space-y-8 px-6">
                    <h2 className="text-3xl font-bold">Built for Impact</h2>
                    <p className="text-muted-foreground">
                        Developed as a prototype to demonstrate how modern web technologies (Next.js, AI, Real-time Data) can solve critical healthcare challenges.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link href="/screening">
                            <Button size="lg" className="gap-2">
                                Try Screening <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="/privacy">
                            <Button variant="outline" size="lg">Read Our Ethics</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
