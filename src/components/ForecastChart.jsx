import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function ForecastChart() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");
    if (chartInstance.current) chartInstance.current.destroy();

    const genData = () =>
      Array.from({ length: 7 }, () => Math.floor(Math.random() * 15) + 5);

    chartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "AI Forecast (Predicted Stock)",
            data: genData(),
            borderColor: "#38bdf8",
            backgroundColor: "rgba(56,189,248,0.2)",
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointHoverRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, grid: { color: "#333" } } },
        plugins: { legend: { labels: { color: "#ddd" } } },
      },
    });

    const interval = setInterval(() => {
      chartInstance.current.data.datasets[0].data = genData();
      chartInstance.current.update();
    }, 4000);

    return () => {
      clearInterval(interval);
      chartInstance.current.destroy();
    };
  }, []);

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-xl h-[350px]">
      <h2 className="text-xl font-semibold mb-4 text-blue-400">
        📊 AI Forecast (Live)
      </h2>
      <canvas ref={chartRef}></canvas>
    </div>
  );
}
