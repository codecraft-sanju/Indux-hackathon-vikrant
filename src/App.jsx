import React, { useMemo, useState } from "react";
import Products from "./pages/Products";
import Suppliers from "./pages/Suppliers";
import Orders from "./pages/Orders";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Analytics from "./pages/Analytics";
import {
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
} from "react-router-dom";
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
} from "recharts";
import {
  Package,
  ShoppingBag,
  Settings as SettingsIcon,
  LayoutDashboard,
  Truck,
  Bell,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Plus,
  Search,
  CloudUpload,
  User,
  Share2,
  BarChart3,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

// =============================
// Mock Utility Functions
// =============================
const syncWithCloud = async () => {
  toast.promise(new Promise((res) => setTimeout(res, 800)), {
    loading: "Syncing with Cloud...",
    success: "Synced successfully ✅",
    error: "Sync failed ❌",
  });
};

const shareEmail = () => toast("Shared via Email 📧");

// =============================
// Component
// =============================
export default function App() {
  const location = useLocation();

  // Sidebar + UI States
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock Weekly Data
  const data = [
    { name: "Mon", stock: 12, sales: 8 },
    { name: "Tue", stock: 9, sales: 7 },
    { name: "Wed", stock: 14, sales: 10 },
    { name: "Thu", stock: 10, sales: 6 },
    { name: "Fri", stock: 15, sales: 12 },
  ];

  // Derived Summary
  const summary = useMemo(() => {
    const totalSales = data.reduce((a, b) => a + b.sales, 0);
    const totalStock = data.reduce((a, b) => a + b.stock, 0);
    const avgSales = (totalSales / data.length).toFixed(1);
    const trend = data[data.length - 1].sales - data[0].sales >= 0 ? "up" : "down";
    return { totalSales, totalStock, avgSales, trend };
  }, [data]);

  // =============================
  // ⚡ AI Forecast Logic
  // =============================
  const [forecast, setForecast] = useState(null);

  const getForecast = async () => {
    toast.loading("Getting AI Forecast...");
    try {
      await new Promise((res) => setTimeout(res, 1200)); // sim delay
      const avg = data.reduce((a, b) => a + b.sales, 0) / data.length;
      const growth = (Math.random() * 0.25 + 0.05).toFixed(2); // random +5–30%
      const predicted = (avg * (1 + parseFloat(growth))).toFixed(1);
      const reorderDays = Math.floor(Math.random() * 4) + 3;
      setForecast({ predicted, growth: (growth * 100).toFixed(0), reorderDays });
      toast.dismiss();
      toast.success("Forecast updated ✅");
    } catch {
      toast.dismiss();
      toast.error("Forecast failed ❌");
    }
  };

  // =============================
  // Utility Helpers
  // =============================
  const addProduct = () =>
    toast.promise(new Promise((res) => setTimeout(res, 700)), {
      loading: "Adding product…",
      success: "Product added successfully",
      error: "Failed to add",
    });

  const exportCSV = () => {
    const header = ["Day,Stock,Sales"];
    const rows = data.map((d) => `${d.name},${d.stock},${d.sales}`);
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inventory_week.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported");
  };

  // Animations
  const cardVariants = {
    hidden: { opacity: 0, y: 12 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.06 * i, duration: 0.25 },
    }),
  };
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.28 } },
    exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
  };

  // Sidebar
  const navItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/dashboard" },
    { name: "Products", icon: <Package size={20} />, path: "/products" },
    { name: "Suppliers", icon: <Truck size={20} />, path: "/suppliers" },
    { name: "Orders", icon: <ShoppingBag size={20} />, path: "/orders" },
    { name: "Analytics", icon: <BarChart3 size={20} />, path: "/analytics" },
    { name: "Notifications", icon: <Bell size={20} />, path: "/notifications" },
    { name: "Profile", icon: <User size={20} />, path: "/profile" },
    { name: "Settings", icon: <SettingsIcon size={20} />, path: "/settings" },
  ];

  const DesktopSidebar = () => (
    <motion.aside
      animate={{ width: isCollapsed ? 76 : 260 }}
      transition={{ duration: 0.25 }}
      className="hidden md:flex h-screen sticky top-0 left-0 z-20 bg-[#0f1522]/95 border-r border-gray-800 flex-col backdrop-blur-xl"
    >
      <div className="flex items-center justify-between h-16 border-b border-gray-800 px-3">
        {!isCollapsed && (
          <motion.h1
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-lg font-bold text-indigo-300 tracking-wide"
          >
            Smart Inventory
          </motion.h1>
        )}
        <button
          onClick={() => setIsCollapsed((v) => !v)}
          className="p-2 rounded-lg bg-gray-800/60 hover:bg-gray-700 transition"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex flex-col mt-4 space-y-1 px-2">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                active
                  ? "bg-indigo-600/20 text-indigo-300 shadow-[0_0_24px_-8px_rgba(99,102,241,0.6)]"
                  : "text-gray-400 hover:bg-indigo-500/10 hover:text-indigo-200"
              }`}
              title={isCollapsed ? item.name : undefined}
            >
              <span className="opacity-90 group-hover:opacity-100">{item.icon}</span>
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}
      </nav>
    </motion.aside>
  );

  // =============================
  // Dashboard Page
  // =============================
  const DashboardPage = () => (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6"
    >
      {/* Search */}
      <div className="relative">
        <Search className="absolute top-3 left-3 text-gray-500" size={18} />
        <input
          type="text"
          placeholder="Search products, suppliers, orders..."
          className="w-full bg-[#0b1426]/70 text-gray-200 rounded-xl pl-10 pr-4 py-2 outline-none border border-gray-800 focus:border-indigo-500 transition"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Summary + Forecast + Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Summary */}
        <motion.div
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate="show"
          className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 p-5"
        >
          <h3 className="text-lg font-semibold text-indigo-200">AI Summary</h3>
          <p className="mt-3 text-sm text-gray-300 leading-relaxed">
            Sales this week:{" "}
            <span className="text-white font-semibold">{summary.totalSales}</span>, stock pool:{" "}
            <span className="text-white font-semibold">{summary.totalStock}</span>. Trend looks{" "}
            <span className={summary.trend === "up" ? "text-emerald-400" : "text-rose-400"}>
              {summary.trend === "up" ? "bullish ↑" : "bearish ↓"}
            </span>
            .
          </p>
        </motion.div>

        {/* Forecast */}
        <motion.div
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate="show"
          className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 p-5"
        >
          <h3 className="text-lg font-semibold text-emerald-300">AI Forecast</h3>
          {forecast ? (
            <p className="mt-3 text-sm text-gray-300">
              Predicted sales next week:{" "}
              <span className="text-white font-semibold">{forecast.predicted}</span> units (
              <span className="text-emerald-400">+{forecast.growth}%</span> 📈)
              <br />
              Next reorder expected in{" "}
              <span className="text-white font-semibold">{forecast.reorderDays} days</span>.
            </p>
          ) : (
            <p className="mt-3 text-sm text-gray-300">
              No forecast yet — click “Get Forecast” to generate 🔮
            </p>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate="show"
          className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 p-5"
        >
          <h3 className="text-lg font-semibold text-indigo-200">Quick Actions</h3>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
            <button onClick={addProduct} className="action-btn">
              <Plus size={16} /> Add
            </button>
            <button onClick={exportCSV} className="action-btn">
              <Download size={16} /> CSV
            </button>
            <button onClick={getForecast} className="action-btn">
              <BarChart3 size={16} /> Forecast
            </button>
            <button onClick={syncWithCloud} className="action-btn">
              <CloudUpload size={16} /> Sync
            </button>
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="chart-card">
          <h4 className="chart-title text-indigo-200">Stock Levels</h4>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="name" stroke="#c7d2fe" />
              <YAxis stroke="#c7d2fe" />
              <Tooltip contentStyle={{ backgroundColor: "#0b1426", border: "1px solid #1f2937" }} />
              <Bar dataKey="stock" fill="#7c3aed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4 className="chart-title text-emerald-200">Sales Trend</h4>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="name" stroke="#a7f3d0" />
              <YAxis stroke="#a7f3d0" />
              <Tooltip contentStyle={{ backgroundColor: "#0b1426", border: "1px solid #1f2937" }} />
              <Line type="monotone" dataKey="sales" stroke="#22d3ee" strokeWidth={2.4} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Floating Share Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={shareEmail}
        className="fixed bottom-6 right-6 bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-full p-4 shadow-lg hover:shadow-xl transition-all"
      >
        <Share2 size={22} color="#fff" />
      </motion.button>
    </motion.div>
  );

  // =============================
  // MAIN
  // =============================
  return (
    <div className="relative flex min-h-screen text-gray-100">
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0b0f17]/95 backdrop-blur-[2px]" />
      </motion.div>

      <Toaster position="top-right" />
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <motion.header className="flex items-center justify-between px-4 md:px-6 h-16 border-b border-gray-800 bg-[#0b0f17]/70 backdrop-blur-xl sticky top-0 z-10">
          <h2 className="text-base md:text-lg font-semibold capitalize text-gray-100">
            {location.pathname.replace("/", "") || "dashboard"}
          </h2>
          <div className="relative">
            <div
              onClick={() => setShowProfile(!showProfile)}
              className="cursor-pointer w-9 h-9 bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold"
            >
              S
            </div>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-40 bg-[#0b1426] border border-gray-800 rounded-xl shadow-lg"
              >
                {["Profile", "System Logs", "Logout"].map((item) => (
                  <button
                    key={item}
                    className="w-full text-left text-gray-300 px-4 py-2 hover:bg-gray-800/60"
                  >
                    {item}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </motion.header>

        {/* Routes */}
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/products" element={<Products />} />
              <Route path="/suppliers" element={<Suppliers />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
