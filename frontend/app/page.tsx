"use client";

import { useEffect, useState } from "react";
import { Todo, getTodos, createTodo, updateTodo, deleteTodo } from "./lib/api";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load todos once when the page first mounts
  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch(() => setError("Could not reach the backend. Is it running on port 8000?"))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(title: string) {
    const newTodo = await createTodo(title);
    setTodos((prev) => [newTodo, ...prev]);
  }

  async function handleToggle(id: number, completed: boolean) {
    const updated = await updateTodo(id, { completed });
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(id: number) {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex justify-center py-16 px-4">
      <main className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-black mb-6">My Todos</h1>

        <TodoForm onAdd={handleAdd} />

        {loading && <p className="text-zinc-500">Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
            {todos.length === 0 && (
              <p className="text-zinc-400 text-sm">No todos yet — add one above.</p>
            )}
          </ul>
        )}
      </main>
    </div>
  );
}
