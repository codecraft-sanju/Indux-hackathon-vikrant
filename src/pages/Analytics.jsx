import React, { useState } from "react";
import {
  BarChart,
  LineChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Package, Users } from "lucide-react";

export default function Analytics() {
  const [activeTab, setActiveTab] = useState("stock");

  const stockData = [
    { name: "Mon", stock: 12 },
    { name: "Tue", stock: 9 },
    { name: "Wed", stock: 14 },
    { name: "Thu", stock: 10 },
    { name: "Fri", stock: 15 },
  ];

  const salesData = [
    { name: "Mon", sales: 8 },
    { name: "Tue", sales: 7 },
    { name: "Wed", sales: 10 },
    { name: "Thu", sales: 6 },
    { name: "Fri", sales: 12 },
  ];

  const supplierData = [
    { supplier: "Alpha", score: 80 },
    { supplier: "Beta", score: 70 },
    { supplier: "Gamma", score: 95 },
    { supplier: "Delta", score: 85 },
    { supplier: "Epsilon", score: 65 },
  ];

  const tabs = [
    { id: "stock", label: "Stock Overview", icon: <Package size={16} /> },
    { id: "sales", label: "Sales Trends", icon: <TrendingUp size={16} /> },
    { id: "suppliers", label: "Supplier Performance", icon: <Users size={16} /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-semibold text-gray-100 mb-4">
        📊 Advanced Analytics
      </h2>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all ${
              activeTab === tab.id
                ? "bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.6)]"
                : "bg-[#0b1426]/60 border-gray-800 text-gray-400 hover:text-indigo-200"
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Animated Content */}
      <AnimatePresence mode="wait">
        {activeTab === "stock" && (
          <motion.div
            key="stock"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl p-6"
          >
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              Stock Overview (Weekly)
            </h3>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#c7d2fe" />
                <YAxis stroke="#c7d2fe" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0b1426",
                    color: "#fff",
                    border: "1px solid #1f2937",
                  }}
                />
                <Bar dataKey="stock" fill="#7c3aed" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        )}

        {activeTab === "sales" && (
          <motion.div
            key="sales"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl p-6"
          >
            <h3 className="text-lg font-semibold text-emerald-300 mb-4">
              Sales Trends (Weekly)
            </h3>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#a7f3d0" />
                <YAxis stroke="#a7f3d0" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0b1426",
                    color: "#fff",
                    border: "1px solid #1f2937",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#22d3ee"
                  strokeWidth={2.4}
                  dot={{ r: 5, fill: "#22d3ee" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        )}

        {activeTab === "suppliers" && (
          <motion.div
            key="suppliers"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl p-6"
          >
            <h3 className="text-lg font-semibold text-cyan-300 mb-4">
              Supplier Performance
            </h3>
            <ResponsiveContainer width="100%" height={340}>
              <RadarChart outerRadius={130} data={supplierData}>
                <PolarGrid stroke="#1f2937" />
                <PolarAngleAxis
                  dataKey="supplier"
                  stroke="#67e8f9"
                  tick={{ fontSize: 12 }}
                />
                <Radar
                  name="Performance"
                  dataKey="score"
                  stroke="#06b6d4"
                  fill="#22d3ee"
                  fillOpacity={0.4}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0b1426",
                    color: "#fff",
                    border: "1px solid #1f2937",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
