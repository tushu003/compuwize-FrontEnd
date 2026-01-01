import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import {
  EllipsisVertical,
  Download,
  CreditCard,
  XCircle,
  FileText,
} from "lucide-react";
import PenIcon from "@/components/Icons/AdminDashboardIcon/customer-management/PenIcon";
import CustomRange from "@/components/reusable/CustomRange";
import moneyImg from "@/public/images/admin-customers/Money.png";
import CustomModal from "@/components/reusable/CustomModal";
import CrossIcon from "@/components/Icons/ClientDashboardIcon/Home/CrossIcon";
import OrangeTik from "@/components/Icons/ClientDashboardIcon/Home/OrangeTik";
import OrangeCross from "@/components/Icons/AdminDashboardIcon/customer-management/OrangeCross";

const features = [
  "Send review requests via Google and Facebook.",
  "Full access to paid features after trial ends.",
  "Unlimited review requests per month",
  "AI-generated professional, multilingual replies.",
  "Create custom message templates with review links.",
  "Advanced analytics dashboard",
];

export default function SubscriptionTab() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showChangePlanModal, setShowChangePlanModal] = useState(false);
  const [showCancelSubscriptionModal, setShowCancelSubscriptionModal] =
    useState(false);
  const [showCancelTrialModal, setShowCancelTrialModal] = useState(false);
  const ellipsisRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleEllipsisClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleMenuItemClick = (action: string) => {
    setIsDropdownOpen(false);

    switch (action) {
      case "change-plan":
        setShowChangePlanModal(true);
        break;
      case "cancel-subscription":
        setShowCancelSubscriptionModal(true);
        break;
      case "cancel-trial":
        setShowCancelTrialModal(true);
        break;
      case "download-invoice":
        console.log("Download Invoice clicked");
        // Add download invoice logic here
        break;
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        ellipsisRef.current &&
        !ellipsisRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    {
      id: "change-plan",
      label: "Change Plan",
    },
    {
      id: "cancel-subscription",
      label: "Cancel Subscription",
    },
    {
      id: "download-invoice",
      label: "Download Invoice",
    },
    {
      id: "cancel-trial",
      label: "Cancel Trial",
    },
  ];

  // Change Plan Modal Handler
  const handleChangePlan = () => {
    console.log("Plan changed");
    setShowChangePlanModal(false);
    // Add your plan change logic here
  };

  // Cancel Subscription Modal Handler
  const handleCancelSubscription = () => {
    console.log("Subscription cancelled");
    setShowCancelSubscriptionModal(false);
    // Add your cancellation logic here
  };

  // Cancel Trial Modal Handler
  const handleCancelTrial = () => {
    console.log("Trial cancelled");
    setShowCancelTrialModal(false);
    // Add your trial cancellation logic here
  };

  return (
    <div className="relative">
      {/* Header with dropdown */}
      <div className="p-6 relative border border-[#272725] rounded-t-2xl flex justify-between items-center">
        <Image
          src={reviewbgImg}
          alt="review-image"
          className="absolute top-0 left-0"
        />
        <h2 className="text-[#C1C2C5] text-xl font-semibold relative z-10">
          Subscription
        </h2>
        <button
          ref={ellipsisRef}
          onClick={handleEllipsisClick}
          className="text-[#C1C2C5] hover:text-white cursor-pointer relative z-10 transition-colors p-1 hover:bg-[#383A3F] rounded-md"
        >
          <EllipsisVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute z-50 bg-[#2D2D2D] rounded-[4px] shadow-lg p-1 min-w-[180px] right-6 top-16"
          style={{
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.4)",
          }}
        >
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuItemClick(item.id)}
              className="w-full flex items-center gap-2 p-2 text-sm text-[#909296] hover:bg-[#1D1D1D] rounded-[4px] cursor-pointer"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Subscription Details */}
      <div className="py-4 px-5 border-x border-b border-[#272725] relative rounded-b-2xl">
        <Image
          src={reviewbgImg}
          alt="review-image"
          className="absolute top-0 left-0"
        />
        <div className="flex flex-col lg:flex-row items-stretch gap-4">
          <div className="p-6 border border-[#383A3F] rounded-[12px] w-full lg:w-3/4">
            <div>
              <h3 className="text-white text-base">Current Plan</h3>
              <div className="border-b border-[#272725] pb-6">
                <ul className="space-y-3 mt-4">
                  <li className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="text-base text-[#AAAAB0]">Plan</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 border rounded-full border-[#D39C3D] py-1 px-2">
                        <span className="w-1 h-1 bg-[#D39C3D] rounded-full"></span>
                        <p className="text-xs text-[#D39C3D]">Trial</p>
                      </div>
                      <p className="text-base text-[#FE5000]">Pro Plan</p>
                    </div>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="text-base text-[#AAAAB0]">Billing Cycle</p>
                    <p className="text-base text-[#AAAAB0]">Monthly</p>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="text-base text-[#AAAAB0]">Monthly Rate</p>
                    <p className="text-base text-[#AAAAB0]">$49/month</p>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="text-base text-[#AAAAB0]">Start date</p>
                    <p className="text-base text-[#AAAAB0]">12/03/2025 </p>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="text-base text-[#AAAAB0]">End date </p>
                    <p className="text-base text-[#AAAAB0]">12/04/2025</p>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between">
                    <p className="text-base text-[#AAAAB0]">Monthly Renewal</p>
                    <p className="text-base text-[#AAAAB0]">Yes</p>
                  </li>
                </ul>
              </div>
              <div className="flex justify-between items-center pt-6">
                <h4 className="text-lg text-white font-semibold">
                  Total Amount
                </h4>
                <h4 className="text-lg text-white font-semibold">$49</h4>
              </div>
            </div>
          </div>
          <div className="p-6 border border-[#383A3F] rounded-[12px] w-full lg:w-1/4">
            <div className="border-b border-[#383A3F] py-4 px-2">
              <p className="text-xs text-[#909296]">Start Date</p>
              <p className="text-base text-[#C1C2C5] font-semibold mt-2">
                13th Oct, 2025
              </p>
            </div>
            <div className="border-b border-[#383A3F] py-4 px-2">
              <p className="text-xs text-[#909296]">End Date</p>
              <p className="text-base text-[#C1C2C5] font-semibold mt-2">
                13th Nov, 2025
              </p>
            </div>
            <div className="border-b border-[#383A3F] py-4 px-2">
              <p className="text-xs text-[#909296]">Amount</p>
              <p className="text-base text-[#C1C2C5] font-semibold mt-2">
                $0.00
              </p>
            </div>
            <div className="border-b border-[#383A3F] py-4 px-2">
              <p className="text-xs text-[#909296]">Renew On</p>
              <p className="text-base text-[#C1C2C5] font-semibold mt-2">
                14th Nov, 2025
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage and Payment Info */}
      <div className="flex flex-col md:flex-row items-stretch gap-4 mt-4">
        <div className="p-4 flex-1 border border-[#272725] rounded-[12px] relative">
          <Image
            src={reviewbgImg}
            alt="review-image"
            className="absolute top-0 left-0"
          />
          <div className="flex justify-between">
            <h3 className="text-lg text-[#C1C2C5] font-semibold">
              Account Plan Usage
            </h3>
            <button className="cursor-pointer">
              <PenIcon />
            </button>
          </div>
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-8 md:mt-14">
              <p className="text-sm text-[#C1C2C5] font-semibold">
                Remaining Requests (3/5)
              </p>
              <p className="text-sm text-[#C1C2C5]">Total Requests: 5</p>
            </div>
            <div className="mt-6">
              <CustomRange showLabel={false} width="w-full" />
            </div>
          </div>
        </div>
        <div className="p-4 flex-1 border border-[#272725] rounded-[12px] relative">
          <Image
            src={reviewbgImg}
            alt="review-image"
            className="absolute top-0 left-0"
          />
          <div className="flex justify-between">
            <h3 className="text-lg text-[#C1C2C5] font-semibold">
              Payment Method
            </h3>
            <button className="cursor-pointer">
              <PenIcon />
            </button>
          </div>
          <div className="flex items-center gap-5 mt-2">
            <Image src={moneyImg} alt="money img" />
            <h3 className="text-lg text-[#C1C2C5] font-semibold">***6521</h3>
          </div>
          <div className="max-w-[220px] mt-4">
            <ul>
              <li className="flex items-center text-left justify-between">
                <p className="text-sm text-[#909296]">Name:</p>
                <p className="text-sm text-[#C1C2C5]">Jenny</p>
              </li>
              <li className="flex items-center text-left justify-between">
                <p className="text-sm text-[#909296] text-left">
                  Expiration date:
                </p>
                <p className="text-sm text-[#C1C2C5]">12/22/2026</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Change Plan Modal */}
      <CustomModal
        isOpen={showChangePlanModal}
        onClose={() => setShowChangePlanModal(false)}
        className="max-w-[480px] p-6 rounded-2xl mx-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-white text-lg font-semibold">
            Change Subscription Plan
          </h2>
          <button
            onClick={() => setShowChangePlanModal(false)}
            className="bg-[#232321] p-2 rounded-full cursor-pointer flex-shrink-0 ml-4 hover:bg-[#2D2D2D] transition-colors"
            type="button"
          >
            <CrossIcon />
          </button>
        </div>
        <div>
          <div className="px-[18px] py-6 border border-[#2B2D32] rounded-[8px] mt-4 relative">
            <Image
              src={reviewbgImg}
              alt="review-image"
              className="absolute top-0 left-0"
            />

            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base text-[#C1C2C5] font-semibold">
                Pro Plan
              </h3>
              <p className="text-xs text-[#36B22F] py-0.5 px-2 border border-[#36B22F] rounded-full">
                Pro
              </p>
            </div>
            {/* price/ month */}
            <div className="">
              <h3 className="text-3xl text-[#C1C2C5] font-semibold mb-2">
                49<span className="text-sm text-[#909296]">/month</span>
              </h3>
              <p className="text-sm text-[#909296]">
                Billed monthly after trial
              </p>
            </div>

            {/* free trial message */}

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

            {/* All features */}
            <div className="flex items-center">
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div className="flex items-center gap-4" key={index}>
                    <OrangeTik />
                    <p className="text-xs text-[#C1C2C5]">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* button */}
            <button
              onClick={handleChangePlan}
              className="text-base text-white font-semibold bg-[#FE5000] py-2.5 px-4 w-full hover:bg-[#FE5000]/80 rounded-[8px] cursor-pointer mt-8"
            >
              Start Subscription Now
            </button>
          </div>
        </div>
      </CustomModal>

      {/* Cancel Subscription Modal */}
      <CustomModal
        isOpen={showCancelSubscriptionModal}
        onClose={() => setShowCancelSubscriptionModal(false)}
        className="max-w-[500px] rounded-2xl mx-4"
      >
        <div className="p-8 flex flex-col justify-center items-center">
          <div className="bg-[#28211D] h-16 w-16 flex justify-center items-center rounded-full">
            <OrangeCross className="" />
          </div>
          <h2 className="text-white text-2xl font-semibold mt-4 text-center">
            Are you sure want to Cancel Subscription?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3.5 mt-6">
            <button
              onClick={() => setShowCancelSubscriptionModal(false)}
              className="text-white text-base font-semibold border border-[#383A3F] py-2 px-6 rounded-[8px] cursor-pointer hover:bg-[#2D2D2D] transition-colors"
            >
              Stay subscribed
            </button>
            <button
              onClick={handleCancelSubscription}
              className="text-white text-base font-semibold border border-[#FE5000] bg-[#FE5000] hover:bg-[#fe5000]/80 py-2 px-8 rounded-[8px] cursor-pointer transition-colors"
            >
              Cancel Subscription
            </button>
          </div>
        </div>
      </CustomModal>

      {/* Cancel Trial Modal */}
      <CustomModal
        isOpen={showCancelTrialModal}
        onClose={() => setShowCancelTrialModal(false)}
        closeButton={true}
        className="max-w-[500px] rounded-2xl mx-4"
        title="Cancel Trial"
        subTitle="End your trial period early"
      >
         hello
      </CustomModal>
    </div>
  );
}