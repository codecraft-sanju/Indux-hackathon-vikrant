import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Filter, X, Star, ChevronDown, Phone } from "lucide-react";
import toast from "react-hot-toast";

export default function Suppliers() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  // 🧠 Mock supplier data (with phone numbers)
  const suppliers = [
    { id: 1, name: "Alpha Supplies", category: "Electronics", email: "alpha@supplies.com", phone: "+91 98765 11223", rating: 4.8, deliveries: 120 },
    { id: 2, name: "Beta Hardware Co.", category: "Hardware", email: "beta@hardware.com", phone: "+91 99882 33445", rating: 4.2, deliveries: 98 },
    { id: 3, name: "Gamma Software", category: "Software", email: "gamma@soft.io", phone: "+91 90900 22110", rating: 3.9, deliveries: 76 },
    { id: 4, name: "Delta Electronics", category: "Electronics", email: "delta@electronics.in", phone: "+91 91234 55678", rating: 4.5, deliveries: 134 },
    { id: 5, name: "Epsilon Distributors", category: "Hardware", email: "epsilon@dist.net", phone: "+91 98123 77889", rating: 4.0, deliveries: 65 },
  ];

  // 🔍 Filtering Logic
  const filteredSuppliers = suppliers.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || s.category === filter;
    return matchSearch && matchFilter;
  });

  // ➕ Add Supplier Handler
  const addSupplier = () => {
    toast.success("New supplier added ✅ (demo)");
    setShowModal(false);
  };

  // ⭐ Rating Badge
  const ratingBadge = (rating) => {
    if (rating >= 4.5)
      return (
        <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-600/30 text-emerald-300 flex items-center gap-1">
          <Star size={12} className="text-emerald-300" /> Excellent
        </span>
      );
    if (rating >= 4.0)
      return (
        <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-600/30 text-indigo-300 flex items-center gap-1">
          <Star size={12} className="text-indigo-300" /> Good
        </span>
      );
    return (
      <span className="px-2 py-0.5 rounded-full text-xs bg-amber-600/30 text-amber-300 flex items-center gap-1">
        <Star size={12} className="text-amber-300" /> Fair
      </span>
    );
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
        <h2 className="text-2xl font-semibold text-gray-100">🚚 Suppliers</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gradient-to-br from-indigo-600 to-cyan-500 px-4 py-2 rounded-xl text-white text-sm hover:shadow-lg transition"
        >
          <Plus size={16} /> Add Supplier
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute top-3 left-3 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search suppliers by name, email or phone..."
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
            <option value="Electronics">Electronics</option>
            <option value="Hardware">Hardware</option>
            <option value="Software">Software</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Supplier Table */}
      <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl">
        <table className="min-w-full text-sm text-gray-300">
          <thead>
            <tr className="bg-[#0f1522]/80 border-b border-gray-800 text-gray-400">
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Phone</th>
              <th className="py-3 px-4 text-left">Deliveries</th>
              <th className="py-3 px-4 text-left">Rating</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredSuppliers.length ? (
              filteredSuppliers.map((s, i) => (
                <motion.tr
                  key={s.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-indigo-500/5 border-b border-gray-800"
                >
                  <td className="py-3 px-4">{s.name}</td>
                  <td className="py-3 px-4">{s.category}</td>
                  <td className="py-3 px-4 text-indigo-300">{s.email}</td>
                  <td className="py-3 px-4 flex items-center gap-2">
                    <Phone size={14} className="text-cyan-400" /> {s.phone}
                  </td>
                  <td className="py-3 px-4">{s.deliveries}</td>
                  <td className="py-3 px-4 flex items-center gap-1">
                    <Star size={14} className="text-yellow-400" /> {s.rating}
                  </td>
                  <td className="py-3 px-4">{ratingBadge(s.rating)}</td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No suppliers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Supplier Modal */}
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
                <h3 className="text-lg font-semibold text-indigo-300">Add New Supplier</h3>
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
                  addSupplier();
                }}
                className="space-y-4"
              >
                <input
                  required
                  placeholder="Supplier Name"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <input
                  required
                  placeholder="Email"
                  type="email"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <input
                  required
                  placeholder="Phone Number"
                  type="tel"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <select
                  required
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                >
                  <option value="">Select Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Hardware">Hardware</option>
                  <option value="Software">Software</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-xl py-2 text-sm text-white font-medium hover:shadow-lg transition"
                >
                  Add Supplier
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
