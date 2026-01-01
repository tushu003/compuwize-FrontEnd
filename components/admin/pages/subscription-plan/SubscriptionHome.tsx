"use client";

import CustomTable from "@/components/reusable/CustomTable";
import PageHeader from "@/components/reusable/PageHeader";
import React, { useState, useMemo } from "react";
import {
  sampleSubscriptionManagementData,
  SubscriptionManagementColumn,
} from "../../columns/SubscriptionManagementColumn";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import Image from "next/image";
import CustomPagination from "@/components/reusable/CustomPagination";
import GrothOrangeIcon from "@/components/Icons/AdminDashboardIcon/dashboardHome/GrothOrangeIcon";
import WalletOrangeIcon from "@/components/Icons/AdminDashboardIcon/dashboardHome/WalletOrangeIcon";
import RestartIcon from "@/components/Icons/AdminDashboardIcon/subscription-plan/RestartIcon";
import SkipIcon from "@/components/Icons/AdminDashboardIcon/subscription-plan/SkipIcon";
import statesbg from "@/public/images/client-home/states-card-bg.png";
import IncreaseIcon from "@/components/Icons/ClientDashboardIcon/analytics/IncreaseIcon";
import DecreaseIcon from "@/components/Icons/ClientDashboardIcon/analytics/DecreaseIcon";

