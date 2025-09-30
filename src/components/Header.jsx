import React, { useState } from "react";
import { GoBell } from "react-icons/go";
import { BsSun, BsMoon } from "react-icons/bs";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const [messageCount, setMessageCount] = useState(9);
  const { darkMode, toggleDarkMode } = useTheme();
  const { translations } = useLanguage();

  return (
    <div className="flex justify-between items-center mt-2 p-2 transition-all duration-300">
      <div>
        <h1 className="text-xs text-gray-600 dark:text-gray-400">{translations.welcome}</h1>
        <p className="text-xl text-base-100 font-bold dark:text-gray-400">{translations.name}</p>
      </div>

      <div className="flex items-center space-x-4">
        {/* <div className="hidden md:flex">
          <input
            type="text"
            placeholder="Search for products"
            className="bg-base-100 dark:bg-gray-700 dark:text-white border border-gray-300 dark:border-gray-600 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
          />
        </div> */}

        <button
          onClick={toggleDarkMode}
          className="text-gray-600 dark:text-gray-300 text-2xl transition duration-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 p-1"
        >
          {darkMode ? <BsSun size={18} /> : <BsMoon size={18} />}
        </button>

        <button className="relative text-2xl text-gray-600 dark:text-gray-300">
          <GoBell size={20} />
          {messageCount > 0 && (
            <span className="absolute top-0 right-0 -mt-1 -mr-0 flex justify-center items-center bg-indigo-500 text-white font-semibold text-[8px] w-3 h-3 rounded-full border border-indigo-500">
              {messageCount}
            </span>
          )}
        </button>

        <img
          src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnN8ZW58MHx8MHx8fDA%3D"
          alt="Profile"
          className="w-6 h-6 rounded-full border-2"
        />
      </div>
    </div>
  );
}
