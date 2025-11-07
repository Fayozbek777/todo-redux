import React from "react";
import TodoForm from "./TodoFrom.jsx";
import TodoList from "./TodoList";
import {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} from "../app/features/api/apiSlice";

const Home = () => {
  const { data: todos = [], isLoading } = useGetTodosQuery();
  const [addTodo] = useAddTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const handleAddTodo = async (title) => {
    if (title.trim()) {
      try {
        await addTodo({ title, completed: false }).unwrap();
      } catch (err) {
        console.error("Add todo error:", err);
      }
    }
  };

  const handleToggle = async (todo) => {
    try {
      await updateTodo({ ...todo, completed: !todo.completed }).unwrap();
    } catch (err) {
      console.error("Update todo error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id).unwrap();
    } catch (err) {
      console.error("Delete todo error:", err);
    }
  };

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Анимированные blob-ы — только в тёмной теме */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none dark:block hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div
          className={`
            backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10
            transition-all duration-500
            bg-white/80 dark:bg-white/10
            border border-gray-200 dark:border-white/20
            hover:shadow-xl dark:hover:shadow-purple-500/20
          `}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-pink-300 dark:via-purple-300 dark:to-indigo-300 bg-clip-text text-transparent drop-shadow-lg">
              To-Do List
            </h1>
            <p className="mt-2 text-gray-600 dark:text-purple-200 text-sm sm:text-base opacity-90">
              Manage your tasks with style
            </p>
          </div>

          <div className="mb-8">
            <TodoForm onAdd={handleAddTodo} />
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-12 h-12 border-4 border-purple-400 dark:border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-600 dark:text-purple-300 text-lg font-medium animate-pulse">
                Yuklanmoqda...
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <TodoList
                todos={todos}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            </div>
          )}

          {!isLoading && todos.length === 0 && (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 bg-gradient-to-br from-purple-200 to-pink-200 dark:from-purple-500 dark:to-pink-500 rounded-full flex items-center justify-center mb-4 opacity-20">
                <span className="text-4xl">Pin</span>
              </div>
              <p className="text-gray-600 dark:text-purple-300 text-lg font-medium">
                Hech narsa yo'q. Yangi vazifa qo'shing!
              </p>
            </div>
          )}
        </div>

        <p className="text-center mt-8 text-gray-500 dark:text-purple-300 text-xs sm:text-sm opacity-70">
          Powered by RTK Query & Tailwind CSS
        </p>
      </div>
    </div>
  );
};

export default Home;
