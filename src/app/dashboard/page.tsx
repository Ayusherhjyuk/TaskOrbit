"use client";

import useSWR from "swr";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import TodoTable from "../components/TodoTable";
import SummaryCards from "../components/SummaryCards";
import DashboardHeader from "../components/DashboardHeader";
import { Filter, Plus } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DashboardPage() {
  const { data: session } = useSession();
  const { data: todos = [], mutate } = useSWR("/api/todos", fetcher);

  const [showForm, setShowForm] = useState(false);
  const [newTodo, setNewTodo] = useState({ title: "", description: "", dueDate: "", status: "Upcoming" });

  const addTodo = async () => {
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    });
    mutate();
    setShowForm(false);
  };

  const total = todos.length;
  const upcoming = todos.filter((t: any) => t.status === "Upcoming").length;
  const completed = todos.filter((t: any) => t.status === "Completed").length;

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader userName={session?.user?.name || "User"} lastLogin="Today"  />

      <main className="px-8 py-4 space-y-6">
        <SummaryCards total={total} upcoming={upcoming} completed={completed} />

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">All Todos</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Filter size={16} /> Filter
            </Button>
            <Button
              size="sm"
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white"
            >
              <Plus size={16} /> Add Todo
            </Button>
          </div>
        </div>

        <TodoTable todos={todos} mutate={mutate} />

        {showForm && (
          <div className="bg-white p-4 rounded-xl shadow-md space-y-3">
            <input
              className="w-full border rounded-md px-3 py-2"
              placeholder="Title"
              value={newTodo.title}
              onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
            />
            <textarea
              className="w-full border rounded-md px-3 py-2"
              placeholder="Description"
              value={newTodo.description}
              onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
            />
            <input
              type="datetime-local"
              className="w-full border rounded-md px-3 py-2"
              onChange={(e) => setNewTodo({ ...newTodo, dueDate: e.target.value })}
            />
            <Button onClick={addTodo} className="bg-green-600 text-white w-full">
              Save Todo
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
