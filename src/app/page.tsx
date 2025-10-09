"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gradient-to-b from-[#ffffff] via-green-50 to-green-100 px-6 text-center">

      {/* Soft background blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-100 rounded-full blur-[120px] opacity-40" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-green-200 rounded-full blur-[120px] opacity-40" />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
       
      </motion.div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-10"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 leading-tight">
          Manage Your Day with{" "}
          <span className="bg-gradient-to-r from-green-500 to-green-700 bg-clip-text text-transparent">
            GGTodo
          </span>
        </h1>

        <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-md mx-auto">
          Stay productive, organized, and on top of your goals — all in one
          beautifully simple dashboard.
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 mt-10"
      >
        <Link
          href="/login"
          className="px-8 py-3 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg transition-all"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="px-8 py-3 rounded-lg font-semibold border border-green-600 text-green-700 hover:bg-green-50 shadow-sm hover:shadow-md transition-all"
        >
          Sign Up
        </Link>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-16 grid sm:grid-cols-3 gap-6 text-left max-w-3xl w-full"
      >
        {[
          {
            title: "Smart Tasking",
            desc: "Create, manage, and organize your todos with ease.",
            icon: "📝",
          },
          {
            title: "Stay Synced",
            desc: "Your tasks are always available—across all devices.",
            icon: "☁️",
          },
          {
            title: "Notifications",
            desc: "Never miss a deadline with real-time reminders.",
            icon: "🔔",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-all"
          >
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-lg font-semibold text-gray-800">{f.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{f.desc}</p>
          </div>
        ))}
      </motion.div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-gray-400 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-green-600 font-medium">GreedyGame</span> — All
        rights reserved
      </footer>
    </div>
  );
}
