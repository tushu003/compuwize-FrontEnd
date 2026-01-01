"use client";
import React, { useState, useRef, useEffect } from "react";
import { Ellipsis } from "lucide-react";
import CustomModal from "@/components/reusable/CustomModal";
import CustomDropdown from "@/components/reusable/CustomDropdown";

interface ColumnConfig {
  label: React.ReactNode;
  width: string;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

// Status badge component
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
    case "trail":
      borderColor = "border-[#DBA016]";
      textColor = "text-[#DBA016]";
      dotColor = "bg-[#DBA016]";
      break;
    case "cancelled":
      borderColor = "border-[#EB3D4D]";
      textColor = "text-[#EB3D4D]";
      dotColor = "bg-[#EB3D4D]";
      break;
    case "expired":
      borderColor = "border-[#909296]";
      textColor = "text-[#909296]";
      dotColor = "bg-[#909296]";
      break;
    default:
      borderColor = "border-gray-400";
      textColor = "text-gray-400";
      dotColor = "bg-gray-400";
  }

  return (
    <div
      className={`${borderColor} ${textColor} border px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2`}
    >
      <span className={`w-1 h-1 rounded-full ${dotColor}`}></span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </div>
  );
};

// Change Plan Modal Component
const ChangePlanModal = ({ 
  isOpen, 
  onClose, 
  currentPlan,
  rowData 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  currentPlan: string;
  rowData: any;
}) => {
  const [selectedPlan, setSelectedPlan] = useState("starter");
  
  // Plan options for radio buttons
  const planOptions = [
    { 
      id: "pro", 
      label: "Pro Plan", 
      description: "For growing businesses with advanced features",
      price: "$49 ",
      features: ["Advanced analytics", "Priority support", "Custom branding"]
    },
    { 
      id: "starter", 
      label: "Starter Plan", 
      description: "Perfect for small businesses starting out",
      price: "$29 ",
      features: ["Basic analytics", "Email support", "Standard features"]
    },
    { 
      id: "professional", 
      label: "Professional Plan", 
      description: "For established businesses with premium needs",
      price: "$99 ",
      features: ["Premium analytics", "24/7 support", "White-label solution"]
    },
  ];

  const handleSave = () => {
    console.log("Changing plan for:", rowData.name, "from", currentPlan, "to", selectedPlan);
    // Add your API call here to update the plan
    onClose();
  };

  const handlePlanChange = (planId: string) => {
    setSelectedPlan(planId);
  };

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[600px] w-[90%] mx-auto rounded-2xl"
      title="Change Subscription Plan"
      closeButton={true}
    >
      <div className="p-6">
        {/* Radio Button Plan Selection */}
        <div className="space-y-4 mb-8">
          {planOptions.map((plan) => (
            <div
              key={plan.id}
              className={`p-4 cursor-pointer transition-all duration-200 border-b border-[#2B2D32]`}
              onClick={() => handlePlanChange(plan.id)}
            >
              <div className="flex items-start gap-3">
                {/* Custom Radio Button with Orange Color */}
                <div className="flex items-start mt-1">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedPlan === plan.id
                        ? "border-[#FE5000]"
                        : "border-[#383A3F]"
                    }`}
                  >
                    {selectedPlan === plan.id && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FE5000]"></div>
                    )}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <h3 className="text-white font-medium text-base">{plan.label}</h3>
                      {selectedPlan === plan.id &&
                        <p className="border border-[#36B22F] text-sm text-[#36B22F] py-1 px-2 rounded-full">current plan</p>
                      }
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold text-lg">{plan.price} <span className="text-sm text-[#909296]">/month</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="text-white text-base font-semibold border border-[#383A3F] py-2 px-6 rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={selectedPlan === currentPlan}
            className="text-white text-base font-semibold border border-[#FE5000] bg-[#FE5000] hover:bg-[#fe5000]/80 py-2 px-8 rounded-[8px] cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save
          </button>
        </div>
      </div>
    </CustomModal>
  );
};

// Helper function to get plan price
const getPlanPrice = (plan: string) => {
  const planPrices: Record<string, string> = {
    "pro": "$49",
    "pro plan": "$49",
    "starter": "$29",
    "starter plan": "$29",
    "professional": "$99",
    "professional plan": "$99",
  };
  
  return planPrices[plan.toLowerCase()] || "$0";
};

// Helper function to format plan name
const formatPlanName = (plan: string) => {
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

// Change Status Modal Component
const ChangeStatusModal = ({ 
  isOpen, 
  onClose, 
  currentStatus,
  rowData 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  currentStatus: string;
  rowData: any;
}) => {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus.toLowerCase());
  const [isSaving, setIsSaving] = useState(false);

  // Status options for the dropdown
  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "trail", label: "Trail" },
    { value: "cancelled", label: "Cancelled" },
    { value: "expired", label: "Expired" },
  ];

  // Status styles configuration matching your StatusBadge component
  const statusStyles = {
    active: {
      borderColor: "border-[#2ABA3B]",
      textColor: "text-[#2ABA3B]",
      dotColor: "bg-[#2ABA3B]",
      showDot: true,
      customClass: "border border-[#2ABA3B] text-[#2ABA3B] px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2"
    },
    trail: {
      borderColor: "border-[#DBA016]",
      textColor: "text-[#DBA016]",
      dotColor: "bg-[#DBA016]",
      showDot: true,
      customClass: "border border-[#DBA016] text-[#DBA016] px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2"
    },
    cancelled: {
      borderColor: "border-[#EB3D4D]",
      textColor: "text-[#EB3D4D]",
      dotColor: "bg-[#EB3D4D]",
      showDot: true,
      customClass: "border border-[#EB3D4D] text-[#EB3D4D] px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2"
    },
    expired: {
      borderColor: "border-[#909296]",
      textColor: "text-[#909296]",
      dotColor: "bg-[#909296]",
      showDot: true,
      customClass: "border border-[#909296] text-[#909296] px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2"
    }
  };

  // Default status style
  const defaultStatusStyle = {
    borderColor: "border-gray-400",
    textColor: "text-gray-400",
    dotColor: "bg-gray-400",
    showDot: true,
    customClass: "border border-gray-400 text-gray-400 px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2"
  };

  const handleSave = () => {
    if (isSaving || selectedStatus === currentStatus.toLowerCase()) return;

    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Changing status for:", rowData.name, "from", currentStatus, "to", selectedStatus);
      setIsSaving(false);
      onClose();
    }, 500);
  };

  const handleStatusChange = (value: string) => {
    setSelectedStatus(value);
  };

  // Format status for display
  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  // Get current plan details
  const currentPlanName = formatPlanName(rowData.plan);
  const currentPlanPrice = getPlanPrice(rowData.plan);

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      className="max-w-[500px] w-[90%] mx-auto rounded-2xl"
      
  
    >
      <div className="p-6">
        <h2 className=" text-2xl text-white font-semibold">Change Subscription Status</h2>
        <div className=" py-6">
        {/* Customer Information */}
            <div className="flex items-center gap-3">
              <p className="text-[#C1C2C5] text-base font-medium">{currentPlanName}</p>
              <p className="border border-[#36B22F] text-sm text-[#36B22F] py-1 px-2 rounded-full">Current Plan</p>
            </div>
        
        <p className=" text-lg text-[#C1C2C5] font-semibold py-3">{currentPlanPrice} <span className=" text-sm text-[#909296]"> /month</span> </p>

        </div>
          
          
        
         
             
         
        

        {/* Current Status Info */}
        <div className=" ">
          <p className="text-sm text-[#909296] mb-3"> Status</p>
          
          <CustomDropdown
            options={statusOptions}
            value={selectedStatus}
            onChange={handleStatusChange}
            variant="status"
            statusStyles={statusStyles}
            defaultStatusStyle={defaultStatusStyle}
            showTickMark={true}
            menuZIndex="z-[100]"
            parentZIndex="z-[101]"
            className="px-4 py-3.5"
          />
          
          {/* Status change note */}
          
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 ">
          <button
            onClick={onClose}
            disabled={isSaving}
            className="text-white text-base font-semibold border border-[#383A3F] py-2 px-6 rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={selectedStatus === currentStatus.toLowerCase() || isSaving}
            className="text-white text-base font-semibold border border-[#FE5000] bg-[#FE5000] hover:bg-[#fe5000]/80 py-2 px-8 rounded-[8px] cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </>
            ) : (
              "Update Status"
            )}
          </button>
        </div>
      </div>
    </CustomModal>
  );
};

// Action dropdown component
const ActionDropdown = ({ rowData }: { rowData: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<"bottom" | "top">("bottom");
  const [isChangePlanModalOpen, setIsChangePlanModalOpen] = useState(false);
  const [isChangeStatusModalOpen, setIsChangeStatusModalOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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
      const dropdownHeight = 250;

      const spaceBelow = viewportHeight - buttonRect.bottom;

      if (spaceBelow < dropdownHeight && buttonRect.top > dropdownHeight) {
        setDropdownPosition("top");
      } else {
        setDropdownPosition("bottom");
      }
    }
  }, [isOpen]);

  const actionItems = [
    { label: "View Detail", onClick: () => console.log("View:", rowData) },
    {
      label: "Change Subscription",
      onClick: () => {
        setIsChangePlanModalOpen(true);
        setIsOpen(false);
      },
    },
    {
      label: "Change Subscription Status",
      onClick: () => {
        setIsChangeStatusModalOpen(true);
        setIsOpen(false);
      },
    },
    {
      label: "Pause subscription",
      onClick: () => console.log("Pause:", rowData),
    },
    {
      label: "Cancel subscription",
      onClick: () => console.log("Cancel:", rowData),
    },
    {
      label: "Delete",
      onClick: () => console.log("Delete:", rowData),
    },
  ];

  return (
    <>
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
            className={`fixed bg-[#2D2D2D] rounded-md shadow-lg p-1 z-50 overflow-hidden w-[220px] transition-all duration-200 ${
              dropdownPosition === "top" ? "animate-slideDown" : "animate-slideUp"
            }`}
            style={{
              top: dropdownPosition === "top"
                ? `${buttonRef.current?.getBoundingClientRect().top! - 250}px`
                : `${buttonRef.current?.getBoundingClientRect().bottom! + 5}px`,
              left: `${buttonRef.current?.getBoundingClientRect().left! - 180}px`,
            }}
          >
            {actionItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  item.onClick();
                  setIsOpen(false);
                }}
                className={`w-full p-2 text-sm text-left hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer text-[#909296] hover:text-white transition-colors duration-150`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Change Plan Modal */}
      <ChangePlanModal
        isOpen={isChangePlanModalOpen}
        onClose={() => setIsChangePlanModalOpen(false)}
        currentPlan={rowData.plan}
        rowData={rowData}
      />

      {/* Change Status Modal */}
      <ChangeStatusModal
        isOpen={isChangeStatusModalOpen}
        onClose={() => setIsChangeStatusModalOpen(false)}
        currentStatus={rowData.status}
        rowData={rowData}
      />
    </>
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

// Format name: "Sadia Liza" from "sadia liza"
const formatName = (name: string) => {
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Export the formatPlanName function for the column formatter
export { formatPlanName };

export const SubscriptionManagementColumn: ColumnConfig[] = [
  {
    label: "No.",
    width: "5%",
    accessor: "no",
    sortable: true,
    formatter: (item: number | string) => {
      const num = typeof item === "string" ? parseInt(item) : item;
      return (
        <div>
          <p className="text-sm text-[#909296]">
            {num < 10 ? `0${num}` : num < 100 ? `${num}` : num}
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
    label: "Plan",
    width: "10%",
    accessor: "plan",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-sm text-[#909296] font-medium">
            {formatPlanName(value)}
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
            ${value.toLocaleString()}
          </p>
        </div>
      );
    },
  },
  {
    label: "Renewal",
    width: "10%",
    accessor: "renewal",
    sortable: true,
    formatter: (value: boolean) => {
      return (
        <div>
          <p className={`text-sm text-[#909296]`}>{value ? "Yes" : "No"}</p>
        </div>
      );
    },
  },
  {
    label: "Start Date",
    width: "12%",
    accessor: "startDate",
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
    label: "Next Billing",
    width: "12%",
    accessor: "nextBilling",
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
    label: "Status",
    width: "12%",
    accessor: "status",
    sortable: true,
    formatter: (value: string) => {
      return <StatusBadge status={value} />;
    },
  },
  {
    label: "Action",
    accessor: "action",
    width: "10%",
    formatter: (item: string, rowData: any) => {
      return <ActionDropdown rowData={rowData} />;
    },
  },
];

// Example data structure with updated plan names
export const sampleSubscriptionManagementData = [
  {
    no: 1,
    name: "sadia liza",
    plan: "Pro",
    amount: 49,
    renewal: true,
    startDate: "2024-01-15T16:30:00Z",
    nextBilling: "2024-02-15T16:30:00Z",
    status: "Active",
    id: "sub_001",
  },
  {
    no: 2,
    name: "jannatul",
    plan: "Starter",
    amount: 29,
    renewal: false,
    startDate: "2024-01-10T10:15:00Z",
    nextBilling: "2024-02-10T10:15:00Z",
    status: "Trail",
    id: "sub_002",
  },
  {
    no: 3,
    name: "john doe",
    plan: "Pro",
    amount: 49,
    renewal: true,
    startDate: "2023-12-20T14:45:00Z",
    nextBilling: "2024-01-20T14:45:00Z",
    status: "Cancelled",
    id: "sub_003",
  },
  {
    no: 4,
    name: "jane smith",
    plan: "Starter",
    amount: 29,
    renewal: true,
    startDate: "2023-11-25T09:20:00Z",
    nextBilling: "2023-12-25T09:20:00Z",
    status: "Expired",
    id: "sub_004",
  },
  {
    no: 5,
    name: "alexander",
    plan: "Professional",
    amount: 99,
    renewal: true,
    startDate: "2024-01-05T11:30:00Z",
    nextBilling: "2024-02-05T11:30:00Z",
    status: "Active",
    id: "sub_005",
  },
  {
    no: 6,
    name: "michael brown",
    plan: "Starter",
    amount: 29,
    renewal: false,
    startDate: "2023-10-15T13:15:00Z",
    nextBilling: "2023-11-15T13:15:00Z",
    status: "Trail",
    id: "sub_006",
  },
  {
    no: 7,
    name: "sarah connor",
    plan: "Professional",
    amount: 129,
    renewal: true,
    startDate: "2024-01-20T09:45:00Z",
    nextBilling: "2024-02-20T09:45:00Z",
    status: "Active",
    id: "sub_007",
  },
  {
    no: 8,
    name: "david wilson",
    plan: "Pro",
    amount: 49,
    renewal: false,
    startDate: "2024-01-18T14:20:00Z",
    nextBilling: "2024-02-18T14:20:00Z",
    status: "Trail",
    id: "sub_008",
  },
];