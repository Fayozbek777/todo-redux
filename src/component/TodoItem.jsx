import React from "react";
import { Trash2, Check } from "lucide-react";
import { format } from "date-fns";

const TodoItem = ({ todo, onToggle, onDelete }) => {
  const formattedDate = format(
    new Date(todo.createdAt || Date.now()),
    "dd MMM, HH:mm"
  );

  return (
    <li
      className={`
        animate-in fade-in slide-in-from-top-2 duration-300
        group relative overflow-hidden rounded-2xl p-4 shadow-sm
        transition-all duration-300 ease-out
        hover:shadow-lg hover:-translate-y-1
        bg-gray-50/80 dark:bg-white/10
        backdrop-blur-md
        border border-gray-200 dark:border-white/20
        hover:bg-gray-100 dark:hover:bg-white/15
        hover:dark:shadow-purple-500/10
        ${todo.completed ? "opacity-90" : ""}
      `}
    >
      {/* Shine эффект только в тёмной теме */}
      <div className="hidden dark:block absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 transition-transform duration-700 group-hover:translate-x-full" />

      <div className="flex items-center justify-between gap-4">
        {/* Checkbox + Title */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            onClick={() => onToggle(todo)}
            className={`
              w-6 h-6 rounded-lg border-2 cursor-pointer
              transition-all duration-300 flex items-center justify-center
              ${
                todo.completed
                  ? "bg-gradient-to-br from-purple-500 to-pink-500 border-transparent"
                  : "border-gray-300 dark:border-white/40 hover:border-purple-400"
              }
            `}
          >
            {todo.completed && (
              <Check className="w-4 h-4 text-white animate-pop-in" />
            )}
          </div>

          <span
            className={`
              flex-1 text-lg font-medium transition-all duration-300
              ${
                todo.completed
                  ? "line-through text-gray-400 dark:text-purple-300/70"
                  : "text-gray-900 dark:text-white"
              }
            `}
          >
            {todo.title}
          </span>
        </div>

        {/* Date + Delete */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 dark:text-purple-300/70 hidden sm:block">
            {formattedDate}
          </span>

          <button
            onClick={() => onDelete(todo.id)}
            className={`
              p-2 rounded-lg transition-all duration-300
              text-red-500 dark:text-red-400
              hover:text-red-600 dark:hover:text-red-300
              hover:bg-red-50 dark:hover:bg-red-500/10
              active:scale-90
              focus:outline-none focus:ring-2 focus:ring-red-400/50
            `}
            aria-label="Delete todo"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <span className="text-xs text-gray-500 dark:text-purple-300/60 block sm:hidden mt-2">
        {formattedDate}
      </span>
    </li>
  );
};

export default TodoItem;
