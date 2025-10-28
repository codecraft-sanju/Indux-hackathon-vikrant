import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Settings, Edit2, Save, Sun, Moon } from "lucide-react";
import toast from "react-hot-toast";

export default function Profile() {
  const [editing, setEditing] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [userData, setUserData] = useState({
    name: "Sanjay Choudhary",
    email: "sanjay@codesoft.dev",
    phone: "+91 98765 43210",
    role: "Team Lead / Developer",
  });

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    toast.success(`Switched to ${next} mode`);
  };

  const saveProfile = () => {
    toast.success("Profile updated successfully ✅");
    setEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-semibold text-gray-100">👤 Profile</h2>

      <div className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl p-6 space-y-6">
        {/* Avatar Section */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
              {userData.name[0]}
            </div>
            <button
              onClick={() => toast("Avatar upload coming soon 🚀")}
              className="absolute bottom-1 right-1 bg-gray-900/70 rounded-full p-1.5 border border-gray-700 hover:border-indigo-500 transition"
            >
              <Edit2 size={14} className="text-indigo-400" />
            </button>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-100">{userData.name}</h3>
            <p className="text-gray-400">{userData.role}</p>
            <span className="mt-2 inline-block px-3 py-1 text-xs rounded-full bg-indigo-600/30 text-indigo-300 border border-indigo-500/40">
              Verified User
            </span>
          </div>
        </div>

        {/* Editable Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Full Name</label>
            <input
              type="text"
              disabled={!editing}
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              className={`w-full bg-[#0f1522] border ${
                editing ? "border-indigo-500" : "border-gray-700"
              } rounded-xl px-4 py-2 text-sm text-gray-200 outline-none`}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input
              type="email"
              disabled={!editing}
              value={userData.email}
              onChange={(e) => setUserData({ ...userData, email: e.target.value })}
              className={`w-full bg-[#0f1522] border ${
                editing ? "border-indigo-500" : "border-gray-700"
              } rounded-xl px-4 py-2 text-sm text-gray-200 outline-none`}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Phone</label>
            <input
              type="tel"
              disabled={!editing}
              value={userData.phone}
              onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
              className={`w-full bg-[#0f1522] border ${
                editing ? "border-indigo-500" : "border-gray-700"
              } rounded-xl px-4 py-2 text-sm text-gray-200 outline-none`}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Role</label>
            <input
              type="text"
              disabled={!editing}
              value={userData.role}
              onChange={(e) => setUserData({ ...userData, role: e.target.value })}
              className={`w-full bg-[#0f1522] border ${
                editing ? "border-indigo-500" : "border-gray-700"
              } rounded-xl px-4 py-2 text-sm text-gray-200 outline-none`}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-end">
          <button
            onClick={() => setEditing(!editing)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/60 text-gray-200 hover:bg-gray-700/70 transition text-sm"
          >
            <Settings size={16} />
            {editing ? "Cancel" : "Edit Profile"}
          </button>

          {editing && (
            <button
              onClick={saveProfile}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white text-sm hover:shadow-lg transition"
            >
              <Save size={16} /> Save Changes
            </button>
          )}

          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/60 text-gray-200 hover:bg-gray-700/70 transition text-sm"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
