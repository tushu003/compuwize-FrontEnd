import React from "react";
import {  ShieldCheck } from "lucide-react";
import { PaymentMethod } from "../type";
import AppleLikeIcon from "@/components/Icons/AdminDashboardIcon/AppleIcon";
import CardIcon from "@/components/Icons/AdminDashboardIcon/PayCardIcon";
import LockIcon from "@/components/Icons/AdminDashboardIcon/LockIcon";

interface PaymentFormProps {
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
}

const baseOptionClasses =
  "min-w-[114px] flex flex-col items-center gap-1 px-4 py-3 rounded-lg border transition";
const activeOptionClasses =
  "text-[#FE5000] border-[#FE5000] [background:rgba(242,104,12,0.05)]";
const inactiveOptionClasses =
  "border-transparent [background:rgba(242,104,12,0.05)]";

const PaymentOption = ({
  isActive,
  onClick,
  icon,
  label,
}: {
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) => (
  <button
    className={`${baseOptionClasses} ${
      isActive ? activeOptionClasses : inactiveOptionClasses
    }`}
    onClick={onClick}
  >
    {icon}
    <p className="text-center text-xs font-normal leading-[132%] tracking-[0.06px]">
      {label}
    </p>
  </button>
);

export const PaymentForm: React.FC<PaymentFormProps> = ({
  paymentMethod,
  setPaymentMethod,
}) => {
  return (
    <div className="max-w-[416px] flex flex-col gap-8 border border-[#2B2D32] bg-[#1D1D1D] p-6 rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-2 pb-5 border-b border-zinc-800">
        <LockIcon size={24} className="text-zinc-400" />
        <h2 className="text-lg font-semibold leading-[160%] text-white">
          Secure Payment Information
        </h2>
      </div>

      {/* Payment brand */}
      <div className="flex items-center justify-between border border-[#272725] bg-[#232323] px-4 py-3 rounded-lg text-[color:var(--color-grey-Font,#909296)] text-xs">
        Payment Method
        <div className="ml-2 flex items-center gap-1">
          <span className="text-zinc-600">only</span>
          <img src="/stripe.svg" alt="Stripe" />
        </div>
      </div>

      {/* Payment selector */}
      <div className="flex gap-2">
        <PaymentOption
          label="Card"
          icon={<CardIcon size={24} />}
          isActive={paymentMethod === "card"}
          onClick={() => setPaymentMethod("card")}
        />
        <PaymentOption
          label="Google Pay"
          icon={<img src="/google.svg" alt="Google" />}
          isActive={paymentMethod === "google"}
          onClick={() => setPaymentMethod("google")}
        />
        <PaymentOption
          label="Apple Pay"
          icon={<AppleLikeIcon />}
          isActive={paymentMethod === "apple"}
          onClick={() => setPaymentMethod("apple")}
        />
      </div>

      {/* Card Fields */}
      {paymentMethod === "card" && (
        <div className="space-y-5">
          <div>
            <label className="block text-[#E9E9EA] text-sm font-medium leading-[140%] tracking-[0.07px] mb-2">
              Card holder Name
            </label>
            <input
              type="text"
              defaultValue="Edwin T."
              className="w-full  border border-[color:var(--Stroke,#272725)] [background:var(--Button-fill,#181816)] p-3.5 rounded-lg border-solid"
            />
          </div>

          <div>
            <label className="block text-[#E9E9EA] text-sm font-medium leading-[140%] tracking-[0.07px] mb-2">
              Card Number
            </label>

            <input
              type="text"
              defaultValue="2435465667"
              className="w-full  border border-[color:var(--Stroke,#272725)] [background:var(--Button-fill,#181816)] p-3.5 rounded-lg border-solid"
            />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-[#E9E9EA] text-sm font-medium leading-[140%] tracking-[0.07px] mb-2">
                Expiration Date
              </label>
              <input
                placeholder="MM/YY"
                className="w-full  border border-[color:var(--Stroke,#272725)] [background:var(--Button-fill,#181816)] p-3.5 rounded-lg border-solid"
              />
            </div>
            <div>
              <label className="block text-zinc-400 text-sm mb-2">CVV</label>
              <input
                placeholder="CVV"
                className="w-full  border border-[color:var(--Stroke,#272725)] [background:var(--Button-fill,#181816)] p-3.5 rounded-lg border-solid "
              />
            </div>
          </div>
        </div>
      )}

      {
        // Google
        paymentMethod === "google" && (
          <div className="py-12 flex flex-col items-center justify-center">
            <img className="w-9 h-9 mb-5" src="/google.svg" alt="Google Pay" />
            <p className="text-white text-center text-sm font-semibold leading-[140%] tracking-[0.07px] mb-3.5">
              Continue with Google Pay
            </p>
            <p className="text-[#909296] text-center text-xs font-normal leading-[132%] tracking-[0.06px]">
              You'll be redirected to complete the payment securely{" "}
            </p>
          </div>
        )
      }

      {/*  Apple info */}
      {paymentMethod === "apple" && (
        <div className="py-12 flex flex-col items-center justify-center">
          <AppleLikeIcon size={36} className="mb-5 text-[#C1C2C5]" />
          <p className="text-white text-center text-sm font-semibold leading-[140%] tracking-[0.07px] mb-3.5">
            Continue with Google Pay
          </p>
          <p className="text-[#909296] text-center text-xs font-normal leading-[132%] tracking-[0.06px]">
            You'll be redirected to complete the payment securely{" "}
          </p>
        </div>
      )}

      {/* Security notice */}
      <div
        className="min-w-[366px] flex justify-center items-center gap-2  rounded
    shadow-[inset_0_0_0_0.5px_var(--Success-500,#2ABA3B)]
    [background:rgba(42,186,59,0.07)] px-2 py-3
    text-[#59D55C] text-center 
    text-xs font-normal leading-[132%] tracking-[0.06px]"
      >
        <ShieldCheck size={14} />
        <span>Your payment information is encrypted and secure.</span>
      </div>
    </div>
  );
};
