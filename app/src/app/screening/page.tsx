"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/auth-context";

// Question Sets by Age Group
const QUESTIONS_TEEN = [ // 13-19
    { id: 1, category: "Academic Stress", text: "I feel overwhelmed by my schoolwork or exams." },
    { id: 2, category: "Peer Pressure", text: "I worry about what others think of me." },
    { id: 3, category: "Mood", text: "I feel misunderstood by my parents or friends." },
    { id: 4, category: "Future Anxiety", text: "I am anxious about my future career or college." },
    { id: 5, category: "Social Media", text: "I feel bad about myself after using social media." },
    { id: 6, category: "Sleep", text: "I stay up late and find it hard to wake up." },
    { id: 7, category: "Isolation", text: "I prefer staying in my room rather than going out." },
    { id: 8, category: "Irritability", text: "I get easily annoyed or angry." },
    { id: 9, category: "Motivation", text: "I have lost interest in hobbies I used to enjoy." },
    { id: 10, category: "Body Image", text: "I worry excessively about how I look." },
];

const QUESTIONS_ADULT = [ // 20-59 (Existing Default)
    { id: 1, category: "Stress", text: "I found it hard to wind down." },
    { id: 2, category: "Anxiety", text: "I was aware of dryness of my mouth." },
    { id: 3, category: "Mood", text: "I couldn't seem to experience any positive feeling at all." },
    { id: 4, category: "Anxiety", text: "I experienced breathing difficulty (e.g. excessively rapid breathing)." },
    { id: 5, category: "Stress", text: "I found it difficult to work up the initiative to do things." },
    { id: 6, category: "Stress", text: "I tended to over-react to situations." },
    { id: 7, category: "Anxiety", text: "I experienced trembling (e.g. in the hands)." },
    { id: 8, category: "Stress", text: "I felt that I was using a lot of nervous energy." },
    { id: 9, category: "Anxiety", text: "I was worried about situations in which I might panic and make a fool of myself." },
    { id: 10, category: "Mood", text: "I felt that I had nothing to look forward to." },
];

const QUESTIONS_SENIOR = [ // 60+
    { id: 1, category: "Isolation", text: "I feel lonely or isolated from my family/friends." },
    { id: 2, category: "Health Anxiety", text: "I worry excessively about my health or physical condition." },
    { id: 3, category: "Memory", text: "I get frustrated when I forget things." },
    { id: 4, category: "Purpose", text: "I feel like I am no longer useful or needed." },
    { id: 5, category: "Sleep", text: "I have trouble sleeping through the night." },
    { id: 6, category: "Mood", text: "I feel sad or empty more often than not." },
    { id: 7, category: "Independence", text: "I worry about losing my independence." },
    { id: 8, category: "Grief", text: "I struggle with the loss of loved ones." },
    { id: 9, category: "Energy", text: "I feel too tired to do simple daily tasks." },
    { id: 10, category: "Social", text: "I have stopped attending social gatherings." },
];

const OPTIONS = [
    { value: 0, label: "Did not apply to me at all" },
    { value: 1, label: "Applied to me to some degree" },
    { value: 2, label: "Applied to me a considerable degree" },
    { value: 3, label: "Applied to me very much or most of the time" },
];

export default function ScreeningPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [questions, setQuestions] = useState(QUESTIONS_ADULT);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number>>({});

    // Set Questions based on Age
    useEffect(() => {
        if (user && user.age) {
            if (user.age < 20) setQuestions(QUESTIONS_TEEN);
            else if (user.age >= 60) setQuestions(QUESTIONS_SENIOR);
            else setQuestions(QUESTIONS_ADULT);
        }
    }, [user]);

    // Use 'questions' state instead of static 'QUESTIONS'
    // ... rest of logic uses 'questions' array

    // (This isn't enough, we need to replace all usages of QUESTIONS with state 'questions')
    // Re-declaring the component logic below to use state.


    const [textInput, setTextInput] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const progress = ((currentStep) / (questions.length + 1)) * 100;

    const handleOptionSelect = (value: number) => {
        setAnswers({ ...answers, [questions[currentStep].id]: value });
        setTimeout(() => {
            if (currentStep < questions.length) {
                setCurrentStep(c => c + 1);
            }
        }, 250);
    };

    const handleNext = () => {
        if (currentStep < questions.length) {
            setCurrentStep(c => c + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(c => c - 1);
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        // Simulate AI processing delay
        localStorage.setItem("eswasthi_screening_answers", JSON.stringify(answers));
        localStorage.setItem("eswasthi_screening_text", textInput);

        setTimeout(() => {
            router.push("/screening/result");
        }, 2000);
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4 bg-muted/10">
            <div className="w-full max-w-2xl">

                {/* Progress Bar */}
                <div className="mb-8 space-y-2">
                    <div className="flex justify-between text-sm font-medium text-muted-foreground">
                        <span>Question {Math.min(currentStep + 1, questions.length + 1)} of {questions.length + 1}</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 w-full bg-secondary/20 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>

                <div className="bg-card border rounded-2xl shadow-sm p-6 md:p-10 min-h-[400px] flex flex-col justify-between relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        {currentStep < questions.length ? (
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
                                    {questions[currentStep].category}
                                </span>
                                <h2 className="text-2xl font-medium leading-relaxed">
                                    {questions[currentStep].text}
                                </h2>

                                <div className="grid gap-3 pt-4">
                                    {OPTIONS.map((option) => (
                                        <button
                                            key={option.value}
                                            onClick={() => handleOptionSelect(option.value)}
                                            className={`text-left p-4 rounded-xl border transition-all hover:bg-muted/50 ${answers[questions[currentStep].id] === option.value
                                                ? "border-primary bg-primary/5 ring-1 ring-primary"
                                                : "border-input"
                                                }`}
                                        >
                                            <div className="font-medium">{option.label}</div>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="text-input"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-medium leading-relaxed">
                                    How are you feeling right now? (Optional)
                                </h2>
                                <p className="text-muted-foreground">
                                    Describe your current emotions or any specific events affecting you. Our AI considers this for a more accurate assessment.
                                </p>
                                <textarea
                                    className="w-full min-h-[150px] p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary focus:outline-none resize-none"
                                    placeholder="I feel..."
                                    value={textInput}
                                    onChange={(e) => setTextInput(e.target.value)}
                                />
                                <Button
                                    className="w-full h-12 text-lg gap-2"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Analyzing..." : "Submit Assessment"}
                                    {!isSubmitting && <CheckCircle2 className="h-5 w-5" />}
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex justify-between mt-8 pt-4 border-t">
                        <Button variant="ghost" onClick={handleBack} disabled={currentStep === 0 || isSubmitting}>
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                        {currentStep < questions.length && (
                            <Button variant="ghost" onClick={handleNext} disabled={answers[questions[currentStep].id] === undefined}>
                                Next <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
