"use client";
import React, { useEffect, useRef, useState } from "react";
import { Ellipsis } from "lucide-react";
import CustomModal from "@/components/reusable/CustomModal";
import { useRouter } from "next/navigation";
import OrangeTrash from "@/components/Icons/AdminDashboardIcon/customer-management/OrangeTrash";
import OrangeCross from "@/components/Icons/AdminDashboardIcon/customer-management/OrangeCross";
import Link from "next/link";

// Define ColumnConfig interface in this same file
interface ColumnConfig {
  label: React.ReactNode;
  width: string;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

// Status badge component with active, inactive, and deleted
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
    case "inactive":
      borderColor = "border-[#DBA016]";
      textColor = "text-[#DBA016]";
      dotColor = "bg-[#DBA016]";
      break;
    case "deleted":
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
      className={`${borderColor} ${textColor} ${bgColor} border px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2`}
    >
      <span className={`w-2 h-2 rounded-full ${dotColor}`}></span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </p>
  );
};

export const CustomersColumns: ColumnConfig[] = [
  {
    label: "No.",
    width: "5%",
    accessor: "no",
    sortable: true,
    formatter: (item: number | string) => (
      <div>
        <p className="text-sm text-[#909296]  ">{item}</p>
      </div>
    ),
  },
  {
    label: "Name",
    width: "15%",
    accessor: "name",
    sortable: true,
    formatter: (item: string) => {
      const name = item || "Unknown";

      return (
        <div>
          <p className="text-sm text-[#909296]  font-medium">{name}</p>
        </div>
      );
    },
  },
  {
    label: "Contact",
    width: "25%", // Increased width for better readability
    accessor: "contact",
    sortable: true,
    formatter: (value: any, row: any) => {
      // Use the contact data from the row or show default
      const email = row?.contact?.email || row?.email || "example@gmail.com";
      const phone = row?.contact?.phone || row?.phone || "03541654568";

      return (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#909296]">
              Email: <span className=" text-[#909296] ]">{email}</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#909296]">
              Phone: <span className="text-[#909296]">{phone}</span>
            </span>
          </div>
        </div>
      );
    },
  },
  {
    label: "Plan",
    width: "15%",
    accessor: "plan",
    sortable: true,
    formatter: (value: string) => {
      return (
        <div>
          <p className="text-[#909296]">{value || "Basic"}</p>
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
    width: "8%",
    formatter: (item: string, rowData: any) => {
      const ActionButton = () => {
        const router = useRouter();
        const [isOpen, setIsOpen] = useState(false);
        const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
        const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
        const [dropdownPosition, setDropdownPosition] = useState<
          "bottom" | "top"
        >("bottom");
        const dropdownRef = useRef<HTMLDivElement>(null);
        const buttonRef = useRef<HTMLButtonElement>(null);

        // Check status for disabling actions
        const isStatusDeleted = rowData.status?.toLowerCase() === "deleted";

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

        const handleViewDetails = () => {
          setIsOpen(false);
          // Navigate to user details page with user ID
          router.push(`/dashboard/customer-management/${rowData.id || rowData.no}`);
        };

        const handleSuspendClick = () => {
          setIsOpen(false);
          setIsSuspendModalOpen(true);
        };

        const handleDeleteClick = () => {
          setIsOpen(false);
          setIsDeleteModalOpen(true);
        };

        const handleSuspendConfirm = () => {
          console.log("Suspend account:", rowData);
          // Add your suspend logic here
          setIsSuspendModalOpen(false);
        };

        const handleDeleteConfirm = () => {
          console.log("Delete account:", rowData);
          // Add your delete logic here
          setIsDeleteModalOpen(false);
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
                className={`fixed bg-[#2D2D2D] rounded-md shadow-lg p-1 z-50 overflow-hidden w-[180px]`}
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
                    buttonRef.current?.getBoundingClientRect().left! - 150
                  }px`,
                }}
              >
                <div   >

                <Link href={`/admin/dashboard/customer-management/${rowData.id || rowData.no}`}
                className="block w-full p-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer"
                
                >
                  View Details
                </Link>
                </div>
                <button
                  onClick={handleSuspendClick}
                  disabled={isStatusDeleted}
                  className={`w-full p-2 text-sm text-left rounded-[4px] cursor-pointer ${
                    isStatusDeleted
                      ? "text-gray-500 cursor-not-allowed opacity-50"
                      : "text-[#909296] hover:bg-[#1D1D1D]"
                  }`}
                >
                  Suspend Account
                </button>
                <button
                  onClick={handleDeleteClick}
                  disabled={isStatusDeleted}
                  className={`w-full p-2 text-sm  text-left hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer ${
                    isStatusDeleted
                      ? "text-gray-500 cursor-not-allowed opacity-50"
                      : "text-[#909296] hover:bg-[#1D1D1D]"
                  }`}
                >
                  Delete Account
                </button>
              </div>
            )}

            {/* Suspend Account Modal */}
            <CustomModal
              isOpen={isSuspendModalOpen}
              onClose={() => setIsSuspendModalOpen(false)}
              className="max-w-[500px] rounded-2xl"
            >
              <div className="p-8 flex flex-col justify-center items-center">
                <button 
                  onClick={() => setIsSuspendModalOpen(false)} 
                  className="bg-[#28211D] h-16 w-16 flex justify-center items-center rounded-full cursor-pointer hover:bg-[#382b23] transition-colors"
                >
                  <OrangeCross className="" />
                </button>
                <h2 className="text-white text-2xl font-semibold mt-4 text-center">
                  Are you sure want to Cancel Subscription?
                </h2>
                <div className="flex justify-center items-center gap-3.5 mt-6">
                  <button 
                    onClick={() => setIsSuspendModalOpen(false)} 
                    className="text-white text-base font-semibold border border-[#383A3F] py-2 px-6 rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
                  >
                    Stay subscribed
                  </button>
                  <button 
                    onClick={handleSuspendConfirm} 
                    className="text-white text-base font-semibold border border-[#FE5000] bg-[#FE5000] hover:bg-[#fe5000]/80 py-2 px-8 rounded-[8px] cursor-pointer transition-colors"
                  >
                    Cancel Subscription
                  </button>
                </div>
              </div>
            </CustomModal>

            {/* Delete Account Modal */}
            <CustomModal
              isOpen={isDeleteModalOpen}
              onClose={() => setIsDeleteModalOpen(false)}
              className="max-w-[500px] rounded-2xl shadow-offset-dark border-none"
              closeButton={true}
              title="Delete Account"
            >
              <div className="p-6">
                <div className="mb-6">
                  <p className="text-sm text-[#909296] mb-3">
                    Are you sure you want to permanently delete this account?
                    <span className="text-[#FF6B6B] block mt-1">
                      This action cannot be undone.
                    </span>
                  </p>
                  <div className="bg-[#2D2D2D] rounded-lg p-4">
                    <p className="text-white text-sm mb-1">{rowData.name}</p>
                    <p className="text-xs text-[#AAAAB0]">
                      Email: {rowData.contact?.email || "example@gmail.com"}
                    </p>
                    <p className="text-xs text-[#AAAAB0]">
                      Phone: {rowData.contact?.phone || "03541654568"}
                    </p>
                    <p className="text-xs text-[#AAAAB0]">
                      Plan: {rowData.plan}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs text-[#AAAAB0] mb-2">
                    Reason for deletion (optional)
                  </label>
                  <textarea
                    className="w-full bg-[#2D2D2D] rounded-[8px] px-3 py-2.5 placeholder:text-sm placeholder:text-[#AAAAB0] h-[80px] text-white focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent"
                    placeholder="Please specify the reason for deleting this account..."
                  />
                </div>

                <div className="mb-6">
                  <label className="flex items-center gap-2 text-xs text-[#AAAAB0]">
                    <input
                      type="checkbox"
                      className="rounded border-[#383A3F] bg-[#2D2D2D] text-[#FE5000] focus:ring-[#FE5000]"
                    />
                    <span>Permanently delete all user data</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#AAAAB0] mt-2">
                    <input
                      type="checkbox"
                      className="rounded border-[#383A3F] bg-[#2D2D2D] text-[#FE5000] focus:ring-[#FE5000]"
                    />
                    <span>Notify user via email about account deletion</span>
                  </label>
                </div>
              </div>
              <div className="py-5 px-6 flex items-center justify-end gap-3 border-t border-[#272725]">
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="text-base text-[#909296] font-semibold py-2 px-6 bg-transparent border border-[#272725] rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="text-base text-white font-semibold py-2 px-6 bg-[#EB3D4D] rounded-[8px] cursor-pointer hover:bg-[#D12F3F] transition-colors"
                >
                  Delete Permanently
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