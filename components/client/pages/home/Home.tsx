"use client";
import React, { useState } from "react";
import getStartedbg from "@/public/images/client-home/card-bg-1.png";
import statesbg from "@/public/images/client-home/states-card-bg.png";
import actionbg from "@/public/images/client-home/quick-action-bg.png";
import Image from "next/image";
import LinkIcon from "../../../Icons/ClientDashboardIcon/Home/LinkIcon";
import PremiumIcon from "../../../Icons/ClientDashboardIcon/Home/PremiumIcon";
import SendIcon from "../../../Icons/ClientDashboardIcon/Home/SendIcon";
import StarMessageIcon from "../../../Icons/ClientDashboardIcon/Home/StarMessageIcon";
import StarGlow from "../../../Icons/ClientDashboardIcon/Home/StarGlow";
import UsersMessage from "../../../Icons/ClientDashboardIcon/Home/UsersMessage";
import QrCodeIcon from "../../../Icons/ClientDashboardIcon/Home/QrCodeIcon";
import AnalyticIcon from "../../../Icons/ClientDashboardIcon/Home/AnalyticIcon";
import AIIcon from "../../../Icons/ClientDashboardIcon/Home/AIIcon";
import MessageCrossIcon from "../../../Icons/ClientDashboardIcon/Home/MessageCrossIcon";
 
import PageHeader from "../../../reusable/PageHeader";
import AccountModal from "./AccountModal";
import SendReviewRequestModal from "./SendReviewRequestModal";
import QRCodeModal from "./QrCodeModal";
import PricingModal from "./PricingModal";
import Request from "./Request";
import Reviews from "./Reviews";

interface StatCardProps {
  title: string;
  value: string | number;
  period: string;
  icon: React.ReactNode;
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSendReviewModalOpen, setIsSendReviewModalOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  const statCardsData: StatCardProps[] = [
    {
      title: "Total Requests",
      value: 0,
      period: "This month",
      icon: <SendIcon />,
    },
    {
      title: "Total Reviews",
      value: 0,
      period: "All time",
      icon: <StarMessageIcon />,
    },
    {
      title: "Average Rating",
      value: 0,
      period: "Out of 5",
      icon: <StarGlow />,
    },
    {
      title: "Response Rate",
      value: "0%",
      period: "Reviews received",
      icon: <UsersMessage />,
    },
  ];

 

  return (
    <div className="">
   
      <AccountModal  isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}/>
      <SendReviewRequestModal
        isOpen={isSendReviewModalOpen}
        onClose={() => setIsSendReviewModalOpen(false)}
      />
      <QRCodeModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
      />
      <PricingModal/>

   
      <PageHeader title="Welcome back, Jannatul!" subtitle="Here's what's happening with your reviews today"  className=" items-center"/>

      {/* get started */}
      <div className=" flex flex-col md:flex-row items-center gap-4 w-full mt-4">
        <div className="relative rounded-[12px] p-6 border border-[#383A3F] flex-1 bg-[#202020]">
          <Image
            src={getStartedbg}
            alt="get started bg"
            className="absolute top-0 left-0 z-0"
          />
          <div className="flex items-start gap-3 relative z-10">
            <div className="bg-[#2D2D2D] p-3 rounded-lg">
              <LinkIcon />
            </div>
            <div>
              <h2 className="text-lg text-[#C1C2C5] font-semibold">
                Add business accounts to manage reviews.
              </h2>
              <p className="text-[#909296] mt-1 text-sm leading-[132%]">
                Start managing reviews, sending review requests, and automating
                replies by <br /> connecting Facebook and Google business
                accounts.l
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-base text-white font-semibold py-3 px-6 rounded-[8px] cursor-pointer bg-[#FE5000] mt-4 hover:bg-[#FE5000]/90 transition-colors"
              >
                Add account
              </button>
            </div>
          </div>
        </div>

        <div className="relative rounded-[12px] p-6 border border-[#383A3F] flex-1 bg-[#202020]">
          <Image
            src={getStartedbg}
            alt="get started bg"
            className="absolute top-0 left-0 z-0"
          />
          <div className="flex items-start gap-3 relative z-10">
            <div className="bg-[#2D2D2D] p-3 rounded-lg">
              <PremiumIcon />
            </div>
            <div>
              <h2 className="text-lg text-[#C1C2C5] font-semibold">
                Try All Premium Features Free for 30 Days!{" "}
              </h2>
              <p className="text-[#909296] mt-1 text-sm leading-[132%]">
                Get full access to all premium features. Start with 5 Google
                review requests during <br /> your trial. $49/month afterward.
                Cancel anytime.
              </p>
              <button className="text-base text-white font-semibold py-3 px-6 rounded-[8px] cursor-pointer bg-[#FE5000] mt-4 hover:bg-[#FE5000]/90 transition-colors">
                Start free trial
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* dashboard states  */}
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

