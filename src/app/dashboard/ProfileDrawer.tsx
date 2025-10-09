"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function ProfileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open) {
      const fetchUser = async () => {
        try {
          const res = await fetch("/api/user/profile");
          const data = await res.json();
          setUser(data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchUser();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-end z-50">
      <div className="bg-white w-full max-w-sm h-full shadow-xl p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Profile</h2>
          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : user ? (
          <div>
            <div className="flex flex-col items-center text-center mb-6">
              <img
                src={user.image || "/avatar.png"}
                alt={user.name}
                
                className="h-16 w-16 rounded-full border mb-2"
              />
              <span className="text-sm px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">
                {user.role || "User"}
              </span>
              <p className="text-xs text-gray-500 mt-1">
                Joined On :{" "}
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleString()
                  : "N/A"}
              </p>
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-1">Name</label>
              <input
                type="text"
                value={user.name || ""}
                className="w-full border rounded-md px-3 py-2 text-sm"
                disabled
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-1">Email</label>
              <input
                type="text"
                value={user.email || ""}
                className="w-full border rounded-md px-3 py-2 text-sm"
                disabled
              />
            </div>

            <div className="flex justify-between text-center text-sm mt-6">
              <div>
                <p className="font-semibold">{user.todosCount || 0}</p>
                <p className="text-gray-500">All Todos</p>
              </div>
              <div>
                <p className="font-semibold">{user.upcomingCount || 0}</p>
                <p className="text-gray-500">Upcoming</p>
              </div>
              <div>
                <p className="font-semibold">{user.completedCount || 0}</p>
                <p className="text-gray-500">Completed</p>
              </div>
            </div>

            <button
              onClick={() => (window.location.href = "/api/auth/signout")}
              className="mt-6 w-full py-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200 text-sm"
            >
              Logout
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-500">No profile data found</p>
        )}
      </div>
    </div>
  );
}
