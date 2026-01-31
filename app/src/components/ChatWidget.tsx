"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { X, Send, MessageCircle, Heart, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
    id: number;
    text: string;
    sender: "user" | "bot";
    type?: "text" | "exercise";
}

export function ChatWidget({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hi there! I'm Mentis Mate. I'm here to listen. How are you feeling today?", sender: "bot" }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [exerciseActive, setExerciseActive] = useState(false);
    const [breathText, setBreathText] = useState("");

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: "user" as const };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Mock AI Logic
        setTimeout(() => {
            const lowerInput = userMsg.text.toLowerCase();
            let responseText = "";

            if (lowerInput.includes("anx") || lowerInput.includes("worr") || lowerInput.includes("panic")) {
                responseText = "I hear you. Anxiety can be really overwhelming. You're safe here. Would you like to try a quick breathing exercise with me?";
            } else if (lowerInput.includes("sad") || lowerInput.includes("depres") || lowerInput.includes("alone") || lowerInput.includes("lone")) {
                responseText = "I'm really glad you shared this. Feeling like that is heavy. I'm here for you. Do you want to talk more about what's causing it?";
            } else if (lowerInput.includes("stress") || lowerInput.includes("tired") || lowerInput.includes("overwhelm")) {
                responseText = "It sounds like you're carrying a lot right now. Remember to be gentle with yourself. Shall we take a moment to pause?";
            } else if (lowerInput.includes("yes") || lowerInput.includes("sure") || lowerInput.includes("ok") || lowerInput.includes("exercise")) {
                if (messages.length > 1 && messages[messages.length - 2].text.includes("exercise")) {
                    startBreathingExercise();
                    return;
                }
                responseText = "I'm listening. Tell me more.";
            } else if (lowerInput.includes("breath") || lowerInput.includes("exercise")) {
                startBreathingExercise();
                return;
            } else {
                responseText = "Thank you for sharing. I'm listening. How long have you been feeling this way?";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: "bot" }]);
            setIsTyping(false);
        }, 1500);
    };

    const startBreathingExercise = () => {
        setIsTyping(false);
        setExerciseActive(true);
        setMessages(prev => [...prev, { id: Date.now() + 1, text: "Okay, let's breathe together. Follow the circle.", sender: "bot", type: "exercise" }]);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className="fixed bottom-4 right-4 md:bottom-8 md:right-8 w-[90vw] md:w-[350px] h-[500px] bg-background border rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-4 bg-primary text-primary-foreground flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Heart className="h-5 w-5 fill-current" />
                            <div>
                                <h3 className="font-semibold">Mentis Mate</h3>
                                <p className="text-xs opacity-90">Always here to listen</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={onClose} className="text-primary-foreground hover:bg-primary/20">
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20" ref={scrollRef}>
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                                <div
                                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === "user"
                                            ? "bg-primary text-primary-foreground rounded-br-none"
                                            : "bg-card border rounded-bl-none shadow-sm"
                                        }`}
                                >
                                    {msg.text}
                                    {msg.type === "exercise" && (
                                        <div className="mt-3 p-4 bg-background/50 rounded-xl flex flex-col items-center justify-center gap-2 min-h-[100px]">
                                            <div className="relative flex items-center justify-center">
                                                <span className="h-4 w-4 bg-blue-500 rounded-full animate-ping absolute opacity-75"></span>
                                                <span className="h-3 w-3 bg-blue-500 rounded-full"></span>
                                            </div>
                                            <p className="text-xs font-medium text-muted-foreground animate-pulse">Breathe In... Breathe Out...</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-card border p-3 rounded-2xl rounded-bl-none shadow-sm flex gap-1">
                                    <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                    <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                    <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="p-3 border-t bg-background flex gap-2">
                        <input
                            className="flex-1 bg-muted/50 rounded-full px-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                            placeholder="Type your feelings..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <Button size="icon" className="rounded-full h-10 w-10" onClick={handleSend} disabled={!input.trim()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
