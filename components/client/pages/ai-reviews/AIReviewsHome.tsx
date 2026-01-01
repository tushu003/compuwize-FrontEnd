'use client'
import React, { useState } from 'react'
 
import PageHeader from '@/components/reusable/PageHeader'
import CustomTabs from '@/components/reusable/CustomTabs';
import Replied from './Replied';
import NotReplied from './NotReplied';

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number; // Add count for badge
  icon?: React.ReactNode;
}

type PlatformTab = "replied" | "not-replied";

export default function AIReviewsHome() {
  const [activeTab, setActiveTab] = useState<PlatformTab>("replied");
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for counts
  const replyStats = {
    replied: 12,
    notReplied: 8,
  };

  const platformTabs: TabItem<PlatformTab>[] = [
    {
      id: "replied",
      label: "Replied",
      count: replyStats.replied,
    },
    {
      id: "not-replied",
      label: "Not Replied",
      count: replyStats.notReplied,
    },
  ];

  const handleTabChange = (tabId: PlatformTab) => {
    setIsLoading(true);
    setActiveTab(tabId);
    
    // Simulate loading delay
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  return (
    <div>
      <PageHeader 
        title='Reviews AI' 
        subtitle='Monitor, Manage, and Respond. All You Need to Boost Your Reputation'
      />
      
      <div className='mt-4'>
        <CustomTabs 
          activeTab={activeTab} 
          tabs={platformTabs} 
          onTabChange={handleTabChange}
        />
      </div>

      {isLoading ? (
        <div className="mt-8 flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FE5000]"></div>
        </div>
      ) : (
        <>
          {activeTab === "replied" ? (
            <div className="mt-6">
             <Replied/>
            </div>
          ) : (
             <NotReplied/>
          )}
        </>
      )}
    </div>
  )
}