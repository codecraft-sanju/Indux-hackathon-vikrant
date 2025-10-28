import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Moon,
  Sun,
  Bell,
  CloudUpload,
  Lock,
  LogOut,
  Save,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import toast from "react-hot-toast";

export default function Settings() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [notifications, setNotifications] = useState(true);
  const [autoSync, setAutoSync] = useState(true);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    toast.success(`Switched to ${next} mode`);
  };

  const toggleNotifications = () => {
    setNotifications((v) => !v);
    toast.success(`Notifications ${!notifications ? "enabled 🔔" : "disabled 🔕"}`);
  };

  const toggleSync = () => {
    setAutoSync((v) => !v);
    toast.success(`Auto Sync ${!autoSync ? "enabled ☁️" : "disabled 🚫"}`);
  };

  const saveSettings = () => {
    toast.success("Settings saved successfully ✅");
  };

  const logout = () => {
    toast("Logging out...", { icon: "👋" });
    setTimeout(() => {
      toast.success("Logged out successfully");
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-semibold text-gray-100">⚙️ Settings</h2>

      {/* App Settings Section */}
      <div className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl p-6 space-y-5">
        <h3 className="text-lg font-semibold text-indigo-300 flex items-center gap-2">
          <CloudUpload size={18} /> System Preferences
        </h3>

        {/* Theme */}
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div>
            <p className="font-medium text-gray-200 flex items-center gap-2">
              {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
              Theme
            </p>
            <p className="text-sm text-gray-400">
              Switch between light and dark appearance
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-gray-800/70 hover:bg-gray-700 text-gray-200 transition"
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between border-b border-gray-800 pb-3 pt-3">
          <div>
            <p className="font-medium text-gray-200 flex items-center gap-2">
              <Bell size={16} /> Notifications
            </p>
            <p className="text-sm text-gray-400">
              Enable or disable system notifications
            </p>
          </div>
          <button
            onClick={toggleNotifications}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/70 hover:bg-gray-700 text-gray-200 transition"
          >
            {notifications ? (
              <>
                <ToggleRight size={18} className="text-emerald-400" /> On
              </>
            ) : (
              <>
                <ToggleLeft size={18} className="text-gray-500" /> Off
              </>
            )}
          </button>
        </div>

        {/* Auto Sync */}
        <div className="flex items-center justify-between pt-3">
          <div>
            <p className="font-medium text-gray-200 flex items-center gap-2">
              <CloudUpload size={16} /> Auto Cloud Sync
            </p>
            <p className="text-sm text-gray-400">
              Automatically back up data to the cloud
            </p>
          </div>
          <button
            onClick={toggleSync}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/70 hover:bg-gray-700 text-gray-200 transition"
          >
            {autoSync ? (
              <>
                <ToggleRight size={18} className="text-cyan-400" /> On
              </>
            ) : (
              <>
                <ToggleLeft size={18} className="text-gray-500" /> Off
              </>
            )}
          </button>
        </div>
      </div>

      {/* Account Settings */}
      <div className="rounded-2xl border border-gray-800 bg-[#0b1426]/60 backdrop-blur-xl p-6 space-y-5">
        <h3 className="text-lg font-semibold text-emerald-300 flex items-center gap-2">
          <Lock size={18} /> Account Settings
        </h3>

        {/* Change Password */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full bg-[#0f1522] border border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-200 outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 justify-end pt-4">
          <button
            onClick={saveSettings}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white text-sm hover:shadow-lg transition"
          >
            <Save size={16} /> Save Settings
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600/80 text-white text-sm hover:shadow-lg transition"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </motion.div>
  );
}
