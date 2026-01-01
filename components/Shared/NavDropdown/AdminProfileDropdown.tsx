
import LogoutIcon from "@/components/Icons/AdminDashboardIcon/LogoutIcon";
import SettingsIcon from "@/components/Icons/AdminDashboardIcon/SettingsIcon";
import ProfileIcon from "@/components/Icons/ProfileIcon";
import Link from "next/link";
import React from "react";

// Import icons from react-icons

const AdminProfileDropdown = () => {
  return (
    <div className="w-[180px] bg-[#202020] rounded-[6px] shadow-xl p-3 animate-fade-in flex flex-col gap-4 border border-[#383A3F] relative overflow-hidden">
      <div className="absolute left-1/2 top-8 -translate-x-1/2 
              w-[250px] h-[33px] 
             bg-[linear-gradient(94deg,rgba(254,80,0,0.31)_18.06%,rgba(64,30,15,0.31)_92.66%)] blur-[98.5px]
              rounded-full">
      </div>
      {/* Logout */}
      <div className="flex flex-col">
        <Link
          href=""
          className="flex items-center gap-2 p-2 rounded-[8px]  hover:bg-[#FE5000] text-[#909296] hover:text-white transition-colors duration-150  cursor-pointer"
        >
          <ProfileIcon className="size-4" />
          <span>Profile</span>
        </Link>
        <Link
          href=""
          className="flex items-center gap-2 p-2 rounded-[8px]  hover:bg-[#FE5000] text-[#909296] hover:text-white transition-colors duration-150  cursor-pointer"
        >
          <SettingsIcon className="size-4" />
          <span>Settings</span>
        </Link>
        <Link
          href=""
          className="flex items-center gap-2 p-2 rounded-[8px]  hover:bg-[#FE5000] text-[#909296] hover:text-white transition-colors duration-150  cursor-pointer"
        >
          <LogoutIcon className="size-4" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
};

export default AdminProfileDropdown;
