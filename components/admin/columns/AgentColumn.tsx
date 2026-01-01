import React from "react";
import { Ellipsis } from "lucide-react";

// Define the column configuration
export const AgentColumn = [
  {
    label: "Agent Name",
    width: "20%",
    accessor: "agentName",
    sortable: true,
    formatter: (value: string, row: any) => (
      <div>
        <p className="text-[#909296] text-sm  ">{value || "....."}</p>
       
      </div>
    ),
  },
  {
    label: "Review Source",
    width: "15%",
    accessor: "reviewSource",
    sortable: true,
    formatter: (value: string) => {
      const sources: Record<string, string> = {
        google: "Google",
        facebook: "Facebook",
        yelp: "Yelp",
        trustpilot: "Trustpilot",
        website: "Website",
      };
      
      return (
        <span className="text-[#909296] text-sm  ">
          {sources[value as keyof typeof sources] || value}
        </span>
      );
    },
  },
  {
    label: "Review Type",
    width: "15%",
    accessor: "reviewType",
    sortable: true,
    formatter: (value: string) => {
      return (
        <span className="text-[#909296] text-sm  ">
          {value}
        </span>
      );
    },
  },
  {
    label: "Responses",
    width: "15%",
    accessor: "responses",
    sortable: true,
    formatter: (value: number) => {
      return (
         <span className="text-[#909296] text-sm  ">
            {value}
         </span>
      );
    },
  },
  {
    label: "Date Updated",
    width: "15%",
    accessor: "dateUpdated",
    sortable: true,
    formatter: (value: string) => {
      const date = new Date(value);
      return (
        <span className="text-[#909296] text-sm  ">
          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      );
    },
  },
  {
    label: "Action",
    width: "10%",
    accessor: "action",
    formatter: (value: any, row: any, isDropdownOpen?: boolean, setIsDropdownOpen?: (open: boolean) => void) => {
      // Note: You'll need to handle the dropdown state in your component
      const handleAction = (action: string, e: React.MouseEvent) => {
        e.stopPropagation();
        console.log(`${action} clicked for agent:`, row.agentName);
        // Add your action logic here
        
        // Close dropdown after action
        if (setIsDropdownOpen) {
          setIsDropdownOpen(false);
        }
      };
      
      const ActionDropdown = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
        if (!isOpen) return null;
        
        return (
          <div className="fixed inset-0 z-50" onClick={onClose}>
            <div 
              className="absolute right-0 top-full mt-1 w-40 bg-[#2D2D2D] border border-[#383A3F] rounded-md shadow-lg z-50"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={(e) => handleAction("edit", e)}
                className="w-full px-3 py-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] hover:text-white rounded-t-md cursor-pointer"
              >
                Edit Agent
              </button>
              <button 
                onClick={(e) => handleAction("view", e)}
                className="w-full px-3 py-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] hover:text-white cursor-pointer"
              >
                View Details
              </button>
              <button 
                onClick={(e) => handleAction("deactivate", e)}
                className="w-full px-3 py-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] hover:text-white cursor-pointer"
              >
                Deactivate
              </button>
              <button 
                onClick={(e) => handleAction("delete", e)}
                className="w-full px-3 py-2 text-sm text-red-400 text-left hover:bg-red-500/10 hover:text-red-300 rounded-b-md cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        );
      };
      
      return (
        <div className="relative">
          {/* This would need to be implemented in your component with state management */}
          <div>
            {/* The actual dropdown toggle and state should be handled in parent component */}
            <button 
              className="p-1.5 hover:bg-[#2D2D2D] rounded-md flex items-center justify-center cursor-pointer transition-colors"
            >
              <Ellipsis size={18} className="text-[#909296]" />
            </button>
          </div>
        </div>
      );
    },
  },
];

 