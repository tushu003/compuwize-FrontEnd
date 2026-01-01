"use client";
import React, { useEffect, useRef, useState } from "react";
import { Ellipsis, Plus } from "lucide-react";
import CustomModal from "@/components/reusable/CustomModal";
import { useRouter } from "next/navigation";
import OrangeTrash from "@/components/Icons/AdminDashboardIcon/customer-management/OrangeTrash";
import OrangeCross from "@/components/Icons/AdminDashboardIcon/customer-management/OrangeCross";
import RedWarnIcon from "@/components/Icons/AdminDashboardIcon/payment-plan/RedWarnIcon";
import CurrencyInputWithDropdown from "../pages/payment-plan/CurrencyInputWithDropdown";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import { Switch } from "@/components/ui/switch";

// Define ColumnConfig interface
interface ColumnConfig {
  label: React.ReactNode;
  width: string;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

// Separate Action Button Component
const SubscriptionActionButton = ({ rowData }: { rowData: any }) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<"bottom" | "top">(
    "bottom"
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  // State for form fields in edit modal
  const [planName, setPlanName] = useState(rowData.plan || "");
  const [billingCycle, setBillingCycle] = useState(rowData.billingCycle?.toLowerCase() || "monthly");
  const [platform,setPlatform]= useState(rowData.platform?.toLowerCase()|| "Both")
  const [credit,setCredit]=useState(rowData.credit?.toLowerCase()|| "")
  const [replayCredit,setReplayCredit]=useState(rowData.replayCredit?.toLowerCase()|| "");
  const [aiAgent,setAiAgent]=useState(rowData.aiAgent?.toLowerCase()||"");
  const [futureControl,setFutureControl]=useState(rowData.futureControl?.toLowerCase()|| "")
  const [price, setPrice] = useState(rowData.price?.toString() || "");
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeature, setNewFeature] = useState("");

