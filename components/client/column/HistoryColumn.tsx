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

// Status badge component
const StatusBadge = ({ status }: { status: string }) => {
  let textColor = "";
  let borderColor = "";
  let dotColor = "";

  switch (status.toLowerCase()) {
    case "sent":
      borderColor = "border-[#DBA016]";
      textColor = "text-[#DBA016]";
      dotColor = "bg-[#DBA016]";
      break;
    case "reviewed":
      borderColor = "border-[#2ABA3B]";
      textColor = "text-[#2ABA3B]";
      dotColor = "bg-[#2ABA3B]";
      break;
    case "reminded":
      borderColor = "border-[#7A75FF]";
      textColor = "text-[#7A75FF]";
      dotColor = "bg-[#7A75FF]";
      break;
    default:
      borderColor = "border-gray-300";
      textColor = "text-gray-700";
      dotColor = "bg-[#2ABA3B]";
  }

  return (
    <p
      className={`${borderColor} ${textColor} border px-2 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1`}
    >
      <span className={`w-1 h-1 rounded-full ${dotColor}`}></span>
      {status}
    </p>
  );
};

export const HistoryColumn: ColumnConfig[] = [
  {
    label: "NO",
    width: "5%",
    accessor: "no",
    sortable: true,
    formatter: (item: number | string) => (
      <div>
        <p className="text-sm text-[#909296]">{item}</p>
      </div>
    ),
  },
  {
    label: "Name",
    width: "14%",
    accessor: "name",
    sortable: true,
    formatter: (item: string, row: any) => {
      const name = item || row.name || "Unknown";

      return (
        <div>
          <p className="text-[#909296] text-sm">{name}</p>
        </div>
      );
    },
  },
  {
    label: "Contact",
    width: "15%",
    accessor: "contact",
    sortable: true,
    formatter: (value: any) => {
      if (value && typeof value === "object") {
        return (
          <div className="flex flex-col gap-1">
            {value.email && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#AAAAB0] truncate">
                  Email: {value.email}
                </span>
              </div>
            )}
            {value.phone && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#AAAAB0] truncate">
                  Phone: {value.phone}
                </span>
              </div>
            )}
          </div>
        );
      }

      return <span className="text-sm text-gray-400">No contact</span>;
    },
  },
  {
    label: "Status",
    width: "10%",
    accessor: "status",
    sortable: true,
    formatter: (value: string) => {
      return <StatusBadge status={value} />;
    },
  },
  {
    label: "Method",
    width: "10%",
    accessor: "method",
    sortable: true,
    formatter: (value: string) => {
      return <span className="text-sm text-[#909296]">{value}</span>;
    },
  },
  {
    label: "Retries",
    width: "10%",
    accessor: "retries",
    sortable: true,
    formatter: (value: number | string) => (
      <div className="flex">
        <span className="font-semibold text-sm text-[#909296]">
          {value !== undefined ? value : "0"}
        </span>
      </div>
    ),
  },
  {
    label: "Date",
    width: "10%",
    accessor: "date",
    sortable: true,
    formatter: (value: string) => {
      const formattedDate = value
        ? new Date(value).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "No date";

      return <span className="text-[#909296] text-sm">{formattedDate}</span>;
    },
  },
  {
    label: "Action",
    accessor: "action",
    width: "7%",
    formatter: (item: string, rowData: any) => {
      // Using a closure to capture rowData
      const ActionButton = () => {
        const [isOpen, setIsOpen] = useState(false);
        const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
        const [isEditModalOpen, setIsEditModalOpen] = useState(false);
        const [dropdownPosition, setDropdownPosition] = useState<
          "bottom" | "top"
        >("bottom");
        const dropdownRef = useRef<HTMLDivElement>(null);
        const buttonRef = useRef<HTMLButtonElement>(null);

        // Check if status is "sent"
        const isStatusSent = rowData.status?.toLowerCase() === "sent";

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
            const dropdownHeight = 100; // Approximate height of dropdown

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
          setIsOpen(false); // Close dropdown
          setIsDetailsModalOpen(true); // Open details modal
        };

        const handleEditClick = () => {
          if (!isStatusSent) return; // Don't open if status is not "sent"

          setIsOpen(false); // Close dropdown
          setIsEditModalOpen(true); // Open edit modal directly
        };

        const handleDetailsModalEditClick = () => {
          // Close details modal and open edit modal
          setIsDetailsModalOpen(false);
          setTimeout(() => {
            setIsEditModalOpen(true);
          }, 10);
        };

        const handleEditModalSave = () => {
          // Add your edit logic here
          console.log("Save changes for:", rowData);

          // Close the edit modal
          setIsEditModalOpen(false);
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
                          buttonRef.current?.getBoundingClientRect().top! - 90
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
                  Details
                </button>
                <button
                  onClick={handleEditClick}
                  disabled={!isStatusSent}
                  className={`w-full p-2 text-sm text-left rounded-[4px] cursor-pointer ${
                    isStatusSent
                      ? "text-[#909296] hover:bg-[#1D1D1D]"
                      : "text-gray-500 cursor-not-allowed opacity-50"
                  }`}
                >
                  Edit
                </button>
              </div>
            )}

            {/* Details Modal - View Only */}

            <CustomModal
              isOpen={isDetailsModalOpen}
              onClose={() => setIsDetailsModalOpen(false)}
              className="max-w-[725px] rounded-2xl"
              closeButton={true}
              title="Details of Review Request"
            >
              <div className="p-6 border-b border-[#272725]">
                <textarea
                  name=""
                  id=""
                  className="w-full bg-[#2D2D2D] rounded-[8px] px-3 py-2.5 placeholder:text-sm placeholder:text-[#AAAAB0] h-[150px] text-white cursor-not-allowed"
                  placeholder="Hello! Thank you for choosing {{location.name}}. Would you be willing to take 30 seconds to leave us a review? The link below makes it easy: {{reputation.review_link}"
                  disabled
                />
              </div>
              <div className="py-5 px-6 flex items-center justify-end">
                {/* <button 
                  onClick={handleModalEditClick}
                  className='text-base text-white font-semibold py-2 px-8 bg-[#FE5000] rounded-[8px] cursor-pointer hover:bg-[#E54800] transition-colors'
                >
                  Edit
                </button> */}
                <div className=" ">
                  {isStatusSent && (
                    // When status is "sent" - Show Edit and Close buttons
                    <>
                      <button
                        onClick={handleDetailsModalEditClick}
                        className="text-base text-white font-semibold py-2 px-8 bg-[#FE5000] rounded-[8px] cursor-pointer hover:bg-[#E54800] transition-colors"
                      >
                        Edit
                      </button>
                    </>
                  )}
                </div>
              </div>
            </CustomModal>

            {/* Edit Modal - Only for "sent" status */}
            <CustomModal
              isOpen={isEditModalOpen}
              onClose={() => setIsEditModalOpen(false)}
              className="max-w-[725px] rounded-2xl"
              closeButton={true}
              title="Edit Review Request"
            >
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-xs text-[#AAAAB0] mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full text-sm text-white p-2 bg-[#2D2D2D] rounded-[8px] focus:outline-none focus:ring-1 focus:ring-[#FE5000]"
                      defaultValue={rowData.name || ""}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#AAAAB0] mb-1">
                      Status
                    </label>
                    <select
                      className="w-full text-sm text-white p-2 bg-[#2D2D2D] rounded-[8px] focus:outline-none focus:ring-1 focus:ring-[#FE5000]"
                      defaultValue={rowData.status?.toLowerCase() || "sent"}
                    >
                      <option value="sent">Sent</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="reminded">Reminded</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#909296] mb-2">
                    Edit Message
                  </label>
                  <textarea
                    name="editMessage"
                    className="w-full bg-[#2D2D2D] rounded-[8px] px-3 py-2.5 placeholder:text-sm placeholder:text-[#AAAAB0] h-[150px] text-white focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent"
                    placeholder="Enter your updated message here..."
                    defaultValue="Hello! Thank you for choosing {{location.name}}. Would you be willing to take 30 seconds to leave us a review? The link below makes it easy: {{reputation.review_link}"
                  />
                </div>
              </div>
              <div className="py-5 px-6 flex items-center justify-end gap-3 border-t border-[#272725]">
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-base text-[#909296] font-semibold py-2 px-8 bg-transparent border border-[#272725] rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditModalSave}
                  className="text-base text-white font-semibold py-2 px-8 bg-[#FE5000] rounded-[8px] cursor-pointer hover:bg-[#E54800] transition-colors"
                >
                  Save Changes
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
