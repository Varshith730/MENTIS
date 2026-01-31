"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserCog, Stethoscope, ArrowRight, Activity, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function DemoPage() {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col md:flex-row bg-background">

            {/* Admin Section */}
            <div className="flex-1 flex items-center justify-center p-8 bg-blue-50/50 dark:bg-blue-950/20 border-b md:border-b-0 md:border-r border-border hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors group relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]" />
                <div className="relative z-10 max-w-md text-center space-y-6">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-24 h-24 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                    >
                        <ShieldCheck className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                    </motion.div>
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Admin Dashboard</h2>
                        <p className="text-muted-foreground">Monitor community health trends, analyze aggregate data, and oversee platform usage.</p>
                    </div>
                    <ul className="text-left space-y-2 text-sm text-muted-foreground max-w-xs mx-auto">
                        <li className="flex items-center gap-2"><Activity className="w-4 h-4 text-blue-500" /> Real-time Analytics</li>
                        <li className="flex items-center gap-2"><Activity className="w-4 h-4 text-blue-500" /> Risk Distribution Charts</li>
                        <li className="flex items-center gap-2"><Activity className="w-4 h-4 text-blue-500" /> Population Heatmaps</li>
                    </ul>
                    <Link href="/dashboard/admin">
                        <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2 mt-4 shadow-lg shadow-blue-500/20">
                            Launch Admin Demo <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Therapist Section */}
            <div className="flex-1 flex items-center justify-center p-8 bg-purple-50/50 dark:bg-purple-950/20 hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors group relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]" />
                <div className="relative z-10 max-w-md text-center space-y-6">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="w-24 h-24 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                    >
                        <Stethoscope className="w-12 h-12 text-purple-600 dark:text-purple-400" />
                    </motion.div>
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Therapist Dashboard</h2>
                        <p className="text-muted-foreground">Manage patient queue, review high-risk alerts, and conduct video consultations.</p>
                    </div>
                    <ul className="text-left space-y-2 text-sm text-muted-foreground max-w-xs mx-auto">
                        <li className="flex items-center gap-2"><UserCog className="w-4 h-4 text-purple-500" /> Patient Queue Management</li>
                        <li className="flex items-center gap-2"><UserCog className="w-4 h-4 text-purple-500" /> High-Risk Alerts</li>
                        <li className="flex items-center gap-2"><UserCog className="w-4 h-4 text-purple-500" /> Secure Video Consults</li>
                    </ul>
                    <Link href="/dashboard/therapist">
                        <Button size="lg" className="w-full bg-purple-600 hover:bg-purple-700 text-white gap-2 mt-4 shadow-lg shadow-purple-500/20">
                            Launch Therapist Demo <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Link>
                </div>
            </div>

        </div>
    );
}
