"use client";

import type React from "react";
import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import ClientSidebar from "./ClientSidebar";
import AdminTopBar from "./AdminTopbar";

type UserRole = "SUPERADMIN" | "OWNER" | "USER" | "client";

interface LayoutProviderProps {
  children: React.ReactNode;
  role?: UserRole; // Pass role as prop
}

export default function LayoutProvider({ 
  children, 
  role = "USER" // Default to USER role
}: LayoutProviderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    console.log("button hit from togglebar");
    setSidebarOpen(!sidebarOpen);
  };

  // Simple role-based sidebar switching
  const isAdminRole = role === "SUPERADMIN" || role === "OWNER";
  
  // Choose which sidebar to show (but use single topbar)
  const SidebarComponent = isAdminRole ? AdminSidebar : ClientSidebar;

  return (
    <div className="flex min-h-screen p-4">
      {/* Render the appropriate sidebar based on role */}
      <SidebarComponent 
        sidebarOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar}
        userRole={role}
      />

      <div className="flex-1 min-w-0 lg:ml-[256px] relative">
        {/* Single topbar for all roles */}
        <AdminTopBar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        <div className="pt-4">{children}</div>
      </div>
    </div>
  );
}