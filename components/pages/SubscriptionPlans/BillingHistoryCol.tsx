"use client";

import CustomModal from "@/components/reusable/CustomModal";
import { Ellipsis } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ColumnConfig {
  label: React.ReactNode;
  width: any;
  accessor: string;
  sortable?: boolean;
  formatter?: (value: any, row: any) => React.ReactNode;
}

export const BillingHistoryColumn: ColumnConfig[] = [
  {
    label: "Plan Name",
    width: "35%",
    accessor: "planName",
    sortable: true,
    formatter: (value, row) => (
      <p className="text-[#909296] text-sm">
        {value ?? row.planName ?? "Unknown"}
      </p>
    ),
  },
  {
    label: "Amounts",
    width: "15%",
    accessor: "amounts",
    sortable: true,
    formatter: (value, row) => (
      <p className="text-[#909296] text-sm">
        {value ?? row.amounts ?? "Unknown"}
      </p>
    ),
  },
  {
    label: "Start Date",
    width: "15%",
    accessor: "startDate",
    sortable: true,
    formatter: (value) => (
      <span className="text-[#909296] text-sm">
        {value
          ? new Date(value).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "No date"}
      </span>
    ),
  },
  {
    label: "End Date",
    width: "15%",
    accessor: "endDate",
    sortable: true,
    formatter: (value) => (
      <span className="text-[#909296] text-sm">
        {value
          ? new Date(value).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "No date"}
      </span>
    ),
  },
  {
    label: "Action",
    width: "10%",
    accessor: "action",
    formatter: (_, row) => <ActionButton row={row} />,
  },
];

const ActionButton: React.FC<{ row: any }> = ({ row }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<"top" | "bottom">(
    "bottom"
  );
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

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
    if (!isOpen || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;

    setDropdownPosition(spaceBelow < 100 ? "top" : "bottom");
  }, [isOpen]);

  const handleDetailsClick = (history) => {
    setIsOpen(false);
    setSelectedHistory(history);
    setIsDetailsModalOpen(true);
  };
  return (
    <div ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen((p) => !p)}
        className="p-1 hover:bg-[#2D2D2D] rounded flex items-center justify-center"
      >
        <Ellipsis size={16} className="text-gray-500" />
      </button>

      {isOpen && (
        <div
          className="fixed bg-[#2D2D2D] rounded-md shadow-lg p-1 z-50 w-[170px]"
          style={{
            top:
              dropdownPosition === "top"
                ? `${buttonRef.current!.getBoundingClientRect().top - 90}px`
                : `${buttonRef.current!.getBoundingClientRect().bottom + 5}px`,
            left: `${buttonRef.current!.getBoundingClientRect().left - 140}px`,
          }}
        >
          <button
            onClick={() => handleDetailsClick(row)}
            className="w-full p-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] rounded"
          >
            Details
          </button>
          <button className="w-full p-2 text-sm text-[#909296] text-left hover:bg-[#1D1D1D] rounded">
            Download
          </button>
        </div>
      )}

      <CustomModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        className="max-w-[725px] rounded-2xl"
        closeButton
        title="Details of Review Request"
      >
        <div className="p-6 space-y-6">
          {/* Top summary */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#909296]">Plan Name</p>
              <h3 className="text-lg font-semibold text-white">
                {selectedHistory?.planName ?? "—"}
              </h3>
            </div>

            <div className="text-right">
              <p className="text-sm text-[#909296]">Amount</p>
              <h3 className="text-lg font-semibold text-white">
                {selectedHistory?.amounts ?? "—"}
              </h3>
            </div>
          </div>

          {/* Divider */}
          <div className="border-b border-[#272725]" />

          {/* Dates */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-[#909296] mb-1">Start Date</p>
              <p className="text-base text-white">
                {selectedHistory?.startDate
                  ? new Date(selectedHistory.startDate).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" }
                    )
                  : "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#909296] mb-1">End Date</p>
              <p className="text-base text-white">
                {selectedHistory?.endDate
                  ? new Date(selectedHistory.endDate).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" }
                    )
                  : "—"}
              </p>
            </div>
          </div>

       
        </div>
      </CustomModal>
    </div>
  );
};
