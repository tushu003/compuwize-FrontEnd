import React, { useState } from "react";
import { CheckoutMode } from "../type";
import { PRO_PLAN } from "./PaymentSelector";
import { Switch } from "@/components/ui/switch";
import CustomButton from "@/components/reusable/CustomButton";

interface OrderSummaryProps {
  mode: CheckoutMode;
  onSubscribe: () => void;
  isProcessing: boolean;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  mode,
  onSubscribe,
  isProcessing,
}) => {
  const [autoRenewal, setAutoRenewal] = useState(true);
  console.log(`this autorene`, autoRenewal);

  // Calculate dates
  const today = new Date();
  const nextMonth = new Date(new Date().setDate(today.getDate() + 30));
  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });

  const isTrial = mode === "trial";
  const totalAmount = isTrial ? "Free Plan" : `$${PRO_PLAN.price}`;
  const buttonText = isTrial ? "Start Free Trial" : "Confirm & Subscribe";

  return (
    <section className="min-w-[416px] space-y-6 border border-[#272725] bg-[#1D1D1D] p-6 rounded-xl border-solid">
      {/* Header */}
      <div className="w-full flex justify-between items-center  text-white text-lg font-semibold leading-[150%] tracking-[-0.18px] pb-5 border-b border-zinc-800">
        <h2 className="">Order Summary</h2>
        <span className="">${PRO_PLAN.price}</span>
      </div>

      {/* info */}
      <div className="space-y-3 border-b border-zinc-800 pb-6">
        <LabelValueRow label="Plan" value={PRO_PLAN.name} />
        <LabelValueRow label="Billing Cycle" value={PRO_PLAN.period} />
        <LabelValueRow label="Monthly Rate" value={PRO_PLAN.price} />
        <LabelValueRow label="Start Date" value={formatDate(today)} />
        <LabelValueRow label="End Date" value={formatDate(nextMonth)} />
        <div className="flex items-center justify-between">
          <label className="text-[#AAAAB0] text-base font-normal leading-[160%] tracking-[0.08px]">
            Monthly Renewal
          </label>
          <Switch checked={autoRenewal} onCheckedChange={setAutoRenewal} />
        </div>
      </div>

      {/* total */}

      <div>
        <div className="w-full flex justify-between items-center  text-white text-lg font-semibold leading-[150%] tracking-[-0.18px] ">
          <h2 className="">Total Amount:</h2>
          <span className="">{totalAmount}</span>
        </div>

        {/* if auto renewal is on and off */}
        {autoRenewal && (
          <div
            className="px-4 py-3 border border-[#4C4C4C] rounded-lg space-y-4 
      text-[#AAAAB0] leading-[160%] tracking-[0.08px] mt-8
      opacity-0 scale-95 animate-[fadeIn_0.3s_ease-out_forwards]"
          >
            <p>Next Renewal:</p>
            <p>September 2026</p>
          </div>
        )}
      </div>

      {/* button */}
      <div>
        <CustomButton
          onClick={onSubscribe}
          disabled={isProcessing}
          className="w-full mt-8 mb-3"
        >
          {isProcessing ? "Processing..." : buttonText}
        </CustomButton>
        <p className="self-stretch text-[#AAAAB0] text-center  text-[10px] font-normal leading-[150%] tracking-[-0.1px]">
          By confirming, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </section>
  );
};

interface LabelValueRowProps {
  label: string;
  value: string | number;
  className?: string;
}

const LabelValueRow: React.FC<LabelValueRowProps> = ({
  label,
  value,
  className,
}) => {
  return (
    <div
      className={`flex justify-between text-[#AAAAB0] text-base font-normal leading-[160%] tracking-[0.08px] ${className}`}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
};

export default LabelValueRow;
