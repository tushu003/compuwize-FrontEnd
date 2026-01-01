import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

type TabConfig = {
  value: string;
  label: React.ReactNode;
  content: React.ReactNode;
  className?: string;
};

interface CustomTabsProps {
  tabs: TabConfig[];
  defaultValue: string;
}

// Reusable Tabs Component
export default function CustomTabs({ tabs, defaultValue }: CustomTabsProps) {
  return (
    <Tabs defaultValue={defaultValue} className="w-full">
      <TabsList
        className="
          w-full
          rounded-xl
          border border-[#2B2D32]
          [background:#202020]
          min-h-[48px] md:min-h-[72px]
          p-1.5 md:p-2
          flex flex-wrap md:flex-nowrap
          gap-2 md:gap-3
          overflow-x-auto
        "
      >
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className={`
              rounded-lg
              px-3 py-2
              sm:px-4 sm:py-2.5
              md:px-6 md:py-[21px]
              text-xs sm:text-sm md:text-base lg:text-lg
              font-medium leading-[160%]
              text-white
              whitespace-nowrap
              ${tab.className || ""}
            `}
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          className="mt-3 sm:mt-4"
        >
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
