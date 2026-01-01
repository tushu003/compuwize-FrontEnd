import DownloadIcon from "@/components/Icons/AdminDashboardIcon/customer-management/DownloadIcon";
import { Download } from "lucide-react";
import React from "react";

interface ColumnConfig {
  label: React.ReactNode;
  width: string | number;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

export const PaymentColumns: ColumnConfig[] = [
  {
    label: "Invoice",
    width: "180px",
    accessor: "invoice",
    sortable: true,
    formatter: (value: string) => (
      <p className="text-sm   text-[#909296]">{value}</p>
    ),
  },
  {
    label: "Date",
    width: "120px",
    accessor: "date",
    sortable: true,
    formatter: (value: string) => (
      <p className="text-sm text-[#909296]">
        {new Date(value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </p>
    ),
  },
  {
    label: "Plan Name",
    width: "150px",
    accessor: "planName",
    sortable: true,
    formatter: (value: string) => (
      <p className="text-sm text-[#909296]">{value}</p>
    ),
  },
  {
    label: "Method",
    width: "140px",
    accessor: "method",
    sortable: true,
    formatter: (value: string) => {
      // Capitalize method names
      const formattedMethod = value
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
      
      return <p className="text-sm text-[#909296]">{formattedMethod}</p>;
    },
  },
  {
    label: "Amount",
    width: "120px",
    accessor: "amount",
    sortable: true,
    formatter: (value: number) => (
      <p className="text-sm  text-[#909296]">
        ${value.toFixed(2)}
      </p>
    ),
  },
  {
    label: "Action",
    width: "100px",
    accessor: "action",
    sortable: false,
    formatter: (_: any, row: any) => (
      <button
        className="p-2   rounded-lg transition-colors cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          console.log("Download invoice:", row.invoice);
          // Add your download logic here
        }}
        title="Download Invoice"
      >
       <DownloadIcon/>  
      </button>
    ),
  },
];

// Sample data for this column configuration
export const samplePaymentData = [
  {
    id: 1,
    invoice: "INV_00092323",
    date: "2024-06-01",
    planName: "Pro plan",
    method: "google pay",
    amount: 49.00,
  },
  {
    id: 2,
    invoice: "INV_00092324",
    date: "2024-06-02",
    planName: "Basic plan",
    method: "apple pay",
    amount: 29.00,
  },
  {
    id: 3,
    invoice: "INV_00092325",
    date: "2024-06-03",
    planName: "Enterprise plan",
    method: "card",
    amount: 99.00,
  },
];