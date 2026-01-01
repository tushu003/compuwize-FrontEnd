"use client"

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
// src/features/settings/config/settingsNav.ts
const settingsNavItems = [
  { label: "General", href: "/dashboard/settings/general" },
  // { label: "Review Request", href: "/dashboard/settings/review-request" },
  { label: "Privacy & Security", href: "/dashboard/settings/privacy-security" },
  { label: "Integrations", href: "/dashboard/settings/integrations" },
  { label: "Notifications", href: "/dashboard/settings/notifications" },
] as const;

export default function SettingSideNav() {
  const pathName = usePathname();

  return (
    <nav className="flex w-full flex-col border-b border-[color:var(--Stroke,#272725)] px-4 pb-2 pt-4 md:w-[200px] md:border-b-0 md:border-r md:pb-4 md:sticky md:top-20 md:self-start md:h-fit">
      <div className="flex items-center gap-6 overflow-x-auto md:flex-col md:items-stretch md:gap-3 md:overflow-visible">
        {settingsNavItems.map((item) => {
          const isActive = pathName === item.href;
          return (
            <Link
              key={item.href}
              className={cn(
                "flex items-center gap-2 whitespace-nowrap border-b-2 border-transparent px-1 py-3 text-sm font-medium text-[#AAAAB0] transition-colors hover:text-white md:w-full md:rounded md:border-0 md:px-3 md:py-2",
                isActive &&
                  "text-[#FE5000] border-[#FE5000] md:border-0 md:bg-[#FE5000] md:text-white"
              )}
              href={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
