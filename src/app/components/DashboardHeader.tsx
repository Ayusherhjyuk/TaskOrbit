"use client";

import { useState, useEffect } from "react";
import { Bell, Search } from "lucide-react";
import ProfileDrawer from "../dashboard/ProfileDrawer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function DashboardHeader({
  userName,
  lastLogin,
}: {
  userName: string;
  lastLogin: string;
}) {
  const [todos, setTodos] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch("/api/todos", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch todos");
        const data = await res.json();
        const upcomingTodos = data.filter((todo: any) => todo.status === "Upcoming");
        setTodos(upcomingTodos);
      } catch (error) {
        console.error("Error fetching todos:", error);
      }
    };

    fetchTodos();
  }, []);

  return (
    <div className="border-b bg-white relative">
      {/* Header top bar */}
      <header className="flex items-center justify-between px-8 py-3">
        {/* Search Bar */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              placeholder="Search"
              className="border rounded-md pl-9 pr-3 py-1.5 text-sm w-64 outline-none focus:ring-1 focus:ring-gray-300"
            />
          </div>
        </div>

        {/* Notifications + Profile */}
        <div className="flex items-center gap-6">
          {/* Notification bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative focus:outline-none"
            >
              <Bell className="h-5 w-5 text-gray-700" />
              {todos.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-3 w-3 flex items-center justify-center" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 bg-white border rounded-lg shadow-lg z-50 max-h-80 overflow-auto">
                <div className="p-3 text-sm font-semibold border-b text-gray-600">
                  All Notifications
                </div>
                {todos.length > 0 ? (
                  todos.map((todo) => (
                    <div
                      key={todo._id}
                      className="p-3 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer border-b last:border-none"
                    >
                      <div className="flex justify-between items-center">
                        <p className="font-medium">{todo.title}</p>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            todo.status === "Completed"
                              ? "bg-green-100 text-green-600"
                              : "bg-yellow-100 text-yellow-600"
                          }`}
                        >
                          {todo.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(todo.dueDate).toLocaleString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="p-3 text-sm text-gray-500 text-center">
                    No notifications found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ✅ Click Avatar to Open Profile Drawer */}
          <button onClick={() => setOpenProfile(true)} className="focus:outline-none">
            <Avatar className="h-8 w-8 border">
              <AvatarImage src="/avatar.png" alt={userName} />
              <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
            </Avatar>
          </button>
        </div>
      </header>

      {/* Greeting bar */}
      <div className="flex justify-between items-center bg-gray-50 px-8 py-2">
        <h2 className="text-lg font-semibold text-gray-800">Hello, {userName}</h2>
        <span className="text-sm text-gray-500">
          Last Login time: {lastLogin}
        </span>
      </div>

      {/* Profile Drawer */}
      <ProfileDrawer open={openProfile} onClose={() => setOpenProfile(false)} />
    </div>
  );
}
