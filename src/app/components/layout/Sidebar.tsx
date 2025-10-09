"use client";

import { useState } from "react";
import { LayoutDashboard, Users, ChevronLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-gray-900 text-white min-h-screen transition-all duration-300 flex flex-col`}
    >
      {/* Logo + collapse button */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setCollapsed(!collapsed)}
        >
          <span className="text-3xl ml-2 font-bold text-white">{">"}</span>

          {!collapsed && <span className="font-semibold">GREEDYGAME</span>}
        </div>
        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            className="p-1 hover:bg-gray-800 rounded-md"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Menu items */}
      <nav className="flex-1 px-3 py-4 space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-800"
        >
          <LayoutDashboard size={18} />
          {!collapsed && <span>Dashboard</span>}
        </Link>

        <Link
          href="/users"
          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-800"
        >
          <Users size={18} />
          {!collapsed && <span>Users</span>}
        </Link>
      </nav>
    </aside>
  );
}
