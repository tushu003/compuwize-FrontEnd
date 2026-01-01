"use client";
import { usePathname } from "next/navigation";


import Link from "next/link";

import NotifcationAndProfile from "./NavDropdown/NotifcationAndProfile";
import { FileSearch, MenuIcon, SearchIcon, TypeOutlineIcon } from "lucide-react";
import CloseIcon from "../Icons/CloseIcon";

const menuItems = [
  { label: "Dashboard", href: "/" },
  {
    label: "User Management",
    href: "/user-management",
  },
  {
    label: "Service Management",
    href: "/service-management",
  },
  {
    label: "Orders Management",
    href: "/orders-management",
  },
  {
    label: "Payments & Earnings",
    href: "/payment-and-earnings",
  },
  // {
  //   label: "Reports & Disputes",
  //   href: "/reports-and-disputes",
  // },
  {
    label: "Settings",
    href: "/settings",
  },
  {
    label: "Payment Settings",
    href: "/payment-settings",
  },
  {
    label: "Dispute Resolution",
    href: "/dispute-resolution",
  },
];

interface AdminTopBarProps {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export default function AdminTopBar({
  sidebarOpen,
  toggleSidebar,
}: AdminTopBarProps) {
  const pathname = usePathname();

  const headerLabel = menuItems
    .slice()
    .sort((a, b) => b.href.length - a.href.length)
    .find((menu) => pathname.startsWith(menu.href));

  const pathSegments = pathname.split("/").filter(Boolean);

  return (
    <div className=" flex items-center justify-between sticky top-0 z-50 bg-[#202020] md:p-3 p-2 border border-[#2D2D2D] rounded-[12px]">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 
              w-[250px] h-[33px] 
             bg-[linear-gradient(94deg,rgba(254,80,0,0.31)_18.06%,rgba(64,30,15,0.31)_92.66%)] blur-[98.5px]
              rounded-full">
      </div>
      <div className="flex items-center lg:hidden mr-[240px] lg:mr-0">
        <button onClick={toggleSidebar} className="cursor-pointer">
          {!sidebarOpen && <MenuIcon size={26} />}
        </button>
      </div>
      <div className="flex md:justify-between justify-end items-center  w-full gap-1 ">
        <form className={` w-1/2 relative hidden md:block`}>
          <input
            type="text"
            placeholder="Search integrations..."
            className="lg:h-[56px] md:h-[48px]  w-full pl-12 pr-8 inputDefault"
          />
          <button
            type="submit"
            className="absolute left-3 top-1/2 -translate-y-1/2 transition-all duration-300 cursor-pointer"
          >
            <SearchIcon className="size-6 text-primary-text" />
          </button>
        </form>

        <NotifcationAndProfile />
      </div>
    </div>
  );
}
