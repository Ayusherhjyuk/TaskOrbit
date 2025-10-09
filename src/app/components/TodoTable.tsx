"use client";
import { useState } from "react";
import { Pencil, Trash2, X } from "lucide-react";

interface TodoTableProps {
  todos: any[];
  mutate: any;
  onRowClick?: (todo: any) => void; // ✅ added optional prop
}

export default function TodoTable({ todos, mutate, onRowClick }: TodoTableProps) {
  const [editingTodo, setEditingTodo] = useState<any | null>(null);
  const [updatedTodo, setUpdatedTodo] = useState({ title: "", description: "", dueDate: "", status: "" });

  const deleteTodo = async (id: string) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    mutate();
  };

  const toggleStatus = async (id: string, status: string) => {
    const newStatus = status === "Upcoming" ? "Completed" : "Upcoming";
    await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    mutate();
  };

  const startEdit = (todo: any) => {
    setEditingTodo(todo);
    setUpdatedTodo({
      title: todo.title,
      description: todo.description,
      dueDate: todo.dueDate,
      status: todo.status,
    });
  };

  const cancelEdit = () => {
    setEditingTodo(null);
  };

  const saveEdit = async () => {
    if (!editingTodo) return;
    await fetch(`/api/todos/${editingTodo._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTodo),
    });
    setEditingTodo(null);
    mutate();
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="text-left py-3 px-4">Todo</th>
            <th className="text-left py-3 px-4">Due Date</th>
            <th className="text-left py-3 px-4">Status</th>
            <th className="text-center py-3 px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
          <tr
          key={todo._id}
          className="border-t hover:bg-gray-50 cursor-pointer transition"
          onClick={() => onRowClick && onRowClick(todo)} // ✅ handle click
        >
              <td className="py-3 px-4">
                {editingTodo?._id === todo._id ? (
                  <input
                    className="w-full border rounded-md px-2 py-1"
                    value={updatedTodo.title}
                    onChange={(e) => setUpdatedTodo({ ...updatedTodo, title: e.target.value })}
                  />
                ) : (
                  <div className="font-medium text-gray-800">{todo.title}</div>
                )}
                <div className="text-gray-500 text-xs">
                  {editingTodo?._id === todo._id ? (
                    <textarea
                      className="w-full border rounded-md px-2 py-1 mt-1"
                      value={updatedTodo.description}
                      onChange={(e) => setUpdatedTodo({ ...updatedTodo, description: e.target.value })}
                    />
                  ) : (
                    todo.description
                  )}
                </div>
              </td>
              <td className="py-3 px-4 text-gray-600">
                {editingTodo?._id === todo._id ? (
                  <input
                    type="datetime-local"
                    className="border rounded-md px-2 py-1"
                    value={updatedTodo.dueDate}
                    onChange={(e) => setUpdatedTodo({ ...updatedTodo, dueDate: e.target.value })}
                  />
                ) : (
                  todo.dueDate
                )}
              </td>
              <td className="py-3 px-4">
                {editingTodo?._id === todo._id ? (
                  <select
                    className="border rounded-md px-2 py-1"
                    value={updatedTodo.status}
                    onChange={(e) => setUpdatedTodo({ ...updatedTodo, status: e.target.value })}
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                  </select>
                ) : (
                  <span
                    onClick={() => toggleStatus(todo._id, todo.status)}
                    className={`cursor-pointer px-2 py-1 rounded-full text-xs font-medium ${
                      todo.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {todo.status}
                  </span>
                )}
              </td>
              <td className="py-3 px-4 text-center">
                <div className="flex justify-center gap-3">
                  {editingTodo?._id === todo._id ? (
                    <>
                      <button
                        className="text-green-600 font-semibold hover:text-green-800"
                        onClick={saveEdit}
                      >
                        Save
                      </button>
                      <button
                        className="text-gray-500 hover:text-gray-700"
                        onClick={cancelEdit}
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => startEdit(todo)}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        className="text-red-500 hover:text-red-700"
                        onClick={() => deleteTodo(todo._id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
