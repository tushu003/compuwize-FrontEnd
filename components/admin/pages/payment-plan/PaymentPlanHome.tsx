"use client";
import React, { useState, useMemo } from "react";
import PageHeader from "@/components/reusable/PageHeader";
import Image from "next/image";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import OrangeTik from "@/components/Icons/ClientDashboardIcon/Home/OrangeTik";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";
import ListIcon from "@/components/Icons/AdminDashboardIcon/payment-plan/ListIcon";
import CustomTable from "@/components/reusable/CustomTable";
import GridIcon from "@/components/Icons/AdminDashboardIcon/payment-plan/GridIcon";
import { SubPlanColumn } from "../../columns/SubPlanColumn";
import CustomModal from "@/components/reusable/CustomModal";  
import { Plus } from "lucide-react";
import CurrencyInputWithDropdown from "./CurrencyInputWithDropdown";

// Define sample data with only 2 plans
const sampleSubscriptionData = [
  {
    no: 1,
    plan: "Pro",
    billingCycle: "Monthly",
    price: 49,
    totalSubscribers: 200,
    status: "Active",
    createdAt: "2024-01-15T16:30:00Z",
    id: "sub_001",
  },
  {
    no: 2,
    plan: "Basic",
    billingCycle: "Monthly",
    price: 29,
    totalSubscribers: 120,
    status: "Inactive",
    createdAt: "2024-01-12T09:20:00Z",
    id: "sub_002",
  },
];

