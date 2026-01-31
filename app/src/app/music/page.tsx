"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, SkipForward, SkipBack, Music as MusicIcon, Heart, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Using real placeholder MP3s for demonstration
const TRACKS = [
    { id: 1, title: "Deep Focus", artist: "Mindful", category: "Focus", duration: "10:00", url: "/music/focus.mpeg" },
    { id: 2, title: "Anxiety Relief", artist: "Calm", category: "Calm", duration: "15:00", url: "/music/anxiety.mpeg" },
    { id: 3, title: "Nature Sounds", artist: "Nature", category: "Nature", duration: "12:00", url: "/music/nature.mpeg" },
    { id: 4, title: "Sleep Aid (Binaural)", artist: "Wellness", category: "Sleep", duration: "20:00", url: "/music/binuaral.mpeg" },
    { id: 5, title: "Motivational Speech", artist: "Daily", category: "Motivation", duration: "5:00", url: "/music/motivational.mpeg" },
    { id: 6, title: "Spiritual Healing", artist: "Divine", category: "Spiritual", duration: "8:00", url: "/music/krishna.mp3" },
];

const CATEGORIES = ["All", "Calm", "Focus", "Sleep", "Motivation", "Nature", "Spiritual"];

export default function MusicPage() {
    const [currentTrack, setCurrentTrack] = useState(TRACKS[0]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [filter, setFilter] = useState("All");
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const filteredTracks = filter === "All" ? TRACKS : TRACKS.filter(t => t.category === filter);

    useEffect(() => {
        // Initialize audio
        audioRef.current = new Audio(currentTrack.url);
        audioRef.current.loop = true;

        // Cleanup
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            if (audioRef.current.src !== currentTrack.url) {
                audioRef.current.src = currentTrack.url;
                audioRef.current.load();
            }

            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Playback error:", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [currentTrack, isPlaying]);

    const handlePlay = (track: typeof TRACKS[0]) => {
        if (currentTrack.id === track.id) {
            setIsPlaying(!isPlaying);
        } else {
            setCurrentTrack(track);
            setIsPlaying(true);
        }
    };

    const handleNext = () => {
        const currentIndex = TRACKS.findIndex(t => t.id === currentTrack.id);
        const nextTrack = TRACKS[(currentIndex + 1) % TRACKS.length];
        setCurrentTrack(nextTrack);
    };

    const handlePrev = () => {
        const currentIndex = TRACKS.findIndex(t => t.id === currentTrack.id);
        const prevTrack = TRACKS[(currentIndex - 1 + TRACKS.length) % TRACKS.length];
        setCurrentTrack(prevTrack);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-background flex flex-col md:flex-row">

            {/* Sidebar List */}
            <div className="w-full md:w-1/3 border-r bg-muted/10 p-4 overflow-y-auto max-h-[calc(100vh-4rem)]">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <MusicIcon className="h-5 w-5 text-primary" /> Music Therapy
                </h2>

                <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={cn(
                                "px-3 py-1 rounded-full text-xs font-medium border transition-colors whitespace-nowrap",
                                filter === cat ? "bg-primary text-primary-foreground border-primary" : "bg-background hover:bg-muted"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="space-y-2">
                    {filteredTracks.map(track => (
                        <div
                            key={track.id}
                            onClick={() => handlePlay(track)}
                            className={cn(
                                "flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors group",
                                currentTrack.id === track.id ? "bg-primary/10 border-primary/20" : "hover:bg-muted"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center",
                                    currentTrack.id === track.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                )}>
                                    {currentTrack.id === track.id && isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                </div>
                                <div>
                                    <p className={cn("font-medium text-sm", currentTrack.id === track.id && "text-primary")}>{track.title}</p>
                                    <p className="text-xs text-muted-foreground">{track.artist}</p>
                                </div>
                            </div>
                            <span className="text-xs text-muted-foreground">{track.duration}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Player View */}
            <div className="flex-1 p-8 flex flex-col items-center justify-center bg-gradient-to-br from-background to-secondary/5 relative overflow-hidden">
                {/* Animated Background Blob */}
                <div className={`absolute w-96 h-96 rounded-full bg-primary/5 blur-3xl transition-transform duration-[10s] ${isPlaying ? "scale-150 animate-pulse" : "scale-100"}`} />

                <div className="w-full max-w-md space-y-8 relative z-10 text-center">
                    <div className={cn("w-64 h-64 mx-auto rounded-3xl bg-gradient-to-tr from-primary to-accent shadow-2xl flex items-center justify-center transition-transform duration-700", isPlaying ? "rotate-3 scale-105" : "")}>
                        <MusicIcon className="h-24 w-24 text-white opacity-80" />
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold">{currentTrack.title}</h1>
                        <p className="text-lg text-muted-foreground">{currentTrack.artist}</p>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-6">
                        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full" onClick={handlePrev}>
                            <SkipBack className="h-6 w-6" />
                        </Button>
                        <Button
                            size="icon"
                            className="h-16 w-16 rounded-full shadow-lg hover:scale-105 transition-transform"
                            onClick={() => setIsPlaying(!isPlaying)}
                        >
                            {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                        </Button>
                        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full" onClick={handleNext}>
                            <SkipForward className="h-6 w-6" />
                        </Button>
                    </div>

                    {/* Volume/Progress Simulation */}
                    <div className="flex items-center gap-4 text-muted-foreground">
                        <Volume2 className="h-4 w-4" />
                        <div className="h-1 flex-1 bg-secondary/20 rounded-full overflow-hidden">
                            <div className="h-full w-2/3 bg-primary rounded-full animate-pulse" />
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}
