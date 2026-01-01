"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getMenuItemsByRole } from "./SidebarMenuItems";
import SnapLogo from "../Icons/SnapLogo";
import CloseIcon from "../Icons/CloseIcon";
import LogoutIcon from "../Icons/AdminDashboardIcon/LogoutIcon";
import Settings2Icon from "../Icons/AdminDashboardIcon/Settings2Icon";

const bottomMenu = [
  {
    label: "Settings",
    href: "/admin/dashboard/settings",
    icon: <Settings2Icon className="xl:size-6 size-5" />,
  },
];

interface AdminSidebarProps {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  userRole?: string;
}

export default function AdminSidebar({
  sidebarOpen,
  toggleSidebar,
  userRole = "OWNER",
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleMenuItemClick = (href: string) => {
    if (href) {
      router.push(href);
    }
  };

  // Get menu items based on role
  const menuItems = getMenuItemsByRole(userRole);

  const isLoading = false;

  // Check if current pathname starts with the menu item href
  const isActiveMenuItem = (href: string) => {
    // For dashboard, only exact match
    if (href === "/admin/dashboard") {
      return pathname === "/admin/dashboard";
    }
    // For other routes, exact match or pathname starts with the menu href (for sub-routes)
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <div
        className={`fixed bg-[#202020] lg:bottom-4 lg:top-4 bottom-0 top-0 left-0 lg:left-4 p-3 z-[100] overflow-y-auto custom-scroll xl:w-[240px] lg:w-[230px] w-[220px] transform border border-[#2D2D2D] lg:rounded-[12px] transition-transform duration-300 ease-in-out ${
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
              <p className="text-[#909296] text-xs leading-[132%] tracking-[.06px]">
                {userRole === "SUPERADMIN" ? "Super Admin Panel" : "Admin Panel"}
              </p>
            </div>
            <span onClick={toggleSidebar} className="lg:hidden block cursor-pointer">
              <CloseIcon />
            </span>
          </div>

          {/* Menu Items - Simplified */}
          <nav className="mt-5 flex-1">
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-10 bg-gray-700 rounded-md animate-pulse"
                  />
                ))}
              </div>
            ) : (
              menuItems?.map((item: any, index: number) => {
                const isActive = isActiveMenuItem(item.href);

                return (
                  <div className="mb-2 last:mb-0" key={index}>
                    <button
                      onClick={() => handleMenuItemClick(item?.href)}
                      className={`flex items-center text-sm font-normal duration-300 rounded-[8px] gap-2 leading-[140%] tracking-[0.07px] w-full ${
                        isActive
                          ? "text-white bg-[#FE5000] font-medium border border-[#383A3F]"
                          : "bg-transparent text-[#909296] hover:border-[#FE5000] cursor-pointer hover:text-white"
                      }`}
                    >
                      <div className="w-full">
                        <div className="flex items-center gap-2 px-3 py-2">
                          <span>{item.icon}</span>
                          <span className="truncate">{item.label}</span>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })
            )}
          </nav>

          {/* Bottom Menu with Active State */}
          <div className="flex flex-col gap-2 border-t border-dashed mt-2 pt-2 border-[#383A3F]">
            {bottomMenu.map((item, index) => {
              const isActive = isActiveMenuItem(item.href);
              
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
                  <span className="text-sm truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Logout button */}
          <div className="h-full mt-auto flex">
            <div className="mt-auto w-full bottom-2 rounded-lg overflow-hidden">
              <button
                onClick={() => {
                  // Add logout logic here
                  console.log("Logout clicked");
                  // router.push("/login");
                }}
                className="flex gap-3 px-3 py-2 bottom-0 text-[#4A4C56] hover:bg-red-500/20 w-full hover:text-white cursor-pointer transition-colors duration-300 rounded-lg"
              >
                <LogoutIcon className="xl:size-6 size-5" /> 
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}