import React from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { getColorByStock } from "../utils/colors";

export default function Dashboard({ stock, setStock }) {
  const removeItem = (item) => {
    if (stock[item] > 0) {
      const newStock = { ...stock, [item]: stock[item] - 1 };
      setStock(newStock);
      toast.info(`${item} removed. Remaining: ${newStock[item]}`);
    } else {
      toast.error(`${item} out of stock! Auto reorder triggered 🚀`);
      const newStock = { ...stock, [item]: 10 };
      setStock(newStock);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-700/50 backdrop-blur-md">
      <h2 className="text-2xl font-semibold mb-6 text-blue-400 flex items-center gap-2">
        🧾 Inventory Dashboard
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Object.keys(stock).map((item) => (
          <motion.div
            key={item}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="p-5 bg-gray-800/70 border border-gray-700 rounded-xl flex flex-col items-center shadow-lg backdrop-blur-sm"
          >
            <h3 className="capitalize text-lg tracking-wide">{item}</h3>
            <motion.p
              className="text-4xl font-bold mt-2 drop-shadow-md"
              style={{ color: getColorByStock(stock[item]) }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              {stock[item]}
            </motion.p>
            <button
              className="mt-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 px-4 py-1.5 rounded-lg transition-all shadow-md"
              onClick={() => removeItem(item)}
            >
              Remove
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
