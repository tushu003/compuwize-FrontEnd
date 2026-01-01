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
  formatter?: (value: any, row: Record<string, any>) => React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}

// Status badge component (reusing the same component)
const StatusBadge = ({ status }: { status: string }) => {
  let textColor = "";
  let borderColor = "";
  let dotColor = "";

  switch (status.toLowerCase()) {
    case "inactive":
      borderColor = "border-[#DBA016]";
      textColor = "text-[#DBA016]";
      dotColor = "bg-[#DBA016]";
      break;
    case "active":
      borderColor = "border-[#2ABA3B]";
      textColor = "text-[#2ABA3B]";
      dotColor = "bg-[#2ABA3B]";
      break;
    case "default":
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

export const MessageColumn: ColumnConfig[] = [
  {
    label: "Name",
    width: "12%",
    accessor: "name",
    sortable: true,
    formatter: (item: string, row: any) => {
      const name = item || row.name || "Unknown";

      return (
        <div className="flex flex-col">
          <p className="text-[#909296] text-sm font-medium truncate">{name}</p>
          {row.title && (
            <p className="text-xs text-[#AAAAB0] truncate">{row.title}</p>
          )}
        </div>
      );
    },
  },
  {
    label: "Message",
    width: "56%",
    accessor: "message",
    sortable: false,
    formatter: (value: string, row: any) => {
      if (!value) {
        return <span className="text-sm text-gray-400 italic">No message</span>;
      }

      return (
        <div className="pr-4">
          <p className="text-sm text-[#909296] line-clamp-2">{value}</p>
          {row.attachments && row.attachments > 0 && (
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-[#7A75FF]">
                📎 {row.attachments} attachment{row.attachments > 1 ? "s" : ""}
              </span>
            </div>
          )}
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
    width: "7%",
    formatter: (item: string, rowData: any) => {
      // Using a closure to capture rowData
      const ActionButton = () => {
        const [isOpen, setIsOpen] = useState(false);
        const [isEditModalOpen, setIsEditModalOpen] = useState(false);
        const [dropdownPosition, setDropdownPosition] = useState<
          "bottom" | "top"
        >("bottom");
        const [openEditModal, setOpenEditModal] = useState(false);
        const [name, setName] = useState("");
        const [status, setStatus] = useState("");
        const dropdownRef = useRef<HTMLDivElement>(null);
        const buttonRef = useRef<HTMLButtonElement>(null);

        const statusOptions = [
          { value: "default", label: "Default" }, // Changed from "default" to "reminded" to match your styles
          { value: "active", label: "Active" },
          { value: "inactive", label: "Inactive" },
        ];

        // Status styles must match the labels/values in statusOptions
        const statusStyles = {
          active: {
            borderColor: "border-[#DBA016]",
            textColor: "text-[#DBA016]",
            dotColor: "bg-[#DBA016]",
          },
          inactive: {
            borderColor: "border-[#2ABA3B]",
            textColor: "text-[#2ABA3B]",
            dotColor: "bg-[#2ABA3B]",
          },
          default: {
            borderColor: "border-[#7A75FF]",
            textColor: "text-[#7A75FF]",
            dotColor: "bg-[#7A75FF]",
          },
        };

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

        const handleEditClick = () => {
          setIsOpen(false); // Close dropdown first
          setIsEditModalOpen(true); // Then open first modal
        };

        const handleDelete = () => {
          // delete logic here
          setIsOpen(false);
        };

        const handleModalEditClick = () => {
          // Add your edit logic here before opening second modal
          // console.log('Edit logic executed before opening second modal');

          // Close the first modal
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
                  onClick={handleEditClick}
                  className="w-full p-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer"
                >
                  Edit
                </button>

                <button
                  onClick={handleDelete}
                  className="w-full p-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer"
                >
                  Delete
                </button>
              </div>
            )}

            {/* First Modal - View/Details Modal */}
            <CustomModal
              isOpen={isEditModalOpen}
              onClose={() => setIsEditModalOpen(false)}
              className="max-w-[725px] rounded-2xl"
              closeButton={true}
              title="Details of Review Request"
            >
              <div className=" p-6 space-y-4 border-b border-[#272725]">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-[#AAAAB0] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] px-4 py-3 text-[#C1C2C5] focus:outline-none focus:border-[#FE5000] transition-colors"
                    placeholder="Template name"
                  />
                </div>

                <div>
                  <label className=" block text-sm text-[#AAAAB0] mb-2">
                    Status
                  </label>

                  <CustomDropdown
                    options={statusOptions}
                    value={status}
                    onChange={setStatus}
                    variant="status"
                    placeholder="Set Status"
                    statusStyles={statusStyles} // Pass the custom styles
                    showTickMark={false}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className=" text-sm text-[#AAAAB0]  "
                  >
                    Message
                  </label>
                  <textarea
                    name=""
                    id="message"
                    className="w-full bg-[#2D2D2D] rounded-[8px] px-3 py-2.5 placeholder:text-sm placeholder:text-[#AAAAB0] h-[150px] text-white   mt-2"
                    placeholder="Hello! Thank you for choosing {{location.name}}. Would you be willing to take 30 seconds to leave us a review? The link below makes it easy: {{reputation.review_link}"
                  />
                </div>
              </div>
              <div className=" flex justify-end py-5 px-6">
                <button className=" py-2 px-4 bg-[#FE5000] rounded-[8px] text-base text-white font-semibold cursor-pointer hover:bg-[#FE5000]/80">
                  Edit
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