export default function PaymentPlanHome() {
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid"); // 'grid' or 'table'
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortByFilter, setSortByFilter] = useState<string>("newest");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // State for create plan form
  const [planName, setPlanName] = useState("");
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [platform, setPlatform] = useState("Both");
  const [credit, setCredit] = useState("unlimited");
  const [replayCredit, setReplayCredit] = useState("unlimited");
  const [aiAgent, setAiAgent] = useState("unlimited");
  const [futureControl, setFutureControl] = useState("unlimited");
  const [price, setPrice] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeature, setNewFeature] = useState("");
  const [activePlan, setActivePlan] = useState(false);
  const [freeTrial, setFreeTrial] = useState(false);

  const featuresList = [
    "Send review requests via Google and Facebook.",
    "Full access to paid features after trial ends.",
    "Unlimited review requests per month",
    "AI-generated professional, multilingual replies.",
    "Create custom message templates with review links.",
    "Advanced analytics dashboard",
  ];

  const otherDetails = [
    {
      name: "Platform",
      value: "Facebook",
    },
    {
      name: "Total Subscribers",
      value: "220",
    },
    {
      name: "Request Credits",
      value: "Unlimited",
    },
    {
      name: "Review Reply Credits",
      value: "Unlimited",
    },
    {
      name: "Total AI Agent",
      value: "12",
    },
  ];

  // Status options - only Active and Inactive
  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  const statusStyles = {
    active: {
      borderColor: "border-[#2ABA3B]",
      textColor: "text-[#2ABA3B]",
      dotColor: "bg-[#2ABA3B]",
      showDot: true,
    },
    inactive: {
      borderColor: "border-[#EB3D4D]",
      textColor: "text-[#EB3D4D]",
      dotColor: "bg-[#EB3D4D]",
      showDot: true,
    },
    all: {
      borderColor: "border-gray-400",
      textColor: "text-gray-400",
      dotColor: "bg-gray-400",
      showDot: true,
    },
  };

  // Sort by options - only 3 options
  const sortByOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "a_to_z", label: "A to Z" },
  ];

  // Form dropdown options
  const billingCycleOptions = [
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "biannual", label: "Biannual" },
    { value: "yearly", label: "Yearly" },
    { value: "one-time", label: "One-time" },
  ];
  
  const platformOptions = [
    { value: "both", label: "Both" },
    { value: "facebook", label: "Facebook" },
    { value: "google", label: "Google" },
  ];
  
  const creditsOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];
  
  const replayCreditOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];
  
  const aiAgentOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];
  
  const futureControlOptions = [
    { value: "unlimited", label: "Unlimited" },
    { value: "custom", label: "Custom" },
  ];

  // Filter and sort the data
  const filteredAndSortedData = useMemo(() => {
    let filtered = [...sampleSubscriptionData];

    // Apply search filter - search by plan name only (since there are only 2 plans)
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter((item) =>
        item.plan.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(
        (item) => item.status.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Apply sorting - only 3 options
    switch (sortByFilter) {
      case "newest":
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "oldest":
        filtered.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      case "a_to_z":
        filtered.sort((a, b) => a.plan.localeCompare(b.plan));
        break;
      default:
        // Default sorting by newest
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }

    return filtered;
  }, [searchQuery, statusFilter, sortByFilter]);

  const handleCreatePlan = () => {
    console.log("Creating plan:", {
      planName,
      billingCycle,
      price,
      platform,
      credit,
      replayCredit,
      aiAgent,
      futureControl,
      features,
      activePlan,
      freeTrial
    });
    // Add your API call here to create the plan
    setIsCreateModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setPlanName("");
    setBillingCycle("monthly");
    setPlatform("Both");
    setCredit("unlimited");
    setReplayCredit("unlimited");
    setAiAgent("unlimited");
    setFutureControl("unlimited");
    setPrice("");
    setFeatures([]);
    setNewFeature("");
    setActivePlan(false);
    setFreeTrial(false);
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddFeature();
    }
  };

  const rightContent = (
    <button 
      onClick={() => setIsCreateModalOpen(true)}
      className="py-2 px-8 bg-[#FE5000] rounded-[8px] text-white font-semibold hover:bg-[#FE5000]/80 cursor-pointer"
    >
      Create plan
    </button>
  );

  return (
    <div>
      <PageHeader
        title="Payment Plans"
        subtitle="Create and manage subscription plans with ease."
        rightComponent={rightContent}
      />

      {/* Create Plan Modal */}
      <CustomModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        className="max-w-[725px] w-[90%] mx-auto rounded-2xl"
        title="Create a plan"
        closeButton={true}
      >
        <div className="overflow-y-auto max-h-[calc(100vh-120px)] custom-scrollbar">
          <div className="p-4 md:p-6 border-b border-[#272725] space-y-4">
            {/* first row */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex flex-col flex-1 w-full">
                <label
                  htmlFor="plan-name"
                  className="text-sm text-[#AAAAB0] mb-2"
                >
                  Plan Name
                </label>
                <input
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  placeholder="Enter plan name"
                  className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] placeholder:text-sm placeholder:text-[#AAAAB0] focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent w-full"
                />
              </div>
              <div className="flex flex-col flex-1 w-full relative z-[100]">
                <label
                  htmlFor="billing-cycle"
                  className="text-sm text-[#AAAAB0] mb-2"
                >
                  Billing Cycle
                </label>
                <CustomDropdown
                  options={billingCycleOptions}
                  value={billingCycle}
                  onChange={setBillingCycle}
                  placeholder="Select billing cycle"
                  variant="sortby"
                  showTickMark={false}
                  className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
                  menuZIndex="z-[100]"
                  parentZIndex="z-[101]"
                />
              </div>
            </div>
            
            {/* Price with Currency Dropdown - 2nd row */}
            <div className="relative z-[90]">
              <label className="block text-sm text-[#909296] mb-2">Price *</label>
              <CurrencyInputWithDropdown
                value={price}
                onChange={(value, currencyCode, currencySymbol) => {
                  setPrice(value);
                  console.log("Price:", value, currencyCode, currencySymbol);
                }}
                placeholder="Enter price"
                defaultCurrency="US"
                className="w-full"
              />
            </div>

            {/* 3rd row */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex flex-col flex-1 w-full relative z-[80]">
                <label className="text-sm text-[#AAAAB0] mb-2">
                  Platform
                </label>
                <CustomDropdown
                  options={platformOptions}
                  value={platform}
                  onChange={setPlatform}
                  placeholder="Select option"
                  variant="sortby"
                  showTickMark={false}
                  className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
                  menuZIndex="z-[80]"
                  parentZIndex="z-[81]"
                />
              </div>
              <div className="flex flex-col flex-1 w-full relative z-[70]">
                <label className="text-sm text-[#AAAAB0] mb-2">
                  Request Credits
                </label>
                <CustomDropdown
                  options={creditsOptions}
                  value={credit}
                  onChange={setCredit}
                  placeholder="Select option"
                  variant="sortby"
                  showTickMark={false}
                  className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
                  menuZIndex="z-[70]"
                  parentZIndex="z-[71]"
                />
              </div>
            </div>

            {/* 4th row */}
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex flex-col flex-1 w-full relative z-[60]">
                <label className="text-sm text-[#AAAAB0] mb-2">
                  Review Reply Credits
                </label>
                <CustomDropdown
                  options={replayCreditOptions}
                  value={replayCredit}
                  onChange={setReplayCredit}
                  placeholder="Select option"
                  variant="sortby"
                  showTickMark={false}
                  className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
                  menuZIndex="z-[60]"
                  parentZIndex="z-[61]"
                />
              </div>
              <div className="flex flex-col flex-1 w-full relative z-[50]">
                <label className="text-sm text-[#AAAAB0] mb-2">
                  Total AI Agent
                </label>
                <CustomDropdown
                  options={aiAgentOptions}
                  value={aiAgent}
                  onChange={setAiAgent}
                  placeholder="Select option"
                  variant="sortby"
                  showTickMark={false}
                  className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
                  menuZIndex="z-[50]"
                  parentZIndex="z-[51]"
                />
              </div>
            </div>

            {/* Single dropdown row */}
            <div className="relative z-[40]">
              <label className="text-sm text-[#AAAAB0] mb-2 block">
                AI Agent Feature Control
              </label>
              <CustomDropdown
                options={futureControlOptions}
                value={futureControl}
                onChange={setFutureControl}
                placeholder="Select option"
                variant="sortby"
                showTickMark={false}
                className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] w-full"
                menuZIndex="z-[40]"
                parentZIndex="z-[41]"
                maxHeight={200}
              />
            </div>

            {/* Features Section */}
            <div>
              <label htmlFor="features" className="text-sm text-[#AAAAB0] mb-2 block">
                Features
              </label>
              
              {/* Display existing features */}
              {features.length > 0 && (
                <div className="mb-3 space-y-2">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center justify-between bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] px-4 py-2">
                      <span className="text-[#C1C2C5] text-sm">{feature}</span>
                      <button
                        type="button"
                        onClick={() => setFeatures(features.filter((_, i) => i !== index))}
                        className="text-[#FE5000] hover:text-[#fe5000]/80 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Add new feature input with orange plus button */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex-1 w-full">
                  <input
                    type="text"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Add a feature..."
                    className="py-4 px-6 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] placeholder:text-sm placeholder:text-[#AAAAB0] focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent w-full"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddFeature}
                  className="h-[56px] w-full sm:w-[56px] flex items-center justify-center bg-[#FE5000] hover:bg-[#fe5000]/80 rounded-[8px] cursor-pointer transition-colors flex-shrink-0"
                  title="Add feature"
                >
                  <Plus size={24} className="text-white" />
                </button>
              </div>
            </div>

            {/* Switch Rows */}
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base md:text-lg text-[#C1C2C5]">Active Plan</h3>
                <div className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={activePlan}
                    onChange={(e) => setActivePlan(e.target.checked)}
                    className="sr-only"
                    id="active-plan-toggle"
                  />
                  <label
                    htmlFor="active-plan-toggle"
                    className={`block w-12 h-6 rounded-full cursor-pointer transition-colors ${
                      activePlan ? 'bg-[#FE5000]' : 'bg-[#383A3F]'
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                        activePlan ? 'transform translate-x-6' : ''
                      }`}
                    />
                  </label>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-base md:text-lg text-[#C1C2C5]">Start with free trial?</h3>
                <div className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={freeTrial}
                    onChange={(e) => setFreeTrial(e.target.checked)}
                    className="sr-only"
                    id="free-trial-toggle"
                  />
                  <label
                    htmlFor="free-trial-toggle"
                    className={`block w-12 h-6 rounded-full cursor-pointer transition-colors ${
                      freeTrial ? 'bg-[#FE5000]' : 'bg-[#383A3F]'
                    }`}
                  >
                    <span
                      className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                        freeTrial ? 'transform translate-x-6' : ''
                      }`}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 bg-[#1d1d1d] border-t border-[#272725]">
            <div className="flex flex-col sm:flex-row justify-end gap-3 p-4 md:p-6">
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-white text-base font-semibold border border-[#383A3F] py-2 px-6 rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors w-full sm:w-auto"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePlan}
                className="text-white text-base font-semibold border border-[#FE5000] bg-[#FE5000] hover:bg-[#fe5000]/80 py-2 px-8 rounded-[8px] cursor-pointer transition-colors w-full sm:w-auto"
              >
                Create Plan
              </button>
            </div>
          </div>
        </div>
      </CustomModal>

      {/* Grid View Section - Conditionally Rendered */}
      {viewMode === "grid" && (
        <div className="relative py-4 px-5 border border-[#272725] rounded-2xl mt-4">
          <Image
            src={reviewbgImg}
            alt="review-image"
            className="absolute top-0 left-0"
          />
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="w-full lg:w-[400px] relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <SearchIcon />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by plan name..."
                className="w-full pl-10 pr-3 py-2.5 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#1A1A1A] text-white text-sm"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <button
                className="cursor-pointer"
                onClick={() => setViewMode("table")}
              >
                <ListIcon />
              </button>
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

          {/* Card Grid Content - Only 2 plans */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 w-full mt-4">
            {filteredAndSortedData.length > 0 ? (
              filteredAndSortedData.map((plan) => (
                <div
                  key={plan.id}
                  className="px-[18px] py-6 border border-[#2B2D32] rounded-[8px] relative flex-1"
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-base text-[#C1C2C5] font-semibold">
                      {plan.plan} Plan
                    </h3>
                    <div
                      className={`flex items-center gap-1 py-0.5 px-2 border rounded-full ${
                        plan.status.toLowerCase() === "active"
                          ? "border-[#36B22F]"
                          : "border-[#EB3D4D]"
                      }`}
                    >
                      <div
                        className={`w-1 h-1 rounded-full ${
                          plan.status.toLowerCase() === "active"
                            ? "bg-[#36B22F]"
                            : "bg-[#EB3D4D]"
                        }`}
                      ></div>
                      <p
                        className={`text-xs ${
                          plan.status.toLowerCase() === "active"
                            ? "text-[#36B22F]"
                            : "text-[#EB3D4D]"
                        }`}
                      >
                        {plan.status}
                      </p>
                    </div>
                  </div>

                  <div className="">
                    <h3 className="text-3xl text-[#C1C2C5] font-semibold mb-2">
                      ${plan.price}
                      <span className="text-sm text-[#909296]">
                        /{plan.billingCycle.toLowerCase()}
                      </span>
                    </h3>
                    <p className="text-sm text-[#909296]">
                      Billed {plan.billingCycle.toLowerCase()} after trial
                    </p>
                  </div>

                  <div className="border border-[#2ABA3B] rounded-[8px] py-3 px-2 bg-[#1e281f] my-8">
                    <h3 className="text-base text-[#59D55C] font-medium text-center mb-2">
                      Start With 30-Day Free Trial
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-1 sm:gap-1.5">
                      <p className="text-xs text-[#59D55C]">
                        5 review request included
                      </p>
                      <div className="hidden sm:block w-1 h-1 bg-[#59D55C] rounded-full"></div>
                      <p className="text-xs text-[#59D55C]">
                        No credit card charges until trial ends
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="space-y-4">
                      {featuresList.map((feature, index) => (
                        <div className="flex items-center gap-4" key={index}>
                          <OrangeTik />
                          <p className="text-xs text-[#C1C2C5]">{feature}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 my-8">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#C1C2C5] font-semibold">
                        Billing Cycle
                      </p>
                      <p className="text-xs text-[#C1C2C5]">
                        {plan.billingCycle}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#C1C2C5] font-semibold">
                        Total Subscribers
                      </p>
                      <p className="text-xs text-[#C1C2C5]">
                        {plan.totalSubscribers.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#C1C2C5] font-semibold">
                        Created On
                      </p>
                      <p className="text-xs text-[#C1C2C5]">
                        {new Date(plan.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    {otherDetails.map((item, index) => (
                      <div
                        className="flex items-center justify-between"
                        key={index}
                      >
                        <p className="text-sm text-[#C1C2C5] font-semibold">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#C1C2C5]">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-8">
                    <button className="text border border-[#383A3F] py-3 w-full rounded-[8px] cursor-pointer">
                      Delete
                    </button>
                    <button className="text-white text-base font-semibold py-3 border border-transparent rounded-[8px] bg-[#FE5000] w-full hover:bg-[#FE5000]/80 cursor-pointer">
                      Edit
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full py-12 text-center">
                <p className="text-[#909296] text-sm">
                  No subscription plans found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Table View Section - Conditionally Rendered */}
      {viewMode === "table" && (
        <div>
          <div className="relative py-4 px-5 border border-[#272725] rounded-t-2xl mt-4">
            <Image
              src={reviewbgImg}
              alt="review-image"
              className="absolute top-0 left-0"
            />
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="w-full lg:w-[400px] relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <SearchIcon />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by plan name..."
                  className="w-full pl-10 pr-3 py-2.5 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#1A1A1A] text-white text-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                <button
                  className="cursor-pointer"
                  onClick={() => setViewMode("grid")}
                >
                  <GridIcon />
                </button>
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

          <CustomTable
            columns={SubPlanColumn}
            data={filteredAndSortedData}
            headerStyles={{
              backgroundColor: "#202020",
            }}
            hasWrapperBorder={true}
            wrapperBorderColor="#272725"
            cellBorderColor="#272725"
            noDataMessage="No subscription plans found matching your criteria."
          />
        </div>
      )}
    </div>
  );
}