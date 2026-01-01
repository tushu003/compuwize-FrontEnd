import React, { useState, useEffect } from "react";
import hilightedImgbg from "@/public/images/client-home/pricing-bg.png";
import Image from "next/image";
import CustomModal from "@/components/reusable/CustomModal";
import CrossIcon from "@/components/Icons/ClientDashboardIcon/Home/CrossIcon";
import OrangeTik from "@/components/Icons/ClientDashboardIcon/Home/OrangeTik";
 

const features = [
  "Send review requests via Google and Facebook.",
  "Full access to paid features after trial ends.",
  "Unlimited review requests per month",
  "AI-generated professional, multilingual replies.",
  "Create custom message templates with review links.",
  "Advanced analytics dashboard",
];

export default function PricingModal() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={handleClose}
      className=" max-w-[615px] rounded-[8px]   px-8 py-6"
    >
      <div className="flex justify-end">
        <button
          onClick={handleClose}
          className="  bg-[#232321] p-2 rounded-full hover:bg-[#2D2D2D] transition-colors cursor-pointer"
        >
          <CrossIcon />
        </button>
      </div>
      <div className=" space-y-8">
        {/* header */}
        <div className=" text-center">
          <h2 className=" text-[32px] text-[#C1C2C5] font-semibold">
            Start Your 30-Day Free Trial
          </h2>
          <p className=" text-xs text-[#909296] mt-2">
            Experience the full power of our review management platform,
            risk-free.
          </p>
        </div>

        {/* price/month  */}

        <div className=" text-center">
          <h2 className="  text-[32px] text-[#C1C2C5] font-semibold">
            $49<span className=" text-[#909296] text-sm">/month</span>
          </h2>
          <p className="  text-xs text-[#909296] mt-2">
            Billed monthly after trial
          </p>
        </div>

        {/* hilighted features */}

        <div className=" relative py-3 px-6 max-w-[414px] mx-auto w-full border border-[#383A3F] rounded-[8px] ">
          <Image
            src={hilightedImgbg}
            alt="hilighted bg"
            className=" absolute top-0 left-3"
          />
          <h2 className=" text-base text-[#fff] font-medium text-center">
            Start With 30-Day Free Trial
          </h2>
          <div className=" flex items-center justify-center gap-1 mt-2">
            <p className=" text-xs text-[#fff]">5 review request included</p>
            <div className=" w-1 h-1 bg-white rounded-full"></div>
            <p className=" text-xs text-[#fff]">
              No credit card charges until trial ends
            </p>
          </div>
        </div>

        {/* All features */}
        <div className=" flex items-center justify-center">
          <div className="  space-y-4">
            {features.map((feature, index) => (
              <div className=" flex items-center  gap-4">
                <OrangeTik />
                <p className=" text-xs text-[#C1C2C5]">{feature}</p>
              </div>
            ))}
          </div>
        </div>
        {/* action buttons */}
        <div className="flex items-center justify-center gap-3 max-w-[414px] mx-auto">
          <button className="text-base text-white font-semibold py-2.5 px-4 border border-[#FE5000] flex-1 rounded-[8px] cursor-pointer hover:bg-[#FE5000] hover:bg-opacity-10 transition-colors">
            Buy Now
          </button>
          <button className="text-base text-white font-semibold py-2.5 px-4 bg-[#FE5000] flex-1 rounded-[8px] cursor-pointer hover:bg-[#d64807] transition-colors">
            Start Free Trial
          </button>
        </div>
      </div>
       <div className=" flex items-center justify-center gap-1.5 mt-3">
            <p className=" text-xs text-[#909296]">Credit card required</p>
            <div className=" w-1 h-1 bg-[#909296] rounded-full"></div>
            <p className=" text-xs text-[#909296]">
              Cancel anytime during trial
            </p>
          </div>
    </CustomModal>
  );
}
