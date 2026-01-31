"use client";

import { AlertTriangle, Lock, Eye, FileText, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-background py-10 px-6">
            <div className="max-w-3xl mx-auto space-y-12">

                {/* Header */}
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold">Privacy & Ethics Policy</h1>
                    <p className="text-xl text-muted-foreground">
                        We believe mental health support requires absolute trust. Here is how we handle your data and the ethical standards we adhere to.
                    </p>
                    <div className="text-sm text-muted-foreground pt-2">Last Updated: October 2024</div>
                </div>

                {/* Core Principles */}
                <section className="space-y-6">
                    <div className="flex items-start gap-4 p-6 bg-card border rounded-xl shadow-sm">
                        <Lock className="h-8 w-8 text-primary mt-1" />
                        <div>
                            <h2 className="text-xl font-semibold mb-2">1. Data Minimization</h2>
                            <p className="text-muted-foreground">
                                We only collect what is necessary. For the public screening tool, no personally identifiable information (PII) is mandatory. If you choose to create an account, your data is encrypted.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-6 bg-card border rounded-xl shadow-sm">
                        <Eye className="h-8 w-8 text-primary mt-1" />
                        <div>
                            <h2 className="text-xl font-semibold mb-2">2. Transparency</h2>
                            <p className="text-muted-foreground">
                                You will always know when you are interacting with an AI versus a human. All automated insights are clearly labeled as "AI-Generated".
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-6 bg-card border rounded-xl shadow-sm">
                        <Server className="h-8 w-8 text-primary mt-1" />
                        <div>
                            <h2 className="text-xl font-semibold mb-2">3. Storage & Security</h2>
                            <p className="text-muted-foreground">
                                User data is stored in secure Firestore databases with strict security rules. Regional analysis data is aggregated and anonymized to prevent individual tracking.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Disclaimer / Ethics */}
                <section className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 p-8 rounded-2xl space-y-4">
                    <div className="flex items-center gap-3 text-amber-600 dark:text-amber-500">
                        <AlertTriangle className="h-6 w-6" />
                        <h2 className="text-xl font-bold">Medical Disclaimer</h2>
                    </div>
                    <p className="text-foreground/80 leading-relaxed">
                        <strong>Project e-Swasthi is not a replacement for professional medical advice, diagnosis, or treatment.</strong>
                    </p>
                    <p className="text-foreground/80 leading-relaxed">
                        The AI models used for screening are designed to identify <em>patterns</em> based on common psychological frameworks (like PHQ-9 or GAD-7), but they cannot diagnose. Scores are indicative only.
                    </p>
                    <p className="font-medium mt-4">
                        If you are in crisis or having thoughts of self-harm, please contact local emergency services immediately.
                    </p>
                </section>

                {/* Contact */}
                <section className="space-y-4 pt-8 border-t">
                    <h2 className="text-2xl font-bold">Contact Us</h2>
                    <p className="text-muted-foreground">
                        For questions regarding this policy or to request data deletion, please contact the development team.
                    </p>
                    <Link href="mailto:support@eswasthiproject.com">
                        <Button variant="outline">Contact Support</Button>
                    </Link>
                </section>

            </div>
        </div>
    );
}
