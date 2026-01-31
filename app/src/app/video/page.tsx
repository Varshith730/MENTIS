"use client";

import { useState, Suspense, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff, MessageSquare, ShieldCheck, User, Send } from "lucide-react";

function VideoPageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const patientId = searchParams.get("id") || "Guest User";

    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);
    const [showConsent, setShowConsent] = useState(true);
    const [connected, setConnected] = useState(false);
    const [showChat, setShowChat] = useState(false);

    // Mock functionality for local video (in a real app, use WebRTC streams)
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (!showConsent && cameraOn) {
            navigator.mediaDevices.getUserMedia({ video: true, audio: true })
                .then(stream => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                })
                .catch(err => console.error("Error accessing media devices:", err));
        } else if (!cameraOn && videoRef.current) {
            const stream = videoRef.current.srcObject as MediaStream;
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            videoRef.current.srcObject = null;
        }

        // Simulate connection delay
        if (!showConsent) {
            const timer = setTimeout(() => setConnected(true), 2000);
            return () => clearTimeout(timer);
        }
    }, [showConsent, cameraOn]);

    if (showConsent) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
                <div className="max-w-md space-y-6 text-center">
                    <ShieldCheck className="w-16 h-16 text-green-500 mx-auto" />
                    <h1 className="text-2xl font-bold">Secure Video Consulation</h1>
                    <p className="text-gray-400">
                        You are about to join a secure, end-to-end encrypted video session with <strong>{patientId}</strong>.
                        No session data is recorded.
                    </p>
                    <Button className="w-full h-12 text-lg" onClick={() => setShowConsent(false)}>
                        Join Session
                    </Button>
                    <Button variant="ghost" className="w-full text-gray-400" onClick={() => router.back()}>
                        Cancel
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="h-screen bg-black flex flex-col relative overflow-hidden text-white">

            {/* Header overlay */}
            <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-10 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${connected ? "bg-green-500 animate-pulse" : "bg-yellow-500"}`} />
                    <span className="font-mono text-sm tracking-widest">{connected ? "ENCRYPTED // LIVE" : "CONNECTING..."}</span>
                </div>
                <div className="bg-black/40 backdrop-blur px-4 py-1 rounded-full text-sm font-medium">
                    Connected with: {patientId}
                </div>
            </div>

            {/* Main Video Area (Remote - Simulated) */}
            <div className="flex-1 bg-gray-900 flex items-center justify-center relative">
                {connected ? (
                    <div className="text-center space-y-4">
                        <div className="w-32 h-32 bg-gray-800 rounded-full mx-auto flex items-center justify-center animate-pulse">
                            <User className="w-16 h-16 text-gray-600" />
                        </div>
                        <p className="opacity-70">Patient Camera Off (Simulated)</p>
                    </div>
                ) : (
                    <div className="text-center space-y-4 opacity-50">
                        <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />
                        <p>Establishing secure handshake...</p>
                    </div>
                )}

                {/* Picture-in-Picture (Local Real Camera) */}
                <div className="absolute top-20 right-4 w-48 h-36 bg-gray-800 rounded-xl border border-white/10 shadow-2xl overflow-hidden flex items-center justify-center z-20">
                    {cameraOn ? (
                        <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
                    ) : (
                        <div className="flex flex-col items-center gap-2">
                            <VideoOff className="w-8 h-8 text-gray-500" />
                            <p className="text-xs text-gray-500">Camera Off</p>
                        </div>
                    )}
                </div>

                {/* Chat Overlay */}
                {showChat && (
                    <div className="absolute top-20 left-4 bottom-32 w-80 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col overflow-hidden animate-in slide-in-from-left-10">
                        <div className="p-4 border-b border-white/10 font-bold bg-white/5">Session Chat</div>
                        <div className="flex-1 p-4 overflow-y-auto space-y-4">
                            <div className="bg-blue-600/20 p-3 rounded-lg rounded-tl-none self-start mr-8">
                                <p className="text-sm">Hello using e-Swasthi system.</p>
                            </div>
                        </div>
                        <div className="p-4 border-t border-white/10 flex gap-2">
                            <input className="flex-1 bg-transparent border border-white/20 rounded-full px-4 text-sm focus:outline-none focus:border-white/50" placeholder="Type a message..." />
                            <Button size="icon" variant="ghost" className="rounded-full"><Send className="w-4 h-4" /></Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Controls Bar */}
            <div className="p-8 bg-black/80 backdrop-blur-sm flex items-center justify-center gap-6 z-30">
                <Button
                    size="icon"
                    variant={micOn ? "secondary" : "destructive"}
                    className="h-14 w-14 rounded-full"
                    onClick={() => setMicOn(!micOn)}
                >
                    {micOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
                </Button>

                <Button
                    size="icon"
                    variant={cameraOn ? "secondary" : "destructive"}
                    className="h-14 w-14 rounded-full"
                    onClick={() => setCameraOn(!cameraOn)}
                >
                    {cameraOn ? <VideoIcon className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                </Button>

                <Button
                    size="icon"
                    className="h-14 w-14 rounded-full bg-red-600 hover:bg-red-700 text-white"
                    onClick={() => router.back()}
                >
                    <PhoneOff className="h-6 w-6" />
                </Button>

                <Button
                    size="icon"
                    variant={showChat ? "secondary" : "outline"}
                    className="h-14 w-14 rounded-full border-white/20 hover:bg-white/10"
                    onClick={() => setShowChat(!showChat)}
                >
                    <MessageSquare className="h-6 w-6" />
                </Button>
            </div>

        </div>
    );
}

export default function VideoPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Initializing secure channel...</div>}>
            <VideoPageContent />
        </Suspense>
    )
}
