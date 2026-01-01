"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { useState } from "react";

import LogoutIcon from "../Icons/AdminDashboardIcon/LogoutIcon";
import { MdClose } from "react-icons/md";
import { getMenuItemsByRole } from "./SidebarMenuItems";
import SnapLogo from "../Icons/SnapLogo";
import CloseIcon from "../Icons/CloseIcon";
import GearIcon from "../Icons/GearIcon";
import SupportIcon from "../Icons/SupportIcon";
import PaymentIcon from "../Icons/PaymentIcon";

const bottomMenu = [
  {
    label: "Support",
    href: "/",
    icon: <SupportIcon className="xl:size-5 size-4" />,
  },
  {
    label: "Settings",
    href: "/dashboard/settings/general",
    icon: <GearIcon className="xl:size-5 size-4" />,
  },
  {
    label: "Payment",
    href: "/",
    icon: <PaymentIcon className="xl:size-5 size-4" />,
  },
];

interface ClientSidebarProps {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export default function ClientSidebar({
  sidebarOpen,
  toggleSidebar,
}: ClientSidebarProps) {
  const pathname = usePathname();
  const [subMenuOpen, setSubMenuOpen] = useState("");
  const [subMenuChildrenOpen, setSubMenuChildrenOpen] = useState("");
  const route = useRouter();

  const handleSubMenu = (id: string, href: string, hasChild: boolean) => {
    setSubMenuOpen((prev) => (prev === id ? "" : id));

    if (!hasChild) {
      route.push(`${href}`);
    }
  };

  const handleSubMenuButton = (href: string, id: string) => {
    if (href) {
      route.push(`${href}`);
    }
    setSubMenuChildrenOpen((prev) => (prev === id ? "" : id));
  };

  const handleChildMenuButton = (href: string) => {
    route.push(`${href}`);
  };

  const type = "USER";

  const baseMenuItems = getMenuItemsByRole(type);

  const menuItems = baseMenuItems;

  const isLoading = false;

  
  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <div
        className={`fixed  bg-[#202020] lg:bottom-4 lg:top-4 bottom-0 top-0 left-0 lg:left-4 p-3 z-[100] overflow-y-auto custom-scroll xl:w-[240px] lg:w-[230px] w-[220px] transform border border-[#2D2D2D] lg:rounded-[12px] transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-[240px]"
        } lg:translate-x-0`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex justify-between items-center border-b pb-3 border-dashed border-[#383A3F]">
            <div className="flex flex-col gap-2">
              <Link href="/dashboard" className="">
                <SnapLogo />
              </Link>
              <p className="textColor text-xs leading-[132%] tracking-[.06px]">
                Review Management
              </p>
            </div>
            <span onClick={toggleSidebar} className="lg:hidden block">
              <CloseIcon />
            </span>
          </div>

          {/* Menu Items */}
          <nav className="mt-5">
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-10 bg-gray-200 rounded-md animate-pulse"
                  />
                ))}
              </div>
            ) : (
              menuItems?.map((item: any, index: number) => {
                // Check if item itself is active (exact match)
                const isItemActive = pathname === item.href || (item.href === "/dashboard" && pathname === "/dashboard");
                
                // Check if any child route is active
                let isChildActive = false;
                if (item.hasChild) {
                  // Get all possible child routes
                  const allChildRoutes = item.subMenu?.flatMap((sub: any) => [
                    sub.subHref,
                    ...(sub.children?.map((child: any) => child.href) || [])
                  ]).filter(Boolean) || [];
                  
                  // Check if current path matches any child route
                  isChildActive = allChildRoutes.some((childRoute: string) => 
                    pathname === childRoute || pathname.startsWith(childRoute + '/')
                  );
                }

                // For items WITH children (like Reviews): ALWAYS border when active
                const isMenuOpen = item?.id === subMenuOpen;
                const shouldShowBorder = (isItemActive || isChildActive || isMenuOpen) && item.hasChild;
                
                // For items WITHOUT children (like Dashboard): normal behavior (background)
                const shouldShowBackground = (isItemActive || isMenuOpen) && !item.hasChild;

                return (
                  <div className="mb-2 last:mb-0" key={index}>
                    <button
                      onClick={() =>
                        handleSubMenu(item?.id, item?.href, item?.hasChild)
                      }
                      className={`flex items-center text-sm font-normal duration-300 rounded-[8px] gap-2 leading-[140%] text-[#909296] tracking-[0.07px] w-full ${
                        shouldShowBackground
                          ? "text-white bg-[#FE5000] font-medium border border-[#383A3F]"  // Items without children: orange background
                          : shouldShowBorder
                          ? "text-white border border-[#FE5000] bg-transparent font-medium"  // Items with children: orange border only
                          : "bg-transparent text-[#909296] hover:border-[#FE5000] cursor-pointer hover:text-white border border-transparent"  // Normal
                      }`}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between gap-2 px-3 py-2">
                          <div className="flex items-center gap-2">
                            <span>{item.icon}</span>
                            <span className="">{item.label}</span>
                          </div>
                          {item?.iconTwo && (
                            <div
                              className={`${
                                isMenuOpen
                                  ? "rotate-180 duration-300 text-white"
                                  : "rotate-0 duration-300"
                              }`}
                            >
                              <span>{item?.iconTwo}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </button>

                    {/* Tree Structure Submenu */}
                    {item?.subMenu?.length > 0 && item.id === subMenuOpen && (
                      <div className="relative pt-3">
                        {/* Vertical line connector */}
                        <div className="absolute left-[20px] top-0 bottom-6 w-[1px] bg-[#383A3F]"></div>

                        {item.subMenu?.map((sub: any, subIndex: number) => {
                          const subChildHref = sub?.children?.map(
                            (child) => child?.href
                          );
                          
                          // Check if submenu or any child is active
                          const subMenuActive = 
                            pathname === sub.subHref || 
                            (subChildHref && subChildHref.some(
                              (childHref) => 
                                pathname === childHref || 
                                pathname.startsWith(childHref + '/')
                            ));

                          const isLastItem = subIndex === item.subMenu.length - 1;

                          return (
                            <div key={subIndex} className="relative flex items-center justify-center mb-3 ">
                              {/* Curved connector */}
                              <div className="absolute left-[20px] top-[8px] w-4 h-3 border-l border-b border-[#383A3F] rounded-bl-[8px]"></div>

                              <button
                                onClick={() =>
                                  handleSubMenuButton(sub.subHref, sub.id)
                                }
                                className={`relative cursor-pointer flex items-center  gap-2 px-3 py-2 rounded-[8px] text-sm font-normal w-full max-w-[140px] transition-all duration-300 ${
                                  subMenuActive
                                    ? "bg-[#FE5000] text-white font-medium"  // Children always orange background
                                    : "text-[#909296] hover:text-white hover:bg-[#2D2D2D]"
                                }`}
                              >
                                <span>{sub.subLabel}</span>
                                {sub?.iconTwo && (
                                  <span
                                    className={`ml-auto ${
                                      sub?.id === subMenuChildrenOpen
                                        ? "rotate-180 duration-300"
                                        : "rotate-0 duration-300"
                                    }`}
                                  >
                                    {item?.iconTwo}
                                  </span>
                                )}
                              </button>

                              {/* Nested children */}
                              {sub?.children?.length > 0 &&
                                sub?.id === subMenuChildrenOpen && (
                                  <div className="relative pl-6 mt-2">
                                    <div className="absolute left-[17px] top-0 bottom-3 w-[1px] bg-[#383A3F]"></div>

                                    {sub?.children?.map((child: any, childIndex: number) => {
                                      const subChildActive = 
                                        pathname === child.href || 
                                        pathname.startsWith(child.href + '/');

                                      return (
                                        <div key={child?.id} className="relative mb-2">
                                          <div className="absolute left-[-7px] top-[14px] w-3 h-3 border-l border-b border-[#383A3F] rounded-bl-[6px]"></div>

                                          <button
                                            onClick={() =>
                                              handleChildMenuButton(child.href)
                                            }
                                            className={`relative cursor-pointer text-start px-3 py-2 rounded-[8px] text-sm font-normal w-full transition-all duration-300 ${
                                              subChildActive
                                                ? "bg-[#FE5000] text-white font-medium"  // Children always orange background
                                                : "text-[#909296] hover:text-white hover:bg-[#2D2D2D]"
                                            }`}
                                          >
                                            {child?.label}
                                          </button>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </nav>
          <div className="flex flex-col gap-2 border-t border-dashed mt-2 pt-2 border-[#383A3F] ">
            {bottomMenu.map((item, index) => {
              const isActive = pathname === item.href;
              
              return (
                <Link
                  href={item.href}
                  key={index}
                  className={`px-3 py-2 transition-colors flex items-center text-sm font-normal duration-300 rounded-[8px] gap-2 leading-[140%] tracking-[0.07px] w-full ${
                    isActive
                      ? "text-white bg-[#FE5000] font-medium border border-[#383A3F]"
                      : "text-[#909296] hover:text-white hover:bg-[#2D2D2D]"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Logout button */}
          <div className="h-full mt-auto flex">
            <div className="mt-auto w-full bottom-2 rounded-lg overflow-hidden">
              <button className="flex gap-3 px-3 py-2 bottom-0 text-[#4A4C56] hover:bg-red-500/20 w-full hover:text-white cursor-pointer transition-colors duration-300 rounded-lg">
                <LogoutIcon className="xl:size-6 size-5" /> <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}