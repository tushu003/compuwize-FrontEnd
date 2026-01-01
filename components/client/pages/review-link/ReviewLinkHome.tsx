"use client";
import React, { useState } from "react";
import FacebookWhite from "@/components/Icons/ClientDashboardIcon/Home/FacebookWhite";
import GoogleWhite from "@/components/Icons/ClientDashboardIcon/Home/GoogleWhite";
import CustomTabs, { TabItem } from "@/components/reusable/CustomTabs";
import PageHeader from "@/components/reusable/PageHeader";
import Image from "next/image";
import ReviewLink from "@/components/client/pages/review-link/ReviewLink";
import QrCode from "@/components/client/pages/review-link/QrCode";



type PlatformTab = "google" | "facebook";
type PlatformTab2 = "link" | "qr";

export default function ReviewLinHome() {
  const [activeTab, setActiveTab] = useState<string>("google");
  const [activeSubTab, setActiveSubTab] = useState<string>("link");

  const platformTabs: TabItem<string>[] = [
    {
      id: "google",
      label: "Google",
      icon: <GoogleWhite />,
    },
    {
      id: "facebook",
      label: "Facebook",
      icon: <FacebookWhite />,
    },
  ];

  const platformTabs2: TabItem<string>[] = [
    {
      id: "link",
      label: "Link",
    },
    {
      id: "qr",
      label: "QR Code",
    },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId as PlatformTab);
  };

  const handleSubTabChange = (tabId: string) => {
    setActiveSubTab(tabId as PlatformTab2);
  };

  // Sub-tab contents for Google
  const googleSubContents: Record<string, React.ReactNode> = {
    link:  <ReviewLink/>,
    qr: <QrCode/>,
  };

  // Sub-tab contents for Facebook
  const facebookSubContents: Record<string, React.ReactNode> = {
    link: (
       <ReviewLink/>
    ),
    qr: <QrCode/>,
  };

  // Cast activeTab and activeSubTab to ensure type safety
  const typedActiveTab = activeTab as PlatformTab;
  const typedActiveSubTab = activeSubTab as PlatformTab2;

  // Main tab contents with nested tabs
  const tabContents: Record<string, React.ReactNode> = {
    google: (
      <div>
        <CustomTabs
          tabs={platformTabs2}
          activeTab={activeSubTab}
          onTabChange={handleSubTabChange}
        />
        <div style={{ marginTop: "20px" }}>
          {googleSubContents[activeSubTab]}
        </div>
      </div>
    ),
    facebook: (
      <div>
        <CustomTabs
          tabs={platformTabs2}
          activeTab={activeSubTab}
          onTabChange={handleSubTabChange}
        />
        <div style={{ marginTop: "20px" }}>
          {facebookSubContents[activeSubTab]}
        </div>
      </div>
    ),
  };

  return (
    <div>
      <PageHeader
        title="QR & Review Link"
        subtitle="Create and customize your QR code"
        rightComponent={
          <CustomTabs
            tabs={platformTabs}
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />
        }
      />

      <div style={{ marginTop: "20px" }}>{tabContents[typedActiveTab]}</div>
    </div>
  );
}
