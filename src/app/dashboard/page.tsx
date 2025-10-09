"use client";

import useSWR from "swr";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { Filter, Plus, X, Calendar, Flag, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import TodoTable from "../components/TodoTable";
import SummaryCards from "../components/SummaryCards";
import DashboardHeader from "../components/DashboardHeader";
import Sidebar from "../components/layout/Sidebar";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DashboardPage() {
  const { data: session } = useSession();
  const { data: todos = [], mutate } = useSWR("/api/todos", fetcher);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<any>(null);

  const [newTodo, setNewTodo] = useState({
    title: "",
    description: "",
    dueDate: "",
    status: "Upcoming",
  });

  const addTodo = async () => {
    if (!newTodo.title.trim()) return alert("Title is required!");
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    });
    mutate();
    setDrawerOpen(false);
    setNewTodo({ title: "", description: "", dueDate: "", status: "Upcoming" });
  };

  const deleteTodo = async (id: string) => {
    if (!confirm("Are you sure you want to delete this todo?")) return;
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    mutate();
    setDetailsOpen(false);
  };

  const total = todos.length;
  const upcoming = todos.filter((t: any) => t.status === "Upcoming").length;
  const completed = todos.filter((t: any) => t.status === "Completed").length;

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col">
        <DashboardHeader
          userName={session?.user?.name || "User"}
          lastLogin={new Date().toLocaleString()}
        />

        <main className="p-6 space-y-6">
          <SummaryCards total={total} upcoming={upcoming} completed={completed} />

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">All Todos</h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-1"
              >
                <Filter size={16} /> Filter
              </Button>
              <Button
                size="sm"
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white"
              >
                <Plus size={16} /> Add Todo
              </Button>
            </div>
          </div>

          {/* Todo Table */}
          <TodoTable
            todos={todos}
            mutate={mutate}
            onRowClick={(todo: any) => {
              setSelectedTodo(todo);
              setDetailsOpen(true);
            }}
          />
        </main>

        {/* ✅ Add Todo Drawer */}
        {drawerOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="fixed top-0 right-0 w-[400px] h-full bg-white shadow-xl z-50 flex flex-col">
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="font-semibold text-lg">Add Todo</h2>
                <button onClick={() => setDrawerOpen(false)}>
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <div className="p-4 flex-1 overflow-auto space-y-3">
                <input
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="Title"
                  value={newTodo.title}
                  onChange={(e) =>
                    setNewTodo({ ...newTodo, title: e.target.value })
                  }
                />
                <textarea
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="Description"
                  value={newTodo.description}
                  onChange={(e) =>
                    setNewTodo({ ...newTodo, description: e.target.value })
                  }
                />
                <input
                  type="datetime-local"
                  className="w-full border rounded-md px-3 py-2"
                  value={newTodo.dueDate}
                  onChange={(e) =>
                    setNewTodo({ ...newTodo, dueDate: e.target.value })
                  }
                />
              </div>

              <div className="p-4 border-t">
                <Button
                  onClick={addTodo}
                  className="bg-green-600 hover:bg-green-700 text-white w-full"
                >
                  Save Todo
                </Button>
              </div>
            </div>
          </>
        )}

        {/* ✅ Todo Details Drawer */}
        {detailsOpen && selectedTodo && (
          <>
            <div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setDetailsOpen(false)}
            />
            <div className="fixed top-0 right-0 w-[420px] h-full bg-white shadow-xl z-50 flex flex-col">
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="font-semibold text-lg">Todo Details</h2>
                <button onClick={() => setDetailsOpen(false)}>
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              <div className="p-5 flex-1 overflow-auto space-y-5">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {selectedTodo.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {new Date(selectedTodo.dueDate).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                    <Flag className="h-4 w-4" />
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        selectedTodo.status === "Completed"
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {selectedTodo.status}
                    </span>
                  </div>

                  {/* Action icons */}
                  <div className="flex gap-3 mt-4 text-gray-500">
                    <Pencil className="h-5 w-5 cursor-pointer hover:text-gray-800" />
                    <Trash2
                      className="h-5 w-5 cursor-pointer hover:text-red-600"
                      onClick={() => deleteTodo(selectedTodo._id)}
                    />
                  </div>
                </div>

                <hr />

                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Description</h4>
                  <p className="text-gray-600 text-sm">
                    {selectedTodo.description || "No description provided."}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
