"use client";
import React, { useEffect, useRef, useState } from "react";
import { Ellipsis } from "lucide-react";
import CustomModal from "@/components/reusable/CustomModal";

// Define ColumnConfig interface in this same file
interface ColumnConfig {
  label: React.ReactNode;
  width: string;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

// Status badge component with active, trail, and expired
const StatusBadge = ({ status }: { status: string }) => {
  let textColor = "";
  let borderColor = "";
  let dotColor = "";
  let bgColor = "";

  switch (status.toLowerCase()) {
    case "active":
      borderColor = "border-[#2ABA3B]";
      textColor = "text-[#2ABA3B]";
      dotColor = "bg-[#2ABA3B]";
      break;
    case "trail":
      borderColor = "border-[#D39C3D]";
      textColor = "text-[#D39C3D]";
      dotColor = "bg-[#D39C3D]";
      break;
    case "expired":
      borderColor = "border-[#A42AF9]";
      textColor = "text-[#A42AF9]";
      dotColor = "bg-[#A42AF9]";
      break;
    default:
      borderColor = "border-gray-400";
      textColor = "text-gray-400";
      dotColor = "bg-gray-400";
  }

  return (
    <p
      className={`${borderColor} ${textColor} ${bgColor} border px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2`}
    >
      <span className={`w-2 h-2 rounded-full ${dotColor}`}></span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </p>
  );
};

// Format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

// Format date
const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const SubscriptionColumns: ColumnConfig[] = [
  {
    label: "No",
    width: "5%",
    accessor: "no",
    sortable: true,
    formatter: (item: number | string) => (
      <div>
        <p className="text-sm text-[#909296] ">{item}</p>
      </div>
    ),
  },
  {
    label: "Name",
    width: "15%", // Increased width since no email
    accessor: "name",
    sortable: true,
    formatter: (item: string) => {
      const name = item || "Unknown";

      return (
        <div>
          <p className="text-[#909296] text-sm  ">{name}</p>
        </div>
      );
    },
  },
  {
    label: "Plan",
    width: "12%",
    accessor: "plan",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-[#909296] text-sm  ">{value || "Basic"}</p>
        </div>
      );
    },
  },
  {
    label: "Amount",
    width: "10%",
    accessor: "amount",
    sortable: true,
    formatter: (value: number | string) => (
      <div>
        <p className="text-[#909296] text-sm  ">
          {typeof value === 'number' ? formatCurrency(value) : value}
        </p>
       
      </div>
    ),
  },
  {
    label: "Renewal",
    width: "10%",
    accessor: "renewal",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-[#909296] text-sm  ">{value || "Monthly"}</p>
        </div>
      );
    },
  },
  {
    label: "Start Date",
    width: "10%",
    accessor: "startDate",
    sortable: true,
    formatter: (value: string) => {
      return <span className="text-[#909296] text-sm">{formatDate(value)}</span>;
    },
  },
  {
    label: "Next Billing",
    width: "12%", // Slightly increased
    accessor: "nextBilling",
    sortable: true,
    formatter: (value: string) => {
      return <span className="text-[#909296] text-sm">{formatDate(value)}</span>;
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
    width: "9%",
    formatter: (item: string, rowData: any) => {
      const ActionButton = () => {
        const [isOpen, setIsOpen] = useState(false);
        const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
        const [isEditModalOpen, setIsEditModalOpen] = useState(false);
        const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
        const [dropdownPosition, setDropdownPosition] = useState<
          "bottom" | "top"
        >("bottom");
        const dropdownRef = useRef<HTMLDivElement>(null);
        const buttonRef = useRef<HTMLButtonElement>(null);

        // Check status for disabling actions
        const isStatusExpired = rowData.status?.toLowerCase() === "expired";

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
          return () =>
            document.removeEventListener("mousedown", handleClickOutside);
        }, []);

        useEffect(() => {
          if (isOpen && buttonRef.current) {
            const buttonRect = buttonRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const dropdownHeight = 130; // Approximate height of dropdown

            // Check if there's enough space below
            const spaceBelow = viewportHeight - buttonRect.bottom;

            if (
              spaceBelow < dropdownHeight &&
              buttonRect.top > dropdownHeight
            ) {
              setDropdownPosition("top");
            } else {
              setDropdownPosition("bottom");
            }
          }
        }, [isOpen]);

        const handleDetailsClick = () => {
          setIsOpen(false);
          setIsDetailsModalOpen(true);
        };

        const handleEditClick = () => {
          if (isStatusExpired) return; // Disable edit for expired

          setIsOpen(false);
          setIsEditModalOpen(true);
        };

        const handleCancelClick = () => {
          setIsOpen(false);
          setIsCancelModalOpen(true);
        };

        const handleEditModalSave = () => {
          console.log("Save changes for:", rowData);
          setIsEditModalOpen(false);
        };

        const handleCancelConfirm = () => {
          console.log("Cancel subscription:", rowData);
          setIsCancelModalOpen(false);
        };

        return (
          <div className="relative" ref={dropdownRef}>
            <button
              ref={buttonRef}
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 hover:bg-[#2D2D2D] rounded flex items-center justify-center"
            >
              <Ellipsis size={16} className="text-gray-500" />
            </button>

            {isOpen && (
              <div
                className={`fixed bg-[#2D2D2D] rounded-md shadow-lg p-1 z-50 overflow-hidden w-[170px]`}
                style={{
                  top:
                    dropdownPosition === "top"
                      ? `${
                          buttonRef.current?.getBoundingClientRect().top! - 130
                        }px`
                      : `${
                          buttonRef.current?.getBoundingClientRect().bottom! + 5
                        }px`,
                  left: `${
                    buttonRef.current?.getBoundingClientRect().left! - 140
                  }px`,
                }}
              >
                <button
                  onClick={handleDetailsClick}
                  className="w-full p-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer"
                >
                  View Details
                </button>
                <button
                  onClick={handleEditClick}
                  disabled={isStatusExpired}
                  className={`w-full p-2 text-sm text-left rounded-[4px] cursor-pointer ${
                    isStatusExpired
                      ? "text-gray-500 cursor-not-allowed opacity-50"
                      : "text-[#909296] hover:bg-[#1D1D1D]"
                  }`}
                >
                  Edit Plan
                </button>
                <button
                  onClick={handleCancelClick}
                  disabled={isStatusExpired}
                  className={`w-full p-2 text-sm text-left rounded-[4px] cursor-pointer ${
                    isStatusExpired
                      ? "text-gray-500 cursor-not-allowed opacity-50"
                      : "text-[#FF6B6B] hover:bg-[#1D1D1D]"
                  }`}
                >
                  Cancel
                </button>
              </div>
            )}

            {/* Details Modal */}
            <CustomModal
              isOpen={isDetailsModalOpen}
              onClose={() => setIsDetailsModalOpen(false)}
              className="max-w-[800px] rounded-2xl"
              closeButton={true}
              title="Subscription Details"
            >
              <div className="p-6 border-b border-[#272725]">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm text-[#909296] mb-3">SUBSCRIBER INFO</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-[#AAAAB0]">Name</p>
                        <p className="text-white text-sm">{rowData.name || "-"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#AAAAB0]">Email</p>
                        <p className="text-white text-sm">{rowData.email || "-"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#AAAAB0]">Plan</p>
                        <p className="text-white text-sm">{rowData.plan || "-"}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm text-[#909296] mb-3">BILLING INFO</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-[#AAAAB0]">Amount</p>
                        <p className="text-white text-sm">{formatCurrency(rowData.amount || 0)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#AAAAB0]">Renewal</p>
                        <p className="text-white text-sm">{rowData.renewal || "-"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#AAAAB0]">Next Billing</p>
                        <p className="text-white text-sm">{formatDate(rowData.nextBilling)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="py-5 px-6 flex items-center justify-end gap-3">
                <button
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="text-base text-[#909296] font-semibold py-2 px-6 bg-transparent border border-[#272725] rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
                >
                  Close
                </button>
              </div>
            </CustomModal>

            {/* Edit Plan Modal */}
            <CustomModal
              isOpen={isEditModalOpen}
              onClose={() => setIsEditModalOpen(false)}
              className="max-w-[600px] rounded-2xl"
              closeButton={true}
              title="Edit Subscription Plan"
            >
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-xs text-[#AAAAB0] mb-1">
                      Plan Type
                    </label>
                    <select
                      className="w-full text-sm text-white p-2 bg-[#2D2D2D] rounded-[8px] focus:outline-none focus:ring-1 focus:ring-[#FE5000]"
                      defaultValue={rowData.plan?.toLowerCase() || "basic"}
                    >
                      <option value="basic">Basic Plan</option>
                      <option value="pro">Pro Plan</option>
                      <option value="enterprise">Enterprise Plan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#AAAAB0] mb-1">
                      Renewal Period
                    </label>
                    <select
                      className="w-full text-sm text-white p-2 bg-[#2D2D2D] rounded-[8px] focus:outline-none focus:ring-1 focus:ring-[#FE5000]"
                      defaultValue={rowData.renewal?.toLowerCase() || "monthly"}
                    >
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs text-[#AAAAB0] mb-1">
                    Status
                  </label>
                  <select
                    className="w-full text-sm text-white p-2 bg-[#2D2D2D] rounded-[8px] focus:outline-none focus:ring-1 focus:ring-[#FE5000]"
                    defaultValue={rowData.status?.toLowerCase() || "active"}
                  >
                    <option value="active">Active</option>
                    <option value="trail">Trail</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
              </div>
              <div className="py-5 px-6 flex items-center justify-end gap-3 border-t border-[#272725]">
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-base text-[#909296] font-semibold py-2 px-6 bg-transparent border border-[#272725] rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditModalSave}
                  className="text-base text-white font-semibold py-2 px-6 bg-[#FE5000] rounded-[8px] cursor-pointer hover:bg-[#E64800] transition-colors"
                >
                  Update Plan
                </button>
              </div>
            </CustomModal>

            {/* Cancel Subscription Modal */}
            <CustomModal
              isOpen={isCancelModalOpen}
              onClose={() => setIsCancelModalOpen(false)}
              className="max-w-[500px] rounded-2xl"
              closeButton={true}
              title="Cancel Subscription"
            >
              <div className="p-6">
                <div className="mb-6">
                  <p className="text-sm text-[#909296] mb-3">
                    Are you sure you want to cancel this subscription?
                  </p>
                  <div className="bg-[#2D2D2D] rounded-lg p-4">
                    <p className="text-white text-sm mb-2">{rowData.name} - {rowData.plan}</p>
                    <p className="text-xs text-[#AAAAB0]">
                      Next billing: {formatDate(rowData.nextBilling)}
                    </p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-xs text-[#AAAAB0] mb-2">
                    Reason for cancellation (optional)
                  </label>
                  <textarea
                    className="w-full bg-[#2D2D2D] rounded-[8px] px-3 py-2.5 placeholder:text-sm placeholder:text-[#AAAAB0] h-[80px] text-white focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent"
                    placeholder="Please let us know why you're cancelling..."
                  />
                </div>
              </div>
              <div className="py-5 px-6 flex items-center justify-end gap-3 border-t border-[#272725]">
                <button
                  onClick={() => setIsCancelModalOpen(false)}
                  className="text-base text-[#909296] font-semibold py-2 px-6 bg-transparent border border-[#272725] rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
                >
                  Keep Subscription
                </button>
                <button
                  onClick={handleCancelConfirm}
                  className="text-base text-white font-semibold py-2 px-6 bg-[#FF4757] rounded-[8px] cursor-pointer hover:bg-[#FF3742] transition-colors"
                >
                  Confirm Cancellation
                </button>
              </div>
            </CustomModal>
          </div>
        );
      };

      return <ActionButton />;
    },
  },
];