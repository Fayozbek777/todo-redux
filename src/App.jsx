import React, { useState, useEffect } from "react";
import { Provider } from "react-redux";
import Home from "./component/Home";
import store from "./app/store/store";

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    // Загружаем из localStorage или по умолчанию тёмная
    return localStorage.getItem("theme") === "light" ? false : true;
  });

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <Provider store={store}>
      <div className={isDark ? "dark" : ""}>
        {/* CSS переменные для плавных переходов */}
        <div
          className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-purple-950 dark:via-indigo-900 dark:to-pink-900 
                     text-gray-900 dark:text-white transition-all duration-700"
          style={{
            "--tw-gradient-stops": isDark
              ? "rgba(59, 7, 100, 1), rgba(79, 70, 229, 1), rgba(157, 23, 77, 1)"
              : "rgba(249, 250, 251, 1), rgba(229, 231, 235, 1)",
          }}
        >
          {/* Кнопка переключения темы */}
          <button
            onClick={toggleTheme}
            className="fixed top-6 right-6 z-50 bg-white dark:bg-white/10 backdrop-blur-md 
                       text-gray-700 dark:text-yellow-300 shadow-lg rounded-full p-3 
                       hover:scale-110 active:scale-95 transition-all duration-300 
                       border border-gray-200 dark:border-white/20"
            aria-label="Toggle theme"
          >
            {isDark ? "Sun" : "Moon"}
          </button>

          <Home />
        </div>
      </div>
    </Provider>
  );
};

export default App;
