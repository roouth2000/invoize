import React, { useState } from "react";
import SideBar from "../components/SideBar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSidebarToggle = (isOpen) => {
    setIsSidebarOpen(isOpen);
  };

  return (
    <div className="flex h-screen bg-base-100 dark:bg-gray-900">
      <SideBar onToggle={handleSidebarToggle} />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? "ml-72" : "ml-24"}`}>
        <Header />
        <div className="p-5">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
