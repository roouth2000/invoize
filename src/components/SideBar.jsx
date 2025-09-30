import React, { useState } from "react";
import {
  HiOutlineMenuAlt2,
  HiOutlineHome,
  HiOutlineShoppingCart,
  HiOutlineShoppingBag,
  HiServer,
  HiOutlineChevronDown,
  HiOutlineChevronRight,
} from "react-icons/hi";
import { IoMdSettings } from "react-icons/io";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function SideBar({ onToggle }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const { translations } = useLanguage();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    onToggle(!isOpen);
  };

  const toggleProductMenu = () => {
    setIsProductOpen(!isProductOpen);
    if (!isOpen) {
      setIsOpen(true); // Ensure the sidebar expands when clicking the product menu
      onToggle(true);
    }
  };

  return (
    <div
      className={`fixed top-0 left-0 h-screen dark:text-white border-r-2 border-gray-100 overflow-y-auto transition-all duration-300 ${isOpen ? "w-64" : "w-16"
        }`}
    >
      <ul className="p-5 space-y-5">
        <li>
          <button
            onClick={toggleSidebar}
            className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition"
          >
            <HiOutlineMenuAlt2 />
          </button>
        </li>
        <li>
          <Link to="/">
            <button className={`flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition ${isOpen ? "w-52" : ""}`}>
              <HiOutlineHome />
              {isOpen && <span className="text-md font-medium">{translations.home}</span>}
            </button>
          </Link>
        </li>
        <li>
          <Link to="/sales">
            <button className={`flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition ${isOpen ? "w-52" : ""}`}>
              <HiOutlineShoppingCart />
              {isOpen && <span className="text-md font-medium">{translations.sales}</span>}
            </button>
          </Link>
        </li>

        <li>
          <button
            onClick={toggleProductMenu}
            className={`flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition ${isOpen ? "w-52" : ""}`}>
            <HiOutlineShoppingBag />
            {isOpen && <span className="text-md font-medium">{translations.product}</span>}
            {isOpen && (
              <span className="ml-auto">
                {isProductOpen ? <HiOutlineChevronDown /> : <HiOutlineChevronRight />}
              </span>
            )}
          </button>
          {isProductOpen && (
            <ul className="ml-5 mt-2 space-y-2">
              <li>
                <Link to="/product/categories">
                  <button className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition w-full">
                    <span className="text-md font-medium">{translations.categories}</span>
                  </button>
                </Link>
              </li>
              <li>
                <Link to="/product/brands">
                  <button className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition w-full">
                    <span className="text-md font-medium">{translations.brands}</span>
                  </button>
                </Link>
              </li>
              <li>
                <Link to="/product/stock">
                  <button className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition w-full">
                    <span className="text-md font-medium">{translations.stock}</span>
                  </button>
                </Link>
              </li>
            </ul>
          )}
        </li>
        <li>
          <Link to="/order">
            <button className={`flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition ${isOpen ? "w-52" : ""}`}>
              <HiServer />
              {isOpen && <span className="text-md font-medium">{translations.order}</span>}
            </button>
          </Link>
        </li>
        <li>
          <Link to="/settings">
            <button className={`flex items-center space-x-3 p-2 rounded-md hover:bg-gray-200 hover:text-gray-700 transition ${isOpen ? "w-52" : ""}`}>
              <IoMdSettings />
              {isOpen && <span className="text-md font-medium">{translations.settings}</span>}
            </button>
          </Link>
        </li>
      </ul>
    </div>
  );
}
