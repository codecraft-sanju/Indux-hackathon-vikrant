import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Filter, X, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";

export default function Products() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  // 🧩 Mock product data
  const products = [
    { id: 1, name: "Smart Sensor", sku: "SKU-SS10", category: "Electronics", stock: 32, price: 1200 },
    { id: 2, name: "Barcode Scanner", sku: "SKU-BC09", category: "Hardware", stock: 8, price: 800 },
    { id: 3, name: "Thermal Printer", sku: "SKU-TP15", category: "Hardware", stock: 0, price: 2500 },
    { id: 4, name: "Inventory Tracker Pro", sku: "SKU-IT23", category: "Software", stock: 51, price: 5000 },
    { id: 5, name: "IoT Node Kit", sku: "SKU-IN01", category: "Electronics", stock: 12, price: 1800 },
  ];

  // 🔍 Filtering Logic
  const filteredProducts = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || p.category === filter;
    return matchSearch && matchFilter;
  });

  // ➕ Add Product Handler
  const addProduct = () => {
    toast.success("New product added ✅ (demo)");
    setShowModal(false);
  };

  // 🏷️ Status Badge
  const statusBadge = (stock) => {
    if (stock === 0)
      return <span className="px-2 py-0.5 rounded-full text-xs bg-rose-600/30 text-rose-400">Out of Stock</span>;
    if (stock <= 10)
      return <span className="px-2 py-0.5 rounded-full text-xs bg-amber-600/30 text-amber-300">Low</span>;
    return <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-600/30 text-emerald-300">In Stock</span>;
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
        <h2 className="text-2xl font-semibold text-gray-100">📦 Products</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gradient-to-br from-indigo-600 to-cyan-500 px-4 py-2 rounded-xl text-white text-sm hover:shadow-lg transition"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute top-3 left-3 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search by name or SKU..."
            className="w-full bg-[#0b1426]/70 text-gray-200 rounded-xl pl-10 pr-4 py-2 outline-none border border-gray-800 focus:border-indigo-500 transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Custom Dark Dropdown */}
        <div className="relative flex items-center gap-2 bg-[#0b1426]/70 border border-gray-800 rounded-xl px-3 py-2">
          <Filter size={16} className="text-gray-400" />
          <select
            className="appearance-none bg-[#0f1522] text-gray-200 outline-none text-sm rounded-lg px-2 py-1 border border-gray-700 focus:border-indigo-500 cursor-pointer transition pr-6"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option className="bg-[#0f1522] text-gray-200" value="all">
              All
            </option>
            <option className="bg-[#0f1522] text-gray-200" value="Electronics">
              Electronics
            </option>
            <option className="bg-[#0f1522] text-gray-200" value="Hardware">
              Hardware
            </option>
            <option className="bg-[#0f1522] text-gray-200" value="Software">
              Software
            </option>
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Product Table */}
      <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl">
        <table className="min-w-full text-sm text-gray-300">
          <thead>
            <tr className="bg-[#0f1522]/80 border-b border-gray-800 text-gray-400">
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">SKU</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-left">Stock</th>
              <th className="py-3 px-4 text-left">Price</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length ? (
              filteredProducts.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-indigo-500/5 border-b border-gray-800"
                >
                  <td className="py-3 px-4">{p.name}</td>
                  <td className="py-3 px-4">{p.sku}</td>
                  <td className="py-3 px-4">{p.category}</td>
                  <td className="py-3 px-4">{p.stock}</td>
                  <td className="py-3 px-4">₹{p.price}</td>
                  <td className="py-3 px-4">{statusBadge(p.stock)}</td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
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
                <h3 className="text-lg font-semibold text-indigo-300">
                  Add New Product
                </h3>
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
                  addProduct();
                }}
                className="space-y-4"
              >
                <input
                  required
                  placeholder="Product Name"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <input
                  required
                  placeholder="SKU"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="number"
                  placeholder="Price"
                  className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-xl py-2 text-sm text-white font-medium hover:shadow-lg transition"
                >
                  Add Product
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
