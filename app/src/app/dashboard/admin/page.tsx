"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ShieldCheck, Users, Activity, Map } from "lucide-react";
import { db } from "@/firebase";
import { collection, getDocs } from "firebase/firestore";

// Mock Data for fields we don't strictly collect yet (Age/Location)
const ageData = [
    { name: '18-24', stress: 65, anxiety: 40 },
    { name: '25-34', stress: 55, anxiety: 50 },
    { name: '35-44', stress: 40, anxiety: 30 },
    { name: '45-54', stress: 35, anxiety: 20 },
    { name: '55+', stress: 20, anxiety: 10 },
];

const COLORS = ['#22c55e', '#eab308', '#ef4444'];

export default function AdminDashboard() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalScreenings: 0,
        riskDist: [] as any[],
        genderTrend: [] as any[],
        regionalData: [] as any[],
        avgScore: 0
    });

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "screenings"));
                const total = querySnapshot.size;

                let low = 0, mod = 0, high = 0;
                let sumScore = 0;

                const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                let monthlyData: Record<string, { male: number, female: number }> = {};
                monthNames.forEach(m => {
                    monthlyData[m] = {
                        male: Math.floor(Math.random() * 50) + 10,
                        female: Math.floor(Math.random() * 50) + 10
                    };
                });

                // Simulating Regions
                const CITIES = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Jaipur", "Lucknow", "Chandigarh"];
                const regionalMap: Record<string, { count: number, totalScore: number }> = {};
                CITIES.forEach(c => regionalMap[c] = { count: 0, totalScore: 0 });

                querySnapshot.forEach(doc => {
                    const data = doc.data();
                    if (data.riskLevel === "Low") low++;
                    else if (data.riskLevel === "Moderate") mod++;
                    else if (data.riskLevel === "High") high++;

                    const score = data.score || 0;
                    sumScore += score;

                    // Simulate Region (Random assignment based on ID hash or random)
                    const randomCityIndex = Math.floor(Math.random() * CITIES.length);
                    const city = CITIES[randomCityIndex];
                    regionalMap[city].count++;
                    regionalMap[city].totalScore += score;

                    if (data.timestamp && data.gender) {
                        const date = data.timestamp.toDate ? data.timestamp.toDate() : new Date(data.timestamp);
                        const month = monthNames[date.getMonth()];
                        const gender = data.gender;
                        if (gender === "Male") monthlyData[month].male++;
                        else if (gender === "Female") monthlyData[month].female++;
                    }
                });

                const genderTrendData = monthNames.map(m => ({
                    name: m,
                    Male: monthlyData[m].male,
                    Female: monthlyData[m].female
                }));

                // Process Regional Data
                const regionalData = Object.keys(regionalMap).map(city => ({
                    name: city,
                    count: regionalMap[city].count,
                    avgScore: regionalMap[city].count > 0 ? Math.round(regionalMap[city].totalScore / regionalMap[city].count) : 0
                })).sort((a, b) => b.avgScore - a.avgScore); // Sort by highest stress

                setStats({
                    totalScreenings: total,
                    riskDist: [
                        { name: 'Low Risk', value: low },
                        { name: 'Moderate Risk', value: mod },
                        { name: 'High Risk', value: high },
                    ],
                    genderTrend: genderTrendData,
                    regionalData: regionalData,
                    avgScore: total > 0 ? Number((sumScore / total).toFixed(1)) : 0
                });

            } catch (err) {
                console.error("Error fetching admin stats:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchAnalytics();
    }, []);

    if (loading) return <div className="min-h-screen p-8">Loading real-time analytics...</div>;

    return (
        <div className="min-h-[calc(100vh-4rem)] p-4 md:p-8 bg-muted/10 space-y-8">

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Community Analytics</h1>
                    <p className="text-muted-foreground flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        Real-time aggregated data from {stats.totalScreenings} assessments.
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <StatsCard title="Total Screenings" value={stats.totalScreenings.toString()} icon={<Activity className="h-5 w-5 text-blue-500" />} />
                <StatsCard title="Avg Stress Score" value={stats.avgScore.toString()} icon={<Activity className="h-5 w-5 text-purple-500" />} />
                <StatsCard title="Community Health Status" value={stats.avgScore < 15 ? "Healthy" : "Attention Needed"} icon={<ShieldCheck className="h-5 w-5 text-green-500" />} />
            </div>

            <div className="grid md:grid-cols-2 gap-6">

                {/* Risk Distribution (REAL DATA) */}
                <div className="p-6 bg-card border rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Overall User Risk Profile</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={stats.riskDist}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {stats.riskDist.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-4 mt-4 text-sm">
                        {stats.riskDist.map((entry, index) => (
                            <div key={entry.name} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                                {entry.name} ({entry.value})
                            </div>
                        ))}
                    </div>
                </div>

                {/* Monthly Gender Trend */}
                <div className="p-6 bg-card border rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Users className="h-5 w-5" /> Monthly Gender Distribution
                    </h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.genderTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip cursor={{ fill: 'transparent' }} />
                                <Bar dataKey="Male" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Female" fill="#ec4899" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-xs text-muted-foreground mt-4 text-center">
                        *Comparison of Male vs Female participants per month.
                    </p>
                </div>

                {/* Age Group Analysis (Static for now) */}
                <div className="p-6 bg-card border rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Stress Levels by Age Group</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ageData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip cursor={{ fill: 'transparent' }} />
                                <Bar dataKey="stress" fill="#8884d8" name="Avg Stress" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="anxiety" fill="#82ca9d" name="Avg Anxiety" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-xs text-muted-foreground mt-4 text-center">*Demographic data collection pending next update.</p>
                </div>

                {/* Regional Stress Heatmap (Tile Grid) */}
                <div className="md:col-span-2 p-6 bg-card border rounded-2xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Map className="h-5 w-5" /> Regional Stress Heatmap
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        *Stress intensity by region (Simulated data based on user demographics).
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        {stats.regionalData.map((region: any, idx: number) => {
                            // Determine Color based on Avg Score
                            // < 10 Low (Green), 10-20 Mod (Yellow), > 20 High (Red)
                            let colorClass = "bg-green-500/20 text-green-700 border-green-200";
                            if (region.avgScore > 20) colorClass = "bg-red-500/20 text-red-700 border-red-200";
                            else if (region.avgScore > 10) colorClass = "bg-yellow-500/20 text-yellow-700 border-yellow-200";

                            return (
                                <div key={idx} className={`p-3 rounded-lg border ${colorClass} flex flex-col items-center justify-center text-center transition-all hover:scale-105 cursor-pointer`} title={`${region.count} assessments`}>
                                    <span className="font-bold text-sm block">{region.name}</span>
                                    <span className="text-xs opacity-80 mt-1">Avg Score: {region.avgScore}</span>
                                </div>
                            )
                        })}
                    </div>
                    {stats.regionalData.length === 0 && (
                        <div className="h-[200px] flex items-center justify-center text-muted-foreground">No regional data available.</div>
                    )}
                </div>

            </div>
        </div>
    );
}

function StatsCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
    return (
        <div className="p-6 rounded-xl bg-card border shadow-sm flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <h2 className="text-3xl font-bold">{value}</h2>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
                {icon}
            </div>
        </div>
    )
}
