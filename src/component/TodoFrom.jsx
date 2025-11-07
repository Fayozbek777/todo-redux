import React, { useState } from "react";
import { Plus } from "lucide-react";

const TodoForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(true);
      setTimeout(() => setError(false), 3000);
      return;
    }
    onAdd(title);
    setTitle("");
    setError(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-col sm:flex-row gap-3"
    >
      <div className="relative flex-1 group">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError(false);
          }}
          placeholder=" "
          className={`
            w-full px-5 py-4 rounded-2xl text-lg font-medium
            bg-gray-100 dark:bg-white/20 backdrop-blur-md
            border ${
              error ? "border-red-400" : "border-gray-300 dark:border-white/30"
            }
            text-gray-900 dark:text-white placeholder-transparent
            focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500
            focus:border-transparent transition-all duration-300 peer
          `}
        />
        <label
          className={`
            absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none
            transition-all duration-300 text-gray-500 dark:text-purple-200
            peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base
            peer-focus:top-3 peer-focus:text-xs
            ${title ? "top-3 text-xs" : ""}
            ${error ? "text-red-400" : ""}
          `}
        >
          Yangi vazifa kiriting...
        </label>
        <div
          className={`absolute inset-0 border-2 border-red-400 rounded-2xl pointer-events-none ${
            error ? "animate-shake opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <button
        type="submit"
        className={`
          relative overflow-hidden px-8 py-4 rounded-2xl shadow-lg
          bg-gradient-to-r from-purple-600 to-pink-600
          hover:from-purple-700 hover:to-pink-700
          text-white font-semibold flex items-center justify-center gap-2
          transform hover:scale-105 active:scale-95 transition-all duration-300
          focus:outline-none focus:ring-4 focus:ring-purple-400/50
        `}
      >
        <Plus className="w-5 h-5" />
        <span>Qo'shish</span>
        <div className="absolute inset-0 -translate-x-full bg-white/20 skew-x-12 transition-transform duration-700 group-hover:translate-x-full" />
      </button>

      {error && (
        <p className="text-red-400 dark:text-red-300 text-sm font-medium mt-1 animate-fade-in">
          Iltimos, vazifa nomini kiriting!
        </p>
      )}
    </form>
  );
};

export default TodoForm;