            <p className="text-xs text-[#909296] mt-4 relative z-10">
              {card.period}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}

      <div className=" mt-4 border border-[#383A3F] rounded-[12px] p-4 bg-[#202020]">
        <h2 className=" text-lg text-[#C1C2C5] font-semibold">Quick Actions</h2>
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <button
            className=" relative p-2 border border-[#2B2D32]  hover:border-[#FE5000] transition-all ease-in duration-100 rounded-[12px] cursor-pointer"
            onClick={() => setIsSendReviewModalOpen(true)}
          >
            <Image
              src={actionbg}
              alt=" action bg"
              className=" absolute top-0 right-2"
            />
            <div className=" flex items-center gap-3">
              <div className=" bg-[#2D2D2D] p-4 rounded-lg">
                <SendIcon width={29} height={29} />
              </div>

              <div>
                <h3 className=" text-lg text-[#C1C2C5] font-semibold">
                  Send Review Request
                </h3>
                <p className=" text-sm text-[#909296] mt-1">
                  Request reviews from customers
                </p>
              </div>
            </div>
          </button>
          <button
            onClick={() => setIsQrModalOpen(true)}
            className=" hover:border-[#FE5000] transition-all ease-in duration-100 relative p-2 border border-[#2B2D32] rounded-[12px] cursor-pointer"
          >
            <Image
              src={actionbg}
              alt=" action bg"
              className=" absolute top-0 right-2"
            />
            <div className=" flex items-center gap-3">
              <div className=" bg-[#2D2D2D] p-4 rounded-lg">
                <QrCodeIcon />
              </div>

              <div>
                <h3 className=" text-lg text-[#C1C2C5] font-semibold">
                  QR & Review Link
                </h3>
                <p className=" text-sm text-[#909296] mt-1">
                  Customize your messages
                </p>
              </div>
            </div>
          </button>
          <button className="  relative p-2 border border-[#2B2D32] hover:border-[#FE5000] transition-all ease-in duration-100 rounded-[12px] cursor-pointer">
            <Image
              src={actionbg}
              alt=" action bg"
              className=" absolute top-0 right-2"
            />
            <div className=" flex items-center gap-3">
              <div className=" bg-[#2D2D2D] p-4 rounded-lg">
                <AnalyticIcon />
              </div>

              <div>
                <h3 className=" text-lg text-[#C1C2C5] font-semibold">
                  View Analytics
                </h3>
                <p className=" text-sm text-[#909296] mt-1">
                  Track your performance
                </p>
              </div>
            </div>
          </button>
          <button className=" relative p-2 border border-[#2B2D32] hover:border-[#FE5000] transition-all ease-in duration-100 rounded-[12px] cursor-pointer">
            <Image
              src={actionbg}
              alt=" action bg"
              className=" absolute top-0 right-2"
            />
            <div className=" flex items-center gap-3">
              <div className=" bg-[#2D2D2D] p-4 rounded-lg">
                <AIIcon />
              </div>

              <div>
                <h3 className=" text-lg text-[#C1C2C5] font-semibold">
                  AI Settings
                </h3>
                <p className=" text-sm text-[#909296] mt-1">
                  Configure auto-replies
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* requests and reviews */}

      <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="  p-4 border border-[#383A3F] rounded-[12px] bg-[#202020]">
          <Request />
        </div>
        <div className="   p-4 border border-[#383A3F] rounded-[12px] bg-[#202020]">
          <Reviews />
        </div>
      </div>
    </div>
  );
}
