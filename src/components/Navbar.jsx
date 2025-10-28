import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-gray-800/70 backdrop-blur-md px-6 py-4 flex items-center justify-between rounded-xl shadow-lg sticky top-0 z-50">
      <h1 className="text-xl md:text-2xl font-bold text-blue-400 tracking-wide">
        Smart Inventory 
      </h1>
      <div className="hidden md:flex gap-6 text-sm">
        <button className="hover:text-blue-400 transition">Dashboard</button>
        <button className="hover:text-blue-400 transition">Forecast</button>
        <button className="hover:text-blue-400 transition">Voice AI</button>
        <button className="hover:text-blue-400 transition">Warehouse</button>
      </div>
    </nav>
  );
}
