import React, { useEffect, useState } from "react";

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface CustomTabsProps<T extends string = string> {
  tabs: TabItem<T>[];
  activeTab?: T; // Make it optional
  onTabChange: (tabId: T) => void;
  className?: string;
  minWidth?: string; // Minimum width for the entire tab container
  storageKey?: string; // localStorage key for persistence
  defaultTab?: T; // Optional default tab if no saved state
}

const CustomTabs = <T extends string = string>({
  tabs,
  activeTab, // Keep as prop for controlled mode
  onTabChange,
  className = "",
  minWidth = "0", // Default minimum width
  storageKey, // Optional storage key for persistence
  defaultTab, // Optional default tab
}: CustomTabsProps<T>) => {
  const [internalActiveTab, setInternalActiveTab] = useState<T | null>(null);
  const [initialized, setInitialized] = useState(false);

  // Determine if we're in controlled or uncontrolled mode
  const isControlled = activeTab !== undefined;
  const currentTab = isControlled ? activeTab : internalActiveTab;

  useEffect(() => {
    if (!initialized) {
      // First load - check for saved state or use default
      let tabToSet: T | null = null;
      
      if (storageKey) {
        try {
          // Load saved tab from localStorage
          const savedTab = localStorage.getItem(storageKey);
          if (savedTab && tabs.some(tab => tab.id === savedTab)) {
            tabToSet = savedTab as T;
          }
        } catch (error) {
          console.warn("Failed to load tab state from localStorage:", error);
        }
      }
      
      // If no saved tab, use defaultTab or first tab
      if (!tabToSet && defaultTab && tabs.some(tab => tab.id === defaultTab)) {
        tabToSet = defaultTab;
      } else if (!tabToSet && tabs.length > 0) {
        tabToSet = tabs[0].id;
      }
      
      if (tabToSet) {
        if (!isControlled) {
          setInternalActiveTab(tabToSet);
        }
        onTabChange(tabToSet);
      }
      
      setInitialized(true);
    }
  }, [storageKey, tabs, defaultTab, onTabChange, isControlled, initialized]);

  useEffect(() => {
    if (storageKey && initialized && currentTab) {
      try {
        // Save current tab to localStorage
        localStorage.setItem(storageKey, currentTab);
      } catch (error) {
        console.warn("Failed to save tab state to localStorage:", error);
      }
    }
  }, [currentTab, storageKey, initialized]);

  const handleTabChange = (tabId: T) => {
    if (!isControlled) {
      setInternalActiveTab(tabId);
    }
    onTabChange(tabId);
  };

  // Don't render until initialized
  if (!initialized || !currentTab) {
    return null; // or a loading skeleton
  }

  return (
    <div className={`${className}`}>
      {/* Desktop/Tablet View - Full width tabs */}
      <div className="hidden md:block rounded-[12px] border border-[#2B2D32] p-2">
        <div className="flex items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => !tab.disabled && handleTabChange(tab.id)}
              disabled={tab.disabled}
              className={`
                flex-1 flex items-center justify-center gap-2 
                py-4 px-6 text-base font-medium transition-all cursor-pointer
                rounded-[8px]
                ${currentTab === tab.id 
                  ? "bg-[#FE5000] text-white font-bold"
                  : "text-[#FFF] hover:bg-[#2B2D32]/50"
                }
                ${tab.disabled ? "opacity-50 cursor-not-allowed" : ""}
              `}
            >
              {tab.icon && <span>{tab.icon}</span>}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile View - Scrollable with min-width */}
      <div className="md:hidden">
        <div 
          className="overflow-x-auto scrollbar-hide rounded-[12px] border border-[#2B2D32] p-2"
          style={{ minWidth }}
        >
          <div className="flex items-center gap-2 min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => !tab.disabled && handleTabChange(tab.id)}
                disabled={tab.disabled}
                className={`
                  relative flex items-center justify-center gap-2 
                  px-4 py-3 text-sm sm:text-base font-medium transition-all cursor-pointer
                  whitespace-nowrap rounded-[8px]
                  ${currentTab === tab.id 
                    ? "text-[#FE5000] font-bold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#FE5000] after:rounded-[8px] after:transition-all"
                    : "text-[#FFF] hover:text-[#FE5000]/80"
                  }
                  ${tab.disabled ? "opacity-50 cursor-not-allowed" : ""}
                `}
                style={{ minWidth: "120px" }} // Minimum width for each tab
              >
                {tab.icon && <span className="text-base">{tab.icon}</span>}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomTabs;