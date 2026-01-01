import CheckCircle from "@/components/Icons/ClientDashboardIcon/CheckCircle";
import CustomButton from "@/components/reusable/CustomButton";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import React from "react";
import ActivePlanModal from "./ActivePlanModal";

export default function MyPlan() {
  const currentRequests = 5; // change this value or make dynamic from props/API
  const totalRequests = 5; // total allowed requests
  const percentage = Math.round((currentRequests / totalRequests) * 100);
  return (
   <>
    <section className="border border-[color:var(--Stroke,#272725)] [background:var(--color-grey-main-page-bg,#1D1D1D)] rounded-2xl border-solid mt-2 relative overflow-hidden">
      {/* bg img */}
      <Image
        src="/images/client-home/card-bg-1.png"
        alt="get started bg"
        className="absolute top-0 left-0 z-0 h-25"
        width={1000}
        height={1000}
      />
      {/* header */}
      <div className="p-6 border-b border-[color:var(--Stroke,#272725)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          {/* Label */}
          <p className="text-[#FFF] text-sm font-normal leading-[140%] tracking-[0.07px] mb-2 font-[Manrope]">
            Current Plan
          </p>

          {/* Plan name + status badge */}
          <div className="flex items-end gap-1">
            <h4 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] font-[Manrope]">
              Free Trial
            </h4>

            <span className="flex h-5 items-center gap-1 border border-[#2ABA3B] pl-1.5 pr-2 py-0.5 rounded-2xl">
              <span className="w-1 h-1 bg-green-500 [#2ABA3B] rounded-full"></span>
              <span className="text-[#2ABA3B] text-center text-xs font-medium leading-[130%] tracking-[-0.12px] ">
                Active
              </span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <CustomButton variant="outline">Cancel Plan</CustomButton>
          <CustomButton variant="primary">Change Plan</CustomButton>
        </div>
      </div>

      {/* content */}
      <div className="p-6">
        {/* first  */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:divide-x divide-[color:var(--Stroke,#272725)] gap-6 md:gap-0">
          {[
            { label: "Start Date", value: "13th Oct, 2025" },
            { label: "End Date", value: "17th Oct, 2025" },
            { label: "Amount", value: "$0.00" },
            { label: "Renew On", value: "15th Oct, 2025" },
          ].map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:last:ml-auto py-6 ${
                index !== 0 ? "md:pl-10" : ""
              }`}
            >
              <p className="mb-2 text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                {item.label}
              </p>

              <h4 className="text-[#C1C2C5] [font-family:Manrope] text-lg font-semibold leading-[160%]">
                {item.value}
              </h4>
            </div>
          ))}
        </div>

        {/* second cards section */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-4">
          <div className="min-h-[180px] flex flex-col gap-[58px] border border-[#383A3F] bg-[#202020] p-4 rounded-xl ">
            <div className="flex justify-between md:flex-row flex-col md:gap-0 gap-4">
              <div>
                <h3 className="text-[#C1C2C5] font-[Manrope] text-lg font-semibold leading-[160%] mb-2">
                  Account Plan Usage
                </h3>
                {percentage === 100 && (
                  <p className="max-w-[251px] text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-xs font-semibold leading-[132%] tracking-[0.06px]">
                    All your credits are used. Upgrade your plan to get more
                    credits and keep going.
                  </p>
                )}
              </div>

              {/* active button */}
              {percentage === 100 && (
                // <CustomButton variant="primary">Active Paid Plan</CustomButton>
                <ActivePlanModal/>
              )}
            </div>
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-[#C1C2C5] font-[Manrope] text-sm font-semibold leading-[140%] tracking-[0.07px]">
                  {`Remaining Requests (${currentRequests}/${totalRequests})`}
                </p>
                <p className="text-[#C1C2C5] font-[Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                  {`Total Requests: ${totalRequests}`}
                </p>
              </div>

              {/* Progress bar */}
              <div className="flex items-center bg-[#262626] rounded-[10px] h-[13px]">
                <div
                  className={`${
                    percentage === 100 ? "bg-[#f00]" : "bg-[#FE5000]"
                  } h-2.5  rounded-[20px] transition-all duration-200`}
                  style={{ width: `${percentage}%` }}
                  role="progressbar"
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            </div>
          </div>

          <div className="border border-[#383A3F] bg-[#202020] p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[#C1C2C5] [font-family:Manrope] text-lg font-semibold leading-[160%]">
                Payment Method
              </h3>
              <div className="flex items-center justify-center gap-4">
                <Pencil className="w-4 h-4 text-[#909296]" />
                <Trash2 className="w-4 h-4 text-[#909296]" />
              </div>
            </div>

            <div className="flex items-center  gap-5 mb-4">
              <img src="/card-money.svg" alt="" />
              <p className=" text-[#C1C2C5] [font-family:Manrope] text-lg font-semibold leading-[160%]">
                ***6521
              </p>
            </div>

            <div className=" w-48">
              <div className="flex justify-between mb-4">
                <span className="text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                  Name:
                </span>
                <span className=" text-[#C1C2C5] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                  Jenny
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                  Expiration date:
                </span>
                <span className=" text-[#C1C2C5] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                  12/22/2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* third benifits s */}
        <div>
          <h3 className="text-[#C1C2C5] font-[Manrope] text-lg font-semibold leading-[160%] my-4">
            Current plans benefits
          </h3>

          <div className="space-y-4">
            {[
              "Send review requests via Google.",
              "AI-generated professional, multilingual replies.",
              "Create custom message templates with review links.",
              "30 days Free trial with 5 review requests per month; upgrade for more.",
            ].map((benefit, index) => (
              <div className="flex items-center gap-4">
                <span>
                  <CheckCircle className="w-5 h5" />
                </span>
                <span className=" text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                  {" "}
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
