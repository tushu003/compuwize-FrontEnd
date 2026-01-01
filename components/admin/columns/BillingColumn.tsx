"use client";
import React from "react";
import { Ellipsis } from "lucide-react";

interface ColumnConfig {
  label: React.ReactNode;
  width: any;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

// Format number as two digits: 01, 02, 03, etc.
const formatNumber = (num: number | string) => {
  const number = typeof num === "string" ? parseInt(num) : num;
  return number < 10 ? `0${number}` : number.toString();
};

// Format name: "Sadia Liza" from "sadia liza"
const formatName = (name: string) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Format invoice: "INV_00092323"
const formatInvoice = (invoice: string | number) => {
  if (typeof invoice === "number") {
    return `INV_${invoice.toString().padStart(8, '0')}`;
  }
  return invoice.startsWith('INV_') ? invoice : `INV_${invoice.padStart(8, '0')}`;
};

// Format plan: "Pro Plan", "Starter Plan", etc.
const formatPlan = (plan: string) => {
  const planMap: Record<string, string> = {
    "pro": "Pro Plan",
    "pro plan": "Pro Plan",
    "starter": "Starter Plan", 
    "starter plan": "Starter Plan",
    "professional": "Professional Plan",
    "professional plan": "Professional Plan",
  };
  
  return planMap[plan.toLowerCase()] || plan.charAt(0).toUpperCase() + plan.slice(1);
};

// Format amount: "$56", "$1,234", etc.
const formatAmount = (amount: number) => {
  return `$${amount.toLocaleString()}`;
};

// Format payment method with icon
const formatPaymentMethod = (method: string) => {
  const methodMap: Record<string, { label: string; icon?: string }> = {
    "google pay": { label: "Google Pay" },
    "apple pay": { label: "Apple Pay" },
    "card": { label: "Credit Card" },
    "paypal": { label: "PayPal" },
    "bank transfer": { label: "Bank Transfer" },
  };

  const methodData = methodMap[method.toLowerCase()] || { label: method.charAt(0).toUpperCase() + method.slice(1) };
  
  return (
    <div className="flex items-center gap-2">
      {methodData.icon && (
        <span className="text-lg">{methodData.icon}</span>
      )}
      <span className="text-sm text-[#909296] font-medium">{methodData.label}</span>
    </div>
  );
};

// Format date: "Jan 15, 4:30 PM"
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const month = date.toLocaleString("default", { month: "short" });
  const day = date.getDate();
  const time = date.toLocaleString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${month} ${day}, ${time}`;
};

// Action column with ellipsis icon
const ActionColumn = ({ rowData }: { rowData: any }) => {
  const handleClick = () => {
    console.log("Action clicked for:", rowData);
    // You can add dropdown functionality here if needed
  };

  return (
    <div className="flex items-center justify-center">
      <button
        onClick={handleClick}
        className="p-1 hover:bg-[#2D2D2D] rounded flex items-center justify-center cursor-pointer"
      >
        <Ellipsis size={16} className="text-gray-500" />
      </button>
    </div>
  );
};

// Export column configuration
export const BillingColumn: ColumnConfig[] = [
  {
    label: "No.",
    width: "5%",
    accessor: "no",
    sortable: true,
    formatter: (value: number | string) => {
      return (
        <div>
          <p className="text-sm text-[#909296]">
            {formatNumber(value)}
          </p>
        </div>
      );
    },
  },
  {
    label: "Name",
    width: "12%",
    accessor: "name",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            {formatName(value)}
          </p>
        </div>
      );
    },
  },
  {
    label: "Invoice",
    width: "15%",
    accessor: "invoice",
    sortable: true,
    formatter: (value: string | number) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            {formatInvoice(value)}
          </p>
        </div>
      );
    },
  },
  {
    label: "Plan",
    width: "10%",
    accessor: "plan",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            {formatPlan(value)}
          </p>
        </div>
      );
    },
  },
  {
    label: "Amount",
    width: "10%",
    accessor: "amount",
    sortable: true,
    formatter: (value: number) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            {formatAmount(value)}
          </p>
        </div>
      );
    },
  },
  {
    label: "Method",
    width: "12%",
    accessor: "method",
    sortable: true,
    formatter: (value: string) => {
      return formatPaymentMethod(value);
    },
  },
  {
    label: "Date",
    width: "12%",
    accessor: "date",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-sm text-[#909296]">
            {formatDate(value)}
          </p>
        </div>
      );
    },
  },
  {
    label: "Action",
    width: "8%",
    accessor: "action",
    formatter: (value: any, rowData: any) => {
      return <ActionColumn rowData={rowData} />;
    },
  },
];

// Sample data structure
export const sampleBillingData = [
  {
    no: 1,
    name: "sadia liza",
    invoice: "INV_00092323",
    plan: "Pro",
    amount: 56,
    method: "Google Pay",
    date: "2024-01-15T16:30:00Z",
    status: "Paid",
  },
  {
    no: 2,
    name: "jannatul ferdaus",
    invoice: "INV_00092324",
    plan: "Starter",
    amount: 29,
    method: "Apple Pay",
    date: "2024-01-14T10:15:00Z",
    status: "Paid",
  },
  {
    no: 3,
    name: "john doe",
    invoice: "INV_00092325",
    plan: "Professional",
    amount: 99,
    method: "Credit Card",
    date: "2024-01-13T14:45:00Z",
    status: "Pending",
  },
  {
    no: 4,
    name: "jane smith",
    invoice: "INV_00092326",
    plan: "Starter",
    amount: 29,
    method: "PayPal",
    date: "2024-01-12T09:20:00Z",
    status: "Paid",
  },
  {
    no: 5,
    name: "alexander wang",
    invoice: "INV_00092327",
    plan: "Pro",
    amount: 56,
    method: "Google Pay",
    date: "2024-01-11T11:30:00Z",
    status: "Failed",
  },
  {
    no: 6,
    name: "michael brown",
    invoice: "INV_00092328",
    plan: "Starter",
    amount: 29,
    method: "Apple Pay",
    date: "2024-01-10T13:15:00Z",
    status: "Paid",
  },
  {
    no: 7,
    name: "sarah connor",
    invoice: "INV_00092329",
    plan: "Professional",
    amount: 99,
    method: "Credit Card",
    date: "2024-01-09T09:45:00Z",
    status: "Paid",
  },
  {
    no: 8,
    name: "david wilson",
    invoice: "INV_00092330",
    plan: "Pro",
    amount: 56,
    method: "Bank Transfer",
    date: "2024-01-08T14:20:00Z",
    status: "Pending",
  },
  {
    no: 9,
    name: "emily davis",
    invoice: "INV_00092331",
    plan: "Starter",
    amount: 29,
    method: "Google Pay",
    date: "2024-01-07T16:10:00Z",
    status: "Paid",
  },
  {
    no: 10,
    name: "robert johnson",
    invoice: "INV_00092332",
    plan: "Professional",
    amount: 99,
    method: "Credit Card",
    date: "2024-01-06T12:40:00Z",
    status: "Paid",
  },
];