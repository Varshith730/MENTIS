"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Lock, ArrowRight, UserCheck } from "lucide-react";

export default function ConsentPage() {
    const router = useRouter();
    const [agreed, setAgreed] = useState(false);

    const handleContinue = () => {
        if (agreed) {
            router.push("/screening");
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-muted/10">
            <div className="w-full max-w-2xl bg-card border rounded-2xl shadow-sm p-6 md:p-10 space-y-8">

                <div className="text-center space-y-2">
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <ShieldAlert className="h-8 w-8 text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">Privacy & Ethics Consent</h1>
                    <p className="text-muted-foreground">Please review the following before continuing.</p>
                </div>

                <div className="space-y-6">
                    <ConsentItem
                        icon={<ShieldAlert className="h-6 w-6 text-yellow-500" />}
                        title="Non-Medical Tool"
                        description="This system uses AI for awareness and screening only. It does NOT provide a medical diagnosis or treatment."
                    />
                    <ConsentItem
                        icon={<Lock className="h-6 w-6 text-green-500" />}
                        title="Privacy First"
                        description="No personal identifiers (PII) are stored. Your data is used solely for this session's analysis."
                    />
                    <ConsentItem
                        icon={<UserCheck className="h-6 w-6 text-blue-500" />}
                        title="Human Oversight"
                        description="Critical alerts may be flagged for therapist review, but your identity remains protected."
                    />
                </div>

                <div className="pt-6 border-t">
                    <label className="flex items-start gap-3 cursor-pointer p-4 rounded-lg hover:bg-muted/50 transition-colors">
                        <input
                            type="checkbox"
                            className="mt-1 h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                        />
                        <div className="space-y-1">
                            <span className="font-medium">I understand and agree</span>
                            <p className="text-sm text-muted-foreground">
                                I acknowledge that this is a screening tool and consent to the processing of my anonymized responses.
                            </p>
                        </div>
                    </label>
                </div>

                <Button
                    onClick={handleContinue}
                    disabled={!agreed}
                    className="w-full h-12 text-lg"
                >
                    Begin Screening <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

            </div>
        </div>
    );
}

function ConsentItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 mt-1">{icon}</div>
            <div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
        </div>
    )
}
