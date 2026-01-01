"use client";
import PageHeader from "@/components/reusable/PageHeader";
import React, { useState } from "react";
import CustomTabs, { TabItem } from "@/components/reusable/CustomTabs";
import SendWhiteN from "@/components/Icons/ClientDashboardIcon/send-request/SendWhiteNIcon";
import HistoryIcon from "@/components/Icons/ClientDashboardIcon/send-request/HistoryIcon";
import RemaindersIcon from "@/components/Icons/ClientDashboardIcon/send-request/RemaindersIcon";
import SendReqSettings from "./SendReqSettings";
import History from "./History";
import { useRouter } from "next/navigation";
import Reminders from "./Reminders";
import Link from "next/link";
 

type PlatformTab = "request" | "history" | "reminders";

export default function  SendReviewRequest() {

  const platformTabs: TabItem<PlatformTab>[] = [
    {
      id: "request",
      label: "Send Request",
      icon: <SendWhiteN />,
    },
    {
      id: "history",
      label: "View Request History",
      icon: <HistoryIcon />,
    },
    {
      id: "reminders",
      label: "Reminders",
      icon: <RemaindersIcon />,
    },

    // You can add more tabs by extending the PlatformTab type
    // type PlatformTab = "google" | "facebook" | "instagram" | "youtube";
  ];

 

  const tabContents: Record<PlatformTab, React.ReactNode> = {
    request: <SendReqSettings />,
    history: <History />,
    reminders: <Reminders/>
  };

  const [activeTab, setActiveTab] = useState("request");
 

  const headerRightComponent = (
    <Link
       href='/dashboard/reviews/send-request/create-templates'
      className=" text-base text-[#fff] bg-[#FE5000] rounded-[8px] cursor-pointer font-semibold py-2.5 px-4"
    >
      Create template
    </Link>
  );

  return (
    <div>
      <PageHeader
        title="Send Request"
        subtitle="Send requests, track history, and configure automatic reminders"
        rightComponent={headerRightComponent}
        className="md:items-center"
      />

      <CustomTabs
        tabs={platformTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        className="  bg-[#202020] my-4"
        storageKey="send_request"
      />

      {/* Simple QR Code Display */}
      <div className="rounded-xl   ">
        <div className=" ">
          {/* <span className="text-[#909296] text-sm">
                  {activeTab === "google" ? "Google" : activeTab === "facebook" ? "Facebook": "Youtube"} Review QR Code
                </span> */}
          {/* Display content based on active tab */}
          {tabContents[activeTab]}
        </div>
      </div>
      {/* <div className="mt-4"></div> */}
    </div>
  );
}
