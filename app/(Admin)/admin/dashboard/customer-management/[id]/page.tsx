"use client";
import PageHeader from "@/components/reusable/PageHeader";
import React, { useState } from "react";
import CustomTabs, { TabItem } from "@/components/reusable/CustomTabs";
 
import Link from "next/link";
import OverviewTab from "@/components/admin/pages/customer-management/OverviewTab";
import AIAgentsTab from "@/components/admin/pages/customer-management/AIAgentsTab";
import IntegrationTab from "@/components/admin/pages/customer-management/IntegrationTab";
import SubscriptionTab from "@/components/admin/pages/customer-management/SubscriptionTab";
import BillingHistoryTab from "@/components/admin/pages/customer-management/BillingHistoryTab";

type CustomerTab = "overview" | "ai-agents" | "integration" | "subscription" | "billing-history";

export default function CustomerManagementPage() {
  const customerTabs: TabItem<CustomerTab>[] = [
    {
      id: "overview",
      label: "Overview",
    },
    {
      id: "ai-agents",
      label: "AI Agents",
    },
    {
      id: "integration",
      label: "Integration",
    },
    {
      id: "subscription",
      label: "Subscription",
    },
    {
      id: "billing-history",
      label: "Billing History",
    },
  ];

  const tabContents: Record<CustomerTab, React.ReactNode> = {
    overview: <OverviewTab />,
    "ai-agents": <AIAgentsTab />,
    integration: <IntegrationTab />,
    subscription: <SubscriptionTab />,
    "billing-history": <BillingHistoryTab />,
  };

  const [activeTab, setActiveTab] = useState<CustomerTab>("overview");

  // Create a type-safe handler for tab change
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId as CustomerTab);
  };
 

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle="Send requests, track history, and configure automatic reminders"
      
        className="md:items-center"
      />

      <CustomTabs
        tabs={customerTabs}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        className="my-4"
        storageKey="customer-management-tab"
      />

      {/* Tab Content Display */}
      <div className="rounded-xl">
        <div className="">
          {/* Display content based on active tab */}
          {tabContents[activeTab]}
        </div>
      </div>
    </div>
  );
}