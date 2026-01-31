"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/firebase";
import { onAuthStateChanged, signOut, User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export type UserRole = "USER" | "THERAPIST" | "ADMIN";

interface UserData {
    uid: string;
    email: string | null;
    role: UserRole;
    name?: string;
    age?: number;
}

interface AuthContextType {
    user: UserData | null;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setIsLoading(true);
            if (currentUser) {
                // Fetch additional user data (role) from Firestore
                try {
                    const userDoc = await getDoc(doc(db, "users", currentUser.uid));
                    if (userDoc.exists()) {
                        const data = userDoc.data();
                        setUser({
                            uid: currentUser.uid,
                            email: currentUser.email,
                            role: data.role || "USER", // Default to USER if no role found
                            name: data.name || currentUser.displayName || "User",
                            age: data.age // Fetch age
                        });
                    } else {
                        // If user has no Firestore doc, assume default USER role (or handle registration flow)
                        setUser({
                            uid: currentUser.uid,
                            email: currentUser.email,
                            role: "USER",
                            name: currentUser.displayName || "User"
                        });
                    }
                } catch (error) {
                    console.error("Error fetching user role:", error);
                    setUser({
                        uid: currentUser.uid,
                        email: currentUser.email,
                        role: "USER",
                        name: "User"
                    });
                }
            } else {
                setUser(null);
            }
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const logout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            router.push("/");
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
