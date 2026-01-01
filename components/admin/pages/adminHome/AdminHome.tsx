'use client'
import React, { useState } from "react";
import { ChartAreaAxes } from "@/components/admin/pages/adminHome/AreaChart";
import { ChartBarStacked } from "@/components/admin/pages/adminHome/BarChart";
import { ChartLineMultiple } from "@/components/admin/pages/adminHome/LineChart";
import { SubscriptionColumns } from "@/components/admin/columns/SubscriptionColumns";
import GrothOrangeIcon from "@/components/Icons/AdminDashboardIcon/dashboardHome/GrothOrangeIcon";
import UserFilterIcon from "@/components/Icons/AdminDashboardIcon/dashboardHome/UserFilterIcon";
import UserIcon from "@/components/Icons/AdminDashboardIcon/dashboardHome/UserIcon";
import WalletOrangeIcon from "@/components/Icons/AdminDashboardIcon/dashboardHome/WalletOrangeIcon";
import DecreaseIcon from "@/components/Icons/ClientDashboardIcon/analytics/DecreaseIcon";
import IncreaseIcon from "@/components/Icons/ClientDashboardIcon/analytics/IncreaseIcon";
import CustomTable from "@/components/reusable/CustomTable";
import PageHeader from "@/components/reusable/PageHeader";
import statesbg from "@/public/images/client-home/states-card-bg.png";
import Image from "next/image";
import subscriptionsData from '@/data/subscriptionsData.json'
import CustomDropdown from "@/components/reusable/CustomDropdown";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";

export default function AdminHome() {
  const [planFilter, setPlanFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortByFilter, setSortByFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const statCardsData = [
    {
      title: "Total user",
      value: 277,
      period: "+4% vs last month",
      icon: <UserIcon />,
      level: "increase",
    },
    {
      title: "Active subscriptions",
      value: 165,
      period: "2% vs last month",
      icon: <WalletOrangeIcon />,
      level: "decrease",
    },
    {
      title: "Monthly Revenue",
      value: "$ 255.84",
      period: "+0.3 vs last month",
      icon: <GrothOrangeIcon />,
      level: "increase",
    },
    {
      title: "Conversion Rate",
      value: "80%",
      period: "+9% vs last month",
      icon: <UserFilterIcon />,
      level: "decrease",
    },
  ];

  // Plan options for dropdown
  const planOptions = [
    { value: "all", label: "All Plans" },
    { value: "basic", label: "Basic Plan" },
    { value: "pro", label: "Pro Plan" },
    { value: "enterprise", label: "Enterprise Plan" },
  ];

  // Status options for dropdown
  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "trail", label: "Trail" },
    { value: "expired", label: "Expired" },
  ];

  // Status styles for the dropdown
  const statusStyles = {
    active: {
      borderColor: 'border-[#2ABA3B]',
      textColor: 'text-[#2ABA3B]',
      dotColor: 'bg-[#2ABA3B]',
      showDot: true,
    },
    trail: {
      borderColor: 'border-[#D39C3D]',
      textColor: 'text-[#D39C3D]',
      dotColor: 'bg-[#D39C3D]',
      showDot: true,
    },
    expired: {
      borderColor: 'border-[#A42AF9]',
      textColor: 'text-[#A42AF9]',
      dotColor: 'bg-[#A42AF9]',
      showDot: true,
    },
    all: {
      borderColor: 'border-gray-400',
      textColor: 'text-gray-400',
      dotColor: 'bg-gray-400',
      showDot: true,
    }
  };

  // Sort by options for dropdown
  const sortByOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "name_asc", label: "Name A-Z" },
    { value: "name_desc", label: "Name Z-A" },
    { value: "amount_high", label: "Amount High-Low" },
    { value: "amount_low", label: "Amount Low-High" },
  ];

  // Filter subscriptions data based on search and filters
  const filteredSubscriptions = subscriptionsData.filter(subscription => {
    // Search filter
    const matchesSearch = searchQuery === "" || 
      subscription.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subscription.plan.toLowerCase().includes(searchQuery.toLowerCase());

    // Plan filter
    const matchesPlan = planFilter === "" || planFilter === "all" || 
      subscription.plan.toLowerCase().includes(planFilter.toLowerCase());

    // Status filter
    const matchesStatus = statusFilter === "" || statusFilter === "all" || 
      subscription.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesPlan && matchesStatus;
  });

  // Sort subscriptions data
  const sortedSubscriptions = [...filteredSubscriptions].sort((a, b) => {
    switch (sortByFilter) {
      case "newest":
        return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
      case "oldest":
        return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
      case "name_asc":
        return a.name.localeCompare(b.name);
      case "name_desc":
        return b.name.localeCompare(a.name);
      case "amount_high":
        return b.amount - a.amount;
      case "amount_low":
        return a.amount - b.amount;
      default:
        return 0;
    }
  });

  return (
    <div>
      <PageHeader
        title="Dashboards"
        subtitle="Get a clear view of your platform's performance."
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

      {/* Charts */}
      <ChartAreaAxes />
      <div className="flex flex-col lg:flex-row items-stretch gap-6">
        <div className="flex-1 min-w-0">
          <ChartLineMultiple />
        </div>
        <div className="flex-1 min-w-0">
          <ChartBarStacked />
        </div>
      </div>

      {/* Subscriptions Section */}
      <div className="space-y-4 border border-[#383A3F] p-4 rounded-[12px] mt-4">
        {/* Header with title and search/filters */}
        <div className=" ">
          {/* Title */}
          <div className="px-0">
           
            <h2 className="text-white text-xl font-semibold">
              Customer Subscription
            </h2>
          </div>

          {/* Search and Dropdowns */}
          <div className="flex justify-between items-center mt-4">
            {/* Search Input */}
            <div className="w-full lg:w-[400px] relative">
              <div className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 ">
                <SearchIcon />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or plan..."
                className="w-full pl-12 pr-3 py-2.5 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#1A1A1A] text-white text-sm"
              />
            </div>

            {/* Dropdowns */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="w-full sm:w-[180px]">
                <CustomDropdown
                  options={planOptions}
                  value={planFilter}
                  onChange={setPlanFilter}
                  variant="sortby"
                  placeholder="All Plans"
                  className="px-3 py-2.5 text-sm"
                />
              </div>
              <div className="w-full sm:w-[180px]">
                <CustomDropdown
                  options={statusOptions}
                  value={statusFilter}
                  onChange={setStatusFilter}
                  variant="status"
                  statusStyles={statusStyles}
                  placeholder="All Status"
                  className="px-3 py-2.5 text-sm"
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
            </div>
          </div>
        </div>

        {/* Table */}
        <CustomTable 
          columns={SubscriptionColumns} 
          data={sortedSubscriptions}  
          headerStyles={{
            backgroundColor: 'transparent',
           
          }}
          hasWrapperBorder={false}
          wrapperBorderColor='#272725'
          cellBorderColor='#272725'
        />
      </div>
    </div>
  );
}