export default function SubscriptionHome() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortByFilter, setSortByFilter] = useState<string>("newest");

  const statCardsData = [
    {
      title: "Monthly Revenue",
      value: "$ 255.84",
      period: "+4% vs last month",
      icon: <GrothOrangeIcon />,
      level: "increase",
    },
    {
      title: "Total Active Subscriptions",
      value: 165,
      period: "2% vs last month",
      icon: <WalletOrangeIcon />,
      level: "decrease",
    },
    {
      title: "Renewals This Month",
      value: 27,
      period: "+0.3 vs last month",
      icon: <RestartIcon />,
      level: "increase",
    },
    {
      title: "Cancellations",
      value: 35,
      period: "+9% vs last month",
      icon: <SkipIcon />,
      level: "increase",
    },
  ];

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);

  // Plan options for dropdown
  const planOptions = [
    { value: "all", label: "All Plan" },
    { value: "pro", label: "Pro" },
    { value: "starter", label: "Starter" },
    { value: "professional", label: "Professional" },
   
  ];

  // Status options for dropdown
  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "trail", label: "Trail" },
    { value: "cancelled", label: "Cancelled" },
    { value: "expired", label: "Expired" },
  ];

  // Status styles for the status dropdown
  const statusStyles = {
    active: {
      borderColor: "border-[#2ABA3B]",
      textColor: "text-[#2ABA3B]",
      dotColor: "bg-[#2ABA3B]",
      showDot: true,
    },
    trail: {
      borderColor: "border-[#DBA016]",
      textColor: "text-[#DBA016]",
      dotColor: "bg-[#DBA016]",
      showDot: true,
    },
    cancelled: {
      borderColor: "border-[#EB3D4D]",
      textColor: "text-[#EB3D4D]",
      dotColor: "bg-[#EB3D4D]",
      showDot: true,
    },
    expired: {
      borderColor: "border-[#909296]",
      textColor: "text-[#909296]",
      dotColor: "bg-[#909296]",
      showDot: true,
    },
    all: {
      borderColor: "border-gray-400",
      textColor: "text-gray-400",
      dotColor: "bg-gray-400",
      showDot: true,
    },
  };

  // Sort by options
  const sortByOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "a_to_z", label: "A to Z" },
   
  ];

  // Filter and sort data
  const filteredData = useMemo(() => {
    let filtered = [...sampleSubscriptionManagementData];

    // Apply search filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.plan.toLowerCase().includes(query)
      );
    }

    // Apply plan filter
    if (planFilter !== "all") {
      filtered = filtered.filter(
        (item) => item.plan.toLowerCase() === planFilter.toLowerCase()
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(
        (item) => item.status.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Apply sorting
    switch (sortByFilter) {
      case "newest":
        filtered.sort(
          (a, b) =>
            new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        );
        break;
      case "oldest":
        filtered.sort(
          (a, b) =>
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        );
        break;
      case "a_to_z":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "z_to_a":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "highest_amount":
        filtered.sort((a, b) => b.amount - a.amount);
        break;
      case "lowest_amount":
        filtered.sort((a, b) => a.amount - b.amount);
        break;
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        );
    }

    return filtered;
  }, [searchQuery, planFilter, statusFilter, sortByFilter]);

  // Calculate paginated data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, itemsPerPage]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Handle items per page change
  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const rightContent = (
    <button className="py-2 px-6 border border-[#383A3F] rounded-[8px] text-[#C1C2C5] hover:bg-[#2D2D2D] transition-colors cursor-pointer">
      Export
    </button>
  );

  return (
    <div>
      <PageHeader
        title="Subscription Management"
        subtitle="Manage and monitor all customer subscription plans and billing activities."
        className="items-center"
        rightComponent={rightContent}
      />

      {/* Stats cards */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {statCardsData.map((card, index) => (
          <div
            className="p-4 relative border border-[#383A3F] rounded-[12px] overflow-hidden"
            key={index}
          >
            <Image
              src={statesbg}
              alt="states card bg"
              fill
              className="object-cover object-center"
            />

            <div className="flex justify-between relative z-10">
              <div>
                <h3 className="text-sm text-[#909296] leading-[132%]">
                  {card.title}
                </h3>
                <h2 className="text-xl text-[#C1C2C5] font-bold">
                  {card.value}
                </h2>
              </div>
              <div className="bg-[#2D2D2D] rounded-[2.50px] flex items-center justify-center p-2 self-start">
                {card.icon}
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4">
              {card.level === "increase" ? (
                <IncreaseIcon />
              ) : card.level === "decrease" ? (
                <DecreaseIcon />
              ) : null}
              <p className="text-xs text-[#909296] relative z-10">
                {card.period}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter and Search Bar Section */}
      <div className="border-x border-t border-[#272725] py-4 px-2 mt-4 rounded-t-2xl relative">
        <Image
          src={reviewbgImg}
          alt="review-image"
          className="absolute top-0 left-0"
        />
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
          {/* Search Bar - 2/5 width */}
          <div className="w-full lg:w-2/5 relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or plan..."
              className="w-full pl-10 pr-4 py-3 border border-[#383A3F] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors   text-white text-sm placeholder:text-[#AAAAB0]"
            />
          </div>

          {/* Dropdowns Container - 3/5 width divided equally */}
          <div className="w-full lg:w-3/5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* All Plan Dropdown - 1/3 width */}
            <div className="w-full sm:w-1/3">
              <CustomDropdown
                options={planOptions}
                value={planFilter}
                onChange={setPlanFilter}
                variant="sortby"
                placeholder="All Plan"
                className="w-full py-3 px-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] text-sm"
                showTickMark={false}
              />
            </div>

            {/* All Status Dropdown - 1/3 width */}
            <div className="w-full sm:w-1/3">
              <CustomDropdown
                options={statusOptions}
                value={statusFilter}
                onChange={setStatusFilter}
                variant="status"
                statusStyles={statusStyles}
                placeholder="All Status"
                className="w-full py-3 px-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] text-sm"
                showTickMark={false}
              />
            </div>

            {/* Sort By Dropdown - 1/3 width */}
            <div className="w-full sm:w-1/3">
              <CustomDropdown
                options={sortByOptions}
                value={sortByFilter}
                onChange={setSortByFilter}
                variant="sortby"
                placeholder="Sort By"
                className="w-full py-3 px-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] text-sm"
                showTickMark={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div>
        <CustomTable
          columns={SubscriptionManagementColumn}
          data={paginatedData}
          headerStyles={{
            backgroundColor: "#202020",
          }}
          hasWrapperBorder={true}
          wrapperBorderColor="#272725"
          cellBorderColor="#272725"
          noDataMessage="No subscription plans found matching your criteria."
        />
      </div>

      {/* Pagination */}
      {filteredData.length > 0 && (
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          hasNextPage={hasNextPage}
          hasPrevPage={hasPrevPage}
          onPageChange={handlePageChange}
          totalItems={filteredData.length}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={handleItemsPerPageChange}
          showItemsPerPage={true}
          itemsPerPageOptions={[3, 5, 10, 15, 20, 25, 30, 50]}
          showingLabel="Showing"
          resultsLabel="results"
        />
      )}
    </div>
  );
}
