"use client";
import React, { useState } from "react";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import {
  PaymentColumns,
  samplePaymentData,
} from "@/components/client/column/PaymentColumn";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import CustomTable from "@/components/reusable/CustomTable";
import Image from "next/image";
import WhiteDownloadIcon from "@/components/Icons/AdminDashboardIcon/customer-management/WhiteDownloadIcon";

export default function BillingHistoryTab() {
  const [sortByFilter, setSortByFilter] = useState<string>("");
  const sortByOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "a_to_z", label: "A to Z" },
  ];

  return (
    <div>
      <div className=" flex justify-end gap-4 relative py-6 px-2 border-t border-x border-[#272725] rounded-t-2xl ">
        
 <Image
          src={reviewbgImg}
          alt="review-image"
          className="absolute top-0 left-0"
        />
        <div className="w-full lg:w-[190px] relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-3 py-2.5 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#1A1A1A] text-white text-sm"
          />
        </div>
        <div className="w-full sm:w-[180px]">
          <CustomDropdown
            options={sortByOptions}
            value={sortByFilter}
            onChange={setSortByFilter}
            variant="sortby"
            placeholder="Sort By"
            className="px-3 py-2.5 text-sm"
          />
        </div>
        <button className="  flex items-center gap-2 cursor-pointer py-[10px] px-6 border border-[#383A3F] rounded-[4px] bg-[#1d1d1d]">
          <WhiteDownloadIcon/>
          Export
        </button>
      </div>
      <CustomTable
        columns={PaymentColumns}
        data={samplePaymentData}
        headerStyles={{
          backgroundColor: "#202020",
        }}
        hasWrapperBorder={true}
        wrapperBorderColor="#272725"
        cellBorderColor="#272725"
      />
      <div className=" p-7 rounded-b-2xl border-x border-b border-[#272725]">

      </div>
    </div>
  );
}
