"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function DoctorDashboard() {
  const [chartData, setChartData] = useState<any>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/doctor/stress-summary")
      .then((res) => res.json())
      .then((data) => {
        setChartData({
          labels: data.labels,
          datasets: [
            {
              label: "Number of Users",
              data: data.counts,
              backgroundColor: ["#22c55e", "#facc15", "#ef4444"], // green, yellow, red
              borderRadius: 8,
            },
          ],
        });
      })
      .catch((err) => {
        console.error("Failed to load stress summary", err);
      });
  }, []);

  if (!chartData) {
    return <p className="p-6">Loading insights...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-1">Doctor Dashboard</h1>
      <p className="text-muted-foreground mb-6">
        Aggregated & anonymized stress insights
      </p>

      <div className="max-w-2xl bg-card p-6 rounded-xl border">
        <Bar
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  stepSize: 1,
                },
                title: {
                  display: true,
                  text: "Number of Users",
                },
              },
              x: {
                title: {
                  display: true,
                  text: "Stress Level",
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
}