  // Billing cycle options for the dropdown
  const billingCycleOptions = [
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "biannual", label: "Biannual" },
    { value: "yearly", label: "Yearly" },
    { value: "one-time", label: "One-time" },
  ];
  const platformOptions = [
    { value: "both", label: "Both" },
    { value: "facebook", label: "Facebook" },
    { value: "google", label: "Google" },
   
  ];
  const creditsOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];
  const replayCreditOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];
  const aiAgentOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];
  const futureControlOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];

  // Check status for disabling actions
  const isStatusInactive = rowData.status?.toLowerCase() === "inactive";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const dropdownHeight = 100;

      // Check if there's enough space below
      const spaceBelow = viewportHeight - buttonRect.bottom;

      if (spaceBelow < dropdownHeight && buttonRect.top > dropdownHeight) {
        setDropdownPosition("top");
      } else {
        setDropdownPosition("bottom");
      }
    }
  }, [isOpen]);

  const handleEditPlan = () => {
    setIsOpen(false);
    setIsEditModalOpen(true);
  };

  const handleCancelPlan = () => {
    setIsOpen(false);
    setIsCancelModalOpen(true);
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature("");
    }
  };

  const handleEditConfirm = () => {
    console.log("Edit plan:", {
      planName,
      billingCycle,
      price,
      platform,
      credit,
      replayCredit,
      aiAgent,
      futureControl,
      features,
      originalData: rowData
    });
    setIsEditModalOpen(false);
    // Add your API call here to update the plan
  };

  const handleCancelConfirm = () => {
    console.log("Cancel plan:", rowData);
    setIsCancelModalOpen(false);
    // Add your API call here to cancel the plan
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddFeature();
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 hover:bg-[#2D2D2D] rounded flex items-center justify-center cursor-pointer"
      >
        <Ellipsis size={16} className="text-gray-500" />
      </button>

      {isOpen && (
        <div
          className={`fixed bg-[#2D2D2D] rounded-md shadow-lg p-1 z-50 overflow-hidden w-[150px]`}
          style={{
            top:
              dropdownPosition === "top"
                ? `${buttonRef.current?.getBoundingClientRect().top! - 100}px`
                : `${buttonRef.current?.getBoundingClientRect().bottom! + 5}px`,
            left: `${buttonRef.current?.getBoundingClientRect().left! - 130}px`,
          }}
        >
          <button
            onClick={handleEditPlan}
            disabled={isStatusInactive}
            className={`w-full p-2 text-sm text-left rounded-[4px] cursor-pointer ${
              isStatusInactive
                ? "text-gray-500 cursor-not-allowed opacity-50"
                : "text-[#909296] hover:bg-[#1D1D1D]"
            }`}
          >
            Edit Plan
          </button>
          <button
            onClick={handleCancelPlan}
            disabled={isStatusInactive}
            className={`w-full p-2 text-sm text-left hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer ${
              isStatusInactive
                ? "text-gray-500 cursor-not-allowed opacity-50"
                : "text-[#909296] hover:bg-[#1D1D1D]"
            }`}
          >
            Cancel Plan
          </button>
        </div>
      )}

      {/* Edit Plan Modal */}
      <CustomModal
  isOpen={isEditModalOpen}
  onClose={() => setIsEditModalOpen(false)}
  className="max-w-[725px] w-[90%] mx-auto rounded-2xl"
  title="Edit payment plan"
  closeButton={true}
>
  <div className="overflow-y-auto max-h-[calc(100vh-120px)] custom-scrollbar">
    <div className="p-4 md:p-6 border-b border-[#272725] space-y-4">
      {/* first row */}
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex flex-col flex-1 w-full">
          <label
            htmlFor="plan-name"
            className="text-sm text-[#AAAAB0] mb-2"
          >
            Plan Name
          </label>
          <input
            type="text"
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            placeholder="Enter plan name"
            className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] placeholder:text-sm placeholder:text-[#AAAAB0] focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent w-full"
          />
        </div>
        <div className="flex flex-col flex-1 w-full relative z-[100]">
          <label
            htmlFor="billing-cycle"
            className="text-sm text-[#AAAAB0] mb-2"
          >
            Billing Cycle
          </label>
          <CustomDropdown
            options={billingCycleOptions}
            value={billingCycle}
            onChange={setBillingCycle}
            placeholder="Select billing cycle"
            variant="sortby"
            showTickMark={false}
            className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
            menuZIndex="z-[100]"
            parentZIndex="z-[101]"
          />
        </div>
      </div>
      
      {/* Price with Currency Dropdown - 2nd row */}
      <div className="relative z-[90]">
        <label className="block text-sm text-[#909296] mb-2">Price *</label>
        <CurrencyInputWithDropdown
          value={price}
          onChange={(value, currencyCode, currencySymbol) => {
            setPrice(value);
            console.log("Price:", value, currencyCode, currencySymbol);
          }}
          placeholder="Enter price"
          defaultCurrency="US"
          className="w-full"
        />
      </div>

      {/* 3rd row */}
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex flex-col flex-1 w-full relative z-[80]">
          <label className="text-sm text-[#AAAAB0] mb-2">
            Platform
          </label>
          <CustomDropdown
            options={platformOptions}
            value={platform}
            onChange={setPlatform}
            placeholder="Select option"
            variant="sortby"
            showTickMark={false}
            className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
            menuZIndex="z-[80]"
            parentZIndex="z-[81]"
          />
        </div>
        <div className="flex flex-col flex-1 w-full relative z-[70]">
          <label className="text-sm text-[#AAAAB0] mb-2">
            Request Credits
          </label>
          <CustomDropdown
            options={creditsOptions}
            value={credit}
            onChange={setCredit}
            placeholder="Select option"
            variant="sortby"
            showTickMark={false}
            className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
            menuZIndex="z-[70]"
            parentZIndex="z-[71]"
          />
        </div>
      </div>

      {/* 4th row */}
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex flex-col flex-1 w-full relative z-[60]">
          <label className="text-sm text-[#AAAAB0] mb-2">
            Review Reply Credits
          </label>
          <CustomDropdown
            options={replayCreditOptions}
            value={replayCredit}
            onChange={setReplayCredit}
            placeholder="Select option"
            variant="sortby"
            showTickMark={false}
            className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
            menuZIndex="z-[60]"
            parentZIndex="z-[61]"
          />
        </div>
        <div className="flex flex-col flex-1 w-full relative z-[50]">
          <label className="text-sm text-[#AAAAB0] mb-2">
            Total AI Agent
          </label>
          <CustomDropdown
            options={aiAgentOptions}
            value={aiAgent}
            onChange={setAiAgent}
            placeholder="Select option"
            variant="sortby"
            showTickMark={false}
            className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
            menuZIndex="z-[50]"
            parentZIndex="z-[51]"
          />
        </div>
      </div>

      {/* Single dropdown row */}
      <div className="relative z-[40]">
        <label className="text-sm text-[#AAAAB0] mb-2 block">
          AI Agent Feature Control
        </label>
        <CustomDropdown
          options={futureControlOptions}
          value={futureControl}
          onChange={setFutureControl}
          placeholder="Select option"
          variant="sortby"
          showTickMark={false}
          className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
          menuZIndex="z-[40]"
          parentZIndex="z-[41]"
          maxHeight={200}
        />
      </div>

      {/* Features Section */}
      <div>
        <label htmlFor="features" className="text-sm text-[#AAAAB0] mb-2 block">
          Features
        </label>
        
        {/* Display existing features */}
        {features.length > 0 && (
          <div className="mb-3 space-y-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center justify-between bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] px-4 py-2">
                <span className="text-[#C1C2C5] text-sm">{feature}</span>
                <button
                  type="button"
                  onClick={() => setFeatures(features.filter((_, i) => i !== index))}
                  className="text-[#FE5000] hover:text-[#fe5000]/80 text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
        
        {/* Add new feature input with orange plus button */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="flex-1 w-full">
            <input
              type="text"
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a feature..."
              className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] placeholder:text-sm placeholder:text-[#AAAAB0] focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent w-full"
            />
          </div>
          <button
            type="button"
            onClick={handleAddFeature}
            className="h-[56px] w-full sm:w-[56px] flex items-center justify-center bg-[#FE5000] hover:bg-[#fe5000]/80 rounded-[8px] cursor-pointer transition-colors flex-shrink-0"
            title="Add feature"
          >
            <Plus size={24} className="text-white" />
          </button>
        </div>
      </div>

      {/* Switch Rows */}
      <div className="flex flex-col gap-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base md:text-lg text-[#C1C2C5]">Active Plan</h3>
          <Switch />
        </div>
        <div className="flex items-center justify-between">
          <h3 className="text-base md:text-lg text-[#C1C2C5]">Start with free trial?</h3>
          <Switch />
        </div>
      </div>
    </div>

    <div className="sticky bottom-0 bg-[#1d1d1d] z-[999] ">
      <div className="flex flex-col sm:flex-row justify-end gap-3 p-4 md:p-6">
        <button
          onClick={() => setIsEditModalOpen(false)}
          className="text-white text-base font-semibold border border-[#383A3F] py-2 px-6 rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors w-full sm:w-auto"
        >
          Cancel
        </button>
        <button
          onClick={handleEditConfirm}
          className="text-white text-base font-semibold border border-[#FE5000] bg-[#FE5000] hover:bg-[#fe5000]/80 py-2 px-8 rounded-[8px] cursor-pointer transition-colors w-full sm:w-auto"
        >
          Create Plan
        </button>
      </div>
    </div>
  </div>
</CustomModal>

      {/* Cancel Plan Modal */}
      <CustomModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        className="max-w-[500px] rounded-2xl"
      >
        <div className="p-8 flex flex-col justify-center items-center">
          <button
            onClick={() => setIsCancelModalOpen(false)}
            className="bg-[#28211D] h-16 w-16 flex justify-center items-center rounded-full cursor-pointer hover:bg-[#382b23] transition-colors"
          >
            <OrangeTrash />
          </button>
          <h2 className="text-white text-2xl font-semibold my-6 text-center max-w-[246px]">
            Are you sure want to delete this plan?
          </h2>
          <div className="py-4 mx-6 bg-[#321D1F] w-full flex justify-center items-center gap-2 border-l-2 border-[#EB3D4D]">
            <RedWarnIcon />
            <p className="text-sm text-[#EB3D4D]">
              This action cannot be undone
            </p>
          </div>
          <div className="flex justify-center items-center gap-3.5 mt-8 w-full">
            <button
              onClick={() => setIsCancelModalOpen(false)}
              className="text-white text-base font-semibold border border-[#383A3F] w-full py-2 px-6 rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCancelConfirm}
              className="text-white text-base font-semibold border border-[#FE5000] bg-[#FE5000] hover:bg-[#fe5000]/80 py-2 px-8 rounded-[8px] cursor-pointer transition-colors w-full"
            >
              Yes, delete plan
            </button>
          </div>
        </div>
      </CustomModal>
    </div>
  );
};

// Status badge component for Active/Inactive
const StatusBadge = ({ status }: { status: string }) => {
  let textColor = "";
  let borderColor = "";
  let dotColor = "";

  switch (status.toLowerCase()) {
    case "active":
      borderColor = "border-[#2ABA3B]";
      textColor = "text-[#2ABA3B]";
      dotColor = "bg-[#2ABA3B]";
      break;
    case "inactive":
      borderColor = "border-[#EB3D4D]";
      textColor = "text-[#EB3D4D]";
      dotColor = "bg-[#EB3D4D]";
      break;
    default:
      borderColor = "border-gray-400";
      textColor = "text-gray-400";
      dotColor = "bg-gray-400";
  }

  return (
    <p
      className={`${borderColor} ${textColor} border px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2`}
    >
      <span className={`w-1 h-1 rounded-full ${dotColor}`}></span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </p>
  );
};

// Date formatter for "Jan 15, 4:30 PM"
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

export const SubPlanColumn: ColumnConfig[] = [
  {
    label: "No.",
    width: "5%",
    accessor: "no",
    sortable: true,
    formatter: (item: number | string) => {
      const num = typeof item === "string" ? parseInt(item) : item;
      return (
        <div>
          <p className="text-sm text-[#909296]">{num < 10 ? `0${num}` : num}</p>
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
          <p className="text-sm text-[#909296]">{value}</p>
        </div>
      );
    },
  },
  {
    label: "Billing Cycle",
    width: "12%",
    accessor: "billingCycle",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </p>
        </div>
      );
    },
  },
  {
    label: "Price",
    width: "10%",
    accessor: "price",
    sortable: true,
    formatter: (value: number) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            ${value.toLocaleString()}
          </p>
        </div>
      );
    },
  },
  {
    label: "Total Subscriber",
    width: "12%",
    accessor: "totalSubscribers",
    sortable: true,
    formatter: (value: number) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            {value.toLocaleString()}
          </p>
        </div>
      );
    },
  },
  {
    label: "Status",
    width: "12%",
    accessor: "status",
    sortable: true,
    formatter: (value: string) => {
      return <StatusBadge status={value} />;
    },
  },
  {
    label: "Created on",
    width: "15%",
    accessor: "createdAt",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-sm text-[#909296]">{formatDate(value)}</p>
        </div>
      );
    },
  },
  {
    label: "Action",
    accessor: "action",
    width: "10%",
    formatter: (item: string, rowData: any) => {
      return <SubscriptionActionButton rowData={rowData} />;
    },
  },
];

// Example data structure for your table
// export const sampleSubscriptionData = [
//   {
//     no: 1,
//     plan: "Pro",
//     billingCycle: "Monthly",
//     price: 49,
//     totalSubscribers: 200,
//     status: "Active",
//     createdAt: "2024-01-15T16:30:00Z",
//     id: "sub_001",
//   },
//   {
//     no: 2,
//     plan: "Basic",
//     billingCycle: "Yearly",
//     price: 299,
//     totalSubscribers: 150,
//     status: "Inactive",
//     createdAt: "2024-01-14T10:15:00Z",
//     id: "sub_002",
//   },
//   {
//     no: 3,
//     plan: "Pro Plus",
//     billingCycle: "Monthly",
//     price: 99,
//     totalSubscribers: 50,
//     status: "Active",
//     createdAt: "2024-01-13T14:45:00Z",
//     id: "sub_003",
//   },
//   {
//     no: 4,
//     plan: "Basic",
//     billingCycle: "Monthly",
//     price: 29,
//     totalSubscribers: 120,
//     status: "Active",
//     createdAt: "2024-01-12T09:20:00Z",
//     id: "sub_004",
//   },
// ];