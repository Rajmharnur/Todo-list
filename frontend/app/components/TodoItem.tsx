"use client";

import { Todo } from "../lib/api";

type Props = {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 px-4 py-3">
      <label className="flex items-center gap-3 flex-1 cursor-pointer">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onToggle(todo.id, e.target.checked)}
          className="h-5 w-5 accent-blue-600"
        />
        <span
          className={
            todo.completed
              ? "line-through text-zinc-400"
              : "text-black"
          }
        >
          {todo.title}
        </span>
      </label>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-sm text-red-500 hover:text-red-700 font-medium"
      >
        Delete
      </button>
    </li>
  );
}
