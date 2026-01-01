import React from "react";
import PageHeader from "@/components/reusable/PageHeader";
import SendIcon from "@/components/Icons/ClientDashboardIcon/Home/SendIcon";
import StarMessageIcon from "@/components/Icons/ClientDashboardIcon/Home/StarMessageIcon";
import StarGlow from "@/components/Icons/ClientDashboardIcon/Home/StarGlow";
import UsersMessage from "@/components/Icons/ClientDashboardIcon/Home/UsersMessage";
import Image from "next/image";
import statesbg from "@/public/images/client-home/states-card-bg.png";
import IncreaseIcon from "@/components/Icons/ClientDashboardIcon/analytics/IncreaseIcon";
import DecreaseIcon from "@/components/Icons/ClientDashboardIcon/analytics/DecreaseIcon";
import CalenderIcon from "@/components/Icons/ClientDashboardIcon/analytics/CalenderIcon";

import { ChartPieDonut } from "./ChartPieDonut";
import { ChartAreaAxes } from "./ChartAreaAxes";

import { BarChartDefault } from "./BarChartdefault";
import { ActivityItem, RecentActivityItem } from "./RecentActivityItem";

interface StatCardProps {
  title: string;
  value: string | number;
  period: string;
  icon: React.ReactNode;
  level?: "increase" | "decrease";
}

const mockActivities: ActivityItem[] = [
  {
    id: "1",
    type: "review",
    title: "New review received",
    description:
      "Outstanding! From start to finish, everything was perfect. The attention to detail was exceptional.",
    time: "Jan 15, 4:30 PM",
    userName: "Jennifer Lee",
    status: "pending",
    rating: 5,
    iconColor: "#FBBD00",
  },
  {
    id: "2",
    type: "request",
    title: "Review request sent to Sarah Johnson",
    description:
      "Need assistance with account setup and configuration. Having trouble connecting to the API endpoints.",
    time: "Jan 15, 3:45 PM",
    userName: "Robert Chen",

    iconColor: "#7A75FF",
  },
  {
    id: "3",
    type: "review",
    title: "New review received",
    description:
      "Good overall experience but the mobile app could use some improvements. The web interface is excellent!",
    time: "Jan 15, 2:15 PM",
    userName: "Michael Rodriguez",
    status: "replied",
    rating: 4,
    iconColor: "#FBBD00",
  },
  {
    id: "4",
    type: "request",
    title: "Feature request submitted",
    description:
      "Would love to see dark mode implementation and keyboard shortcuts for faster navigation.",
    time: "Jan 15, 1:30 PM",
    userName: "Sarah Johnson",
    status: "pending",
    iconColor: "#36B22F",
  },
];

export default function Analytics() {
  const statCardsData: StatCardProps[] = [
    {
      title: "Total Requests",
      value: 500,
      period: "+4% vs last month",
      icon: <SendIcon />,
      level: "increase",
    },
    {
      title: "Total Reviews",
      value: 50,
      period: "0% vs last month",
      icon: <StarMessageIcon />,
      level: "decrease",
    },
    {
      title: "Average Rating",
      value: 4.8,
      period: "+0.3 vs last month",
      icon: <StarGlow />,
      level: "increase",
    },
    {
      title: "Response Rate",
      value: "80%",
      period: "+9% vs last month",
      icon: <UsersMessage />,
      level: "decrease",
    },
  ];
  return (
    <div>
      <PageHeader
        title="Analytics & Insights"
        subtitle="Track your review performance and customer engagement"
      />

      {/* stats cards */}
      <div className="mt-4  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {statCardsData.map((card, index) => (
          <div
            className="p-4 relative border border-[#383A3F] rounded-[12px]   overflow-hidden"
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
            <div className=" flex items-center  gap-1 mt-4">
              {card.level === "increase" ? (
                <IncreaseIcon />
              ) : card.level === "decrease" ? (
                <DecreaseIcon />
              ) : null}
              <p className="text-xs text-[#909296]  relative z-10">
                {card.period}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* charts */}
      <div className="flex flex-col lg:flex-row w-full  gap-4 mt-4 ">
        {/* bar chart */}
        <div className="w-full lg:w-[35%]   rounded-lg   border-[1.028px]  border-[#383A3F] py-6 px-4">
          <div className=" flex items-center justify-between">
            <h2 className=" text-white text-base font-semibold">
              Rating Distribution
            </h2>
            <button className=" py-1.5 px-2 flex items-center gap-2 border border-[#323B49] rounded-sm cursor-pointer text-xs text-[#fff]">
              This month
              <CalenderIcon />
            </button>
          </div>

          <BarChartDefault />
        </div>

        {/*  pie chart */}
        <div className="w-full lg:w-[30%]   rounded-lg border border-[#383A3F] py-6 px-4">
          <div className=" flex items-center justify-between">
            <h2 className=" text-white text-base font-semibold">
              Platform Distribution
            </h2>
            <button className=" py-1.5 px-2 flex items-center gap-2 border border-[#323B49] rounded-sm cursor-pointer text-xs text-[#fff]">
              This month
              <CalenderIcon />
            </button>
          </div>
          <ChartPieDonut />
        </div>

        {/* Team Performance line chart */}
        <div className="w-full lg:w-[35%]   rounded-lg   border-[1.028px]  border-[#383A3F] py-6 px-4">
          <div className=" flex items-center justify-between">
            <h2 className=" text-white text-base font-semibold">
              Team Performance
            </h2>
            <button className=" py-1.5 px-2 flex items-center gap-2 border border-[#323B49] rounded-sm cursor-pointer text-xs text-[#fff]">
              This month
              <CalenderIcon />
            </button>
          </div>
          <ChartAreaAxes />
        </div>
      </div>

      {/* Recent Activity */}
      <div className=" mt-4 border border-[#383A3F] p-4 rounded-[12px] h-[500px] overflow-y-auto custom-scrollbar">
        <h2 className=" text-lg text-[#C1C2C5] font-semibold ">
          Recent Activity
        </h2>

        <div className="space-y-4 mt-4">
          {mockActivities.map((activity) => (
            <RecentActivityItem key={activity.id} activity={activity} />
          ))}
        </div>
      </div>
    </div>
  );
}

 
