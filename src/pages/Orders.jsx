import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  X,
  Package,
  Truck,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import toast from "react-hot-toast";

export default function Orders() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  // 🧾 Mock Orders Data
  const orders = [
    {
      id: "#ORD-1001",
      customer: "Rahul Sharma",
      product: "Smart Sensor",
      quantity: 10,
      total: 12000,
      status: "Pending",
      date: "2025-10-25",
    },
    {
      id: "#ORD-1002",
      customer: "Aditi Singh",
      product: "Barcode Scanner",
      quantity: 5,
      total: 4000,
      status: "Shipped",
      date: "2025-10-26",
    },
    {
      id: "#ORD-1003",
      customer: "Vikas Patel",
      product: "Thermal Printer",
      quantity: 3,
      total: 7500,
      status: "Delivered",
      date: "2025-10-27",
    },
    {
      id: "#ORD-1004",
      customer: "Sneha Mehta",
      product: "IoT Node Kit",
      quantity: 7,
      total: 12600,
      status: "Pending",
      date: "2025-10-27",
    },
  ];

  // 🔍 Filter Logic
  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || o.status === filter;
    return matchSearch && matchFilter;
  });

  // ➕ Add Order Handler
  const addOrder = () => {
    toast.success("New order created ✅ (demo)");
    setShowModal(false);
  };

  // 🏷️ Status Badge
  const statusBadge = (status) => {
    switch (status) {
      case "Pending":
        return (
          <span className="px-2 py-0.5 rounded-full text-xs bg-amber-600/30 text-amber-300 flex items-center gap-1">
            <Package size={12} /> Pending
          </span>
        );
      case "Shipped":
        return (
          <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-600/30 text-indigo-300 flex items-center gap-1">
            <Truck size={12} /> Shipped
          </span>
        );
      case "Delivered":
        return (
          <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-600/30 text-emerald-300 flex items-center gap-1">
            <CheckCircle2 size={12} /> Delivered
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <h2 className="text-2xl font-semibold text-gray-100">📦 Orders</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gradient-to-br from-indigo-600 to-cyan-500 px-4 py-2 rounded-xl text-white text-sm hover:shadow-lg transition"
        >
          <Plus size={16} /> Add Order
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute top-3 left-3 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search by order ID or customer name..."
            className="w-full bg-[#0b1426]/70 text-gray-200 rounded-xl pl-10 pr-4 py-2 outline-none border border-gray-800 focus:border-indigo-500 transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="relative flex items-center gap-2 bg-[#0b1426]/70 border border-gray-800 rounded-xl px-3 py-2">
          <Filter size={16} className="text-gray-400" />
          <select
            className="appearance-none bg-[#0f1522] text-gray-200 outline-none text-sm rounded-lg px-2 py-1 border border-gray-700 focus:border-indigo-500 cursor-pointer transition pr-6"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="Pending">Pending</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl">
        <table className="min-w-full text-sm text-gray-300">
          <thead>
            <tr className="bg-[#0f1522]/80 border-b border-gray-800 text-gray-400">
              <th className="py-3 px-4 text-left">Order ID</th>
              <th className="py-3 px-4 text-left">Customer</th>
              <th className="py-3 px-4 text-left">Product</th>
              <th className="py-3 px-4 text-left">Qty</th>
              <th className="py-3 px-4 text-left">Total (₹)</th>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length ? (
              filteredOrders.map((o, i) => (
                <motion.tr
                  key={o.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-indigo-500/5 border-b border-gray-800"
                >
                  <td className="py-3 px-4 font-medium text-indigo-300">{o.id}</td>
                  <td className="py-3 px-4">{o.customer}</td>
                  <td className="py-3 px-4">{o.product}</td>
                  <td className="py-3 px-4">{o.quantity}</td>
                  <td className="py-3 px-4">₹{o.total.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-400">{o.date}</td>
                  <td className="py-3 px-4">{statusBadge(o.status)}</td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Order Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-[#0b1426] border border-gray-800 rounded-2xl p-6 z-50 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-indigo-300">Create New Order</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-800/50 transition"
                >
                  <X size={18} className="text-gray-400" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addOrder();
                }}
                className="space-y-4"
              >
                <input
                  required
                  placeholder="Customer Name"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <input
                  required
                  placeholder="Product Name"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="number"
                  placeholder="Quantity"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="number"
                  placeholder="Total Amount (₹)"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <select
                  required
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                >
                  <option value="">Select Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-xl py-2 text-sm text-white font-medium hover:shadow-lg transition"
                >
                  Create Order
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
