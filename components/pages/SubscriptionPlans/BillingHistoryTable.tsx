"use client";

import CustomDropdown from "@/components/reusable/CustomDropdown";
import Image from "next/image";
import React, { useState } from "react";
import historyBg from "@/public/images/send-request/history-bg.png";
import CustomTable from "@/components/reusable/CustomTable";
import { BillingHistoryColumn } from "./BillingHistoryCol";
import { Download } from "lucide-react";
import CustomPagination from "@/components/reusable/CustomPagination";

export interface HistoryRow {
  planName: string;
  amounts: string;
  startDate: string;
  endDate: string;
}

const fakeHistoryData: HistoryRow[] = [
  {
    planName: "Basic Plan",
    amounts: "$29.99",
    startDate: "2025-01-10",
    endDate: "2025-02-10",
  },
  {
    planName: "Standard Plan",
    amounts: "$59.99",
    startDate: "2025-02-15",
    endDate: "2025-03-15",
  },
  {
    planName: "Premium Plan",
    amounts: "$99.99",
    startDate: "2025-03-01",
    endDate: "2025-04-01",
  },
  {
    planName: "Enterprise Plan",
    amounts: "$199.99",
    startDate: "2025-04-05",
    endDate: "2025-05-05",
  },
  {
    planName: "Custom Plan",
    amounts: "$149.99",
    startDate: "2025-05-20",
    endDate: "2025-06-20",
  },
];

const BillingHistoryTable = () => {
  const [sortby, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const sortByOption = [
    { value: "oldest first", label: "Oldest first" },
    { value: "newest first", label: "Newest first" },
    { value: "a to Z", label: "A to Z" },
  ];

  const totalItems = fakeHistoryData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = fakeHistoryData.slice(startIndex, endIndex);

  return (
    <div className="">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 border-t rounded-t-[12px] border-x border-[#272725] relative">
        {/* Background Image - Keep original positioning */}
        <Image
          src={historyBg}
          alt="history bg"
          className="absolute top-0 left-0 w-full h-full object-cover"
          priority
        />

        {/* Content Container - Same layout as desktop but stacked on mobile */}
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4 sm:gap-0"></div>
      </div>

      <div className="p-4 border-x border-t border-[#272725]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          {/* Search Input - Full width on mobile, left side on desktop */}
          <div className="w-full lg:w-auto lg:flex-1">
            <input
              type="text"
              placeholder="Search..."
              className="w-full lg:w-[300px] px-4 py-2.5 text-sm text-[#C1C2C5] bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] focus:outline-none focus:border-[#FE5000] transition-colors"
            />
          </div>

          {/* Dropdowns - Stack on mobile, side by side on desktop */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="w-full sm:w-[200px] lg:w-[220px]">
              <CustomDropdown
                options={sortByOption}
                value={sortby}
                onChange={setSortBy}
                menuZIndex="z-40"
                parentZIndex="z-50"
                variant="sortby"
                placeholder="Sort By"
              />
            </div>

            <div>
              <button className="flex h-8 justify-center items-center gap-2 rounded border border-[color:var(--color-grey-Font,#909296)] pl-[18px] pr-6 py-[21px] border-solid text-white cursor-pointer hover:border-[#FE5000]">
                <Download size={16} />
                <span className="text-[color:var(--Others-White,#FFF)] text-center [font-family:Manrope] text-xs font-bold leading-[160%] tracking-[0.2px]">
                  Export
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <CustomTable
        columns={BillingHistoryColumn}
        data={paginatedData}
        headerStyles={{
          backgroundColor: "#202020",
        }}
        hasWrapperBorder={true}
        wrapperBorderColor="#272725"
        cellBorderColor="#272725"
      />
      <div className=" ">
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          hasNextPage={hasNextPage}
          hasPrevPage={hasPrevPage}
          onPageChange={setCurrentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={setItemsPerPage}
          showItemsPerPage={true}
        />
      </div>
    </div>
  );
};

export default BillingHistoryTable;
