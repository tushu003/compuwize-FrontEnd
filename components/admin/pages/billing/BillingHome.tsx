'use client'
import React, { useState } from 'react';
 
import GrothOrangeIcon from '@/components/Icons/AdminDashboardIcon/dashboardHome/GrothOrangeIcon';
import WalletOrangeIcon from '@/components/Icons/AdminDashboardIcon/dashboardHome/WalletOrangeIcon';
import RestartIcon from '@/components/Icons/AdminDashboardIcon/subscription-plan/RestartIcon';
import SkipIcon from '@/components/Icons/AdminDashboardIcon/subscription-plan/SkipIcon';
import DecreaseIcon from '@/components/Icons/ClientDashboardIcon/analytics/DecreaseIcon';
import IncreaseIcon from '@/components/Icons/ClientDashboardIcon/analytics/IncreaseIcon';
import PageHeader from '@/components/reusable/PageHeader';
import statesbg from "@/public/images/client-home/states-card-bg.png";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import Image from 'next/image';
import CustomDropdown from '@/components/reusable/CustomDropdown';
import CustomTable from '@/components/reusable/CustomTable';
 
import SearchIcon from '@/components/Icons/ClientDashboardIcon/SearchIcon';
import { BillingColumn, sampleBillingData } from '../../columns/BillingColumn';

export default function BillingHome() {
  // State variables for filters
  const [searchQuery, setSearchQuery] = useState('');
  const [planFilter, setPlanFilter] = useState('all');
  const [sortByFilter, setSortByFilter] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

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

  const planOptions = [
    { value: "all", label: "All Plan" },
    { value: "pro", label: "Pro" },
    { value: "starter", label: "Starter" },
    { value: "professional", label: "Professional" },
  ];

  const sortByOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "a_to_z", label: "A to Z" },
  ];

  // Handle view action for table
  const handleView = (row: any) => {
    console.log("View details:", row);
    // Add your view logic here
  };

  // Handle delete action for table
  const handleDelete = (id: any) => {
    console.log("Delete:", id);
    // Add your delete logic here
  };

  // Filter data based on search and filters
  const filteredData =  sampleBillingData.filter(item => {
    // Search filter
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.plan.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Plan filter
    const matchesPlan = planFilter === 'all' || 
      item.plan.toLowerCase() === planFilter.toLowerCase();
    
    return matchesSearch && matchesPlan;
  });

  // Sort data based on sortByFilter
  const sortedData = [...filteredData].sort((a, b) => {
    switch(sortByFilter) {
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'oldest':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'a_to_z':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const itemsPerPage = 10;

  return (
    <div>
      <PageHeader 
        title='Billing History' 
        subtitle='Review all your past invoices, payments, and subscription charges in one place.'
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
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 relative z-10">
          {/* Search Bar */}
          <div className="w-full lg:w-auto min-w-[200px] max-w-[300px] relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or plan..."
              className="w-full pl-10 pr-4 py-3 border border-[#383A3F] rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#2D2D2D] text-white text-sm placeholder:text-[#AAAAB0]"
            />
          </div>

          {/* Dropdowns Container */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* All Plan Dropdown */}
            <div className="w-full sm:w-[160px]">
              <CustomDropdown
                options={planOptions}
                value={planFilter}
                onChange={setPlanFilter}
                variant="sortby"
                placeholder="All Plan"
                className="w-full py-3 px-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] text-sm text-[#C1C2C5]"
                showTickMark={false}
              />
            </div>

            {/* Sort By Dropdown */}
            <div className="w-full sm:w-[160px]">
              <CustomDropdown
                options={sortByOptions}
                value={sortByFilter}
                onChange={setSortByFilter}
                variant="sortby"
                placeholder="Sort By"
                className="w-full py-3 px-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] text-sm text-[#C1C2C5]"
                showTickMark={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="border-x border-b border-[#272725] rounded-b-2xl overflow-hidden">
        <CustomTable
          columns={BillingColumn}
          data={sortedData}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onView={handleView}
          onDelete={handleDelete}
          noDataMessage="No billing records found"
          minWidth={1200}
          headerStyles={{
            backgroundColor: "#2D2D2D",
            textColor: "#C1C2C5",
            fontSize: "14px",
            fontWeight: "500",
            padding: "16px",
          }}
          borderColor="#272725"
          cellBorderColor="#383A3F"
          hasWrapperBorder={false}
          wrapperBorderColor="#272725"
          roundedClass="rounded-lg"
        />
      </div>
    </div>
  );
}