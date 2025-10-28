import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Package, Truck, AlertTriangle, CheckCircle2, RefreshCcw } from "lucide-react";

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "low-stock",
      title: "Low Stock Alert",
      message: "Product SKU-AX19 has dropped below 5 units.",
      time: "2 min ago",
      icon: <AlertTriangle size={18} className="text-amber-400" />,
    },
    {
      id: 2,
      type: "order",
      title: "Order Shipped",
      message: "Order #INV-1042 has been dispatched to Gwalior DC.",
      time: "15 min ago",
      icon: <Truck size={18} className="text-cyan-400" />,
    },
    {
      id: 3,
      type: "forecast",
      title: "Forecast Updated",
      message: "Sales forecast for Week 44 has been refreshed.",
      time: "1 hour ago",
      icon: <RefreshCcw size={18} className="text-indigo-400" />,
    },
    {
      id: 4,
      type: "delivery",
      title: "Delivery Completed",
      message: "Order #INV-1038 successfully delivered to Alpha Hub.",
      time: "3 hours ago",
      icon: <CheckCircle2 size={18} className="text-emerald-400" />,
    },
    {
      id: 5,
      type: "new-product",
      title: "New Product Added",
      message: "Smart Scanner Pro added to inventory list.",
      time: "Yesterday",
      icon: <Package size={18} className="text-purple-400" />,
    },
  ]);

  const clearAll = () => setNotifications([]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <h2 className="text-2xl font-semibold text-gray-100">🔔 Notifications</h2>
        <button
          onClick={clearAll}
          disabled={!notifications.length}
          className={`px-4 py-2 rounded-xl text-sm transition ${
            notifications.length
              ? "bg-gradient-to-br from-rose-600 to-orange-500 text-white hover:shadow-lg"
              : "bg-gray-800 text-gray-500 cursor-not-allowed"
          }`}
        >
          Clear All
        </button>
      </div>

      {/* Notifications List */}
      <div className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl p-4">
        {notifications.length ? (
          <div className="space-y-3">
            {notifications.map((n, i) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 bg-[#0f1522]/60 border border-gray-800 hover:border-indigo-500/50 transition rounded-xl p-3"
              >
                <div className="p-2 bg-gray-900/60 rounded-lg">{n.icon}</div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-200">
                    {n.title}
                  </h4>
                  <p className="text-gray-400 text-sm">{n.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{n.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500 text-sm">
            No notifications available 🎉
          </div>
        )}
      </div>
    </motion.div>
  );
}
