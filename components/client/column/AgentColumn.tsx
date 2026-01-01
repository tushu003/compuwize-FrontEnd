import { Ellipsis } from "lucide-react";
import React from "react";

interface ColumnConfig {
  label: React.ReactNode;
  width: string | number;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

interface AgentReviewData {
  id: number | string;
  agentName: string;
  reviewSource: string;
  reviewType: "Positive" | "Negative" | "Neutral";
  responses: number;
  dateUpdated: string;
  [key: string]: any;
}

export const AgentColumn: ColumnConfig[] = [
  {
    label: "Agent Name",
    width: "auto", // Auto width for content
    accessor: "agentName",
    sortable: true,
    formatter:(value:string)=>(
        <p className="text-sm text-[#909296]">{value}</p>
    )
  },
  {
    label: "Review Source",
    width: "auto", // Auto width for content
    accessor: "reviewSource",
    sortable: true,
     formatter:(value:string)=>(
        <p className="text-sm text-[#909296]">{value}</p>
    )
  },
  {
    label: "Review Type",
    width: "auto", // Auto width for content
    accessor: "reviewType",
    sortable: true,
     formatter:(value:string)=>(
        <p className="text-sm text-[#909296]">{value}</p>
    )
  },
  {
    label: "Responses",
    width: "auto", // Auto width for content
    accessor: "responses",
    sortable: true,
    formatter:(value:number)=>(
        <p className="text-sm text-[#909296]">{value}</p>
    )
  },
  {
    label: "Date Updated",
    width: "auto", // Auto width for content
    accessor: "dateUpdated",
    sortable: true,
    formatter: (value: string) => {
      if (!value) return "-";
      return (
        <p className="text-sm text-[#909296]">
          {new Date(value).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      );
    },
  },
  {
    label: "Action",
    width: "auto", // Auto width for content
    accessor: "action",
    sortable: false,
    formatter: (_: any, row: AgentReviewData) => (
      <button 
        className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          console.log("Action clicked for row:", row);
        }}
      >
        <Ellipsis size={16} className="text-gray-500 hover:text-gray-700" />
      </button>
    ),
  },
];