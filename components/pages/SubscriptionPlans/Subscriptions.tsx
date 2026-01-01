"use client";

import CheckCircle from "@/components/Icons/ClientDashboardIcon/CheckCircle";
import CustomButton from "@/components/reusable/CustomButton";
import { useState } from "react";
import { CheckoutMode, Step } from "./type";
import { Checkout } from "./checkout/Checkout";
import { Success } from "./SuccessPage";


export default function Subscriptions() {
  const [step, setStep] = useState<Step>("plan");
  const [checkoutMode, setCheckoutMode] = useState<CheckoutMode>("trial");

  const goToCheckout = (mode: CheckoutMode) => {
    setCheckoutMode(mode);
    setStep("checkout");
  };

  const goBackToPlan = () => {
    setStep("plan");
  };

  const handleSuccess = () => setStep("success");
  return (
    <section className="flex flex-col gap-[26px] items-center justify-center px-4 py-[26px] border border-[color:var(--Stroke,#272725)] [background:var(--color-grey-main-page-bg,#1D1D1D)] rounded-2xl ">
      <div>
        {/* <h5 className=" text-[color:var(--color-white-solid,#FFF)] text- center [font-family:Manrope] text-sm font-semibold leading-[140%] tracking-[0.07px]">
          Get the Pro Plan to explore all premium features, free for the first
          30 days!!
        </h5> */}
        {step === "plan" && <PriceCard onContinue={goToCheckout} />}
        {step === "checkout" && (
          <>
            <Checkout
              onBack={goBackToPlan}
              onConfirm={handleSuccess}
              mode={checkoutMode}
            />
          </>
        )}
      </div>

      <div>{step === "success" && <Success />}</div>
    </section>
  );
}

const PriceCard = ({ onContinue }) => {
  return (
    <div className="flex flex-col justify-center items-center gap-6 border border-[color:var(--color-grey-Stroke01,#2B2D32)] [background:var(--color-grey-main-page-bg,#1D1D1D)] px-[18px] py-6 rounded-lg border-solid min-w-[417px]">
      {/* 1st div */}
      <div className="w-full">
        <div className="mb-3 flex items-center justify-between  ">
          <p className=" text-[#C1C2C5] [font-family:Manrope] text-base font-semibold leading-[160%] tracking-[0.08px] ">
            Pro Plan
          </p>

          <div className="flex items-center justify-center border border-[color:var(--color-cyan-green,#36B22F)] px-2 py-0.5 rounded-2xl">
            <p className="text-[color:var(--color-cyan-green,#36B22F)] text-center  text-xs font-medium  tracking-[-0.12px]">
              Pro
            </p>
          </div>
        </div>
        <div>
          <p className="self-stretch text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px ]">
            <span className="text-[32px] font-semibold text-[#C1C2C5] ">
              $42
            </span>{" "}
            <span>/month</span>
          </p>
          <p className="self-stretch text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-xs font-normal leading-[132%] tracking-[0.06px] mt-2">
            Billed monthly after trial
          </p>
        </div>
      </div>

      {/* 2nd */}
      <div className="flex flex-col justify-center items-center gap-2 shadow-[inset_0_0_0_0.5px_#2ABA3B] [background:rgba(42,186,59,0.07)] px-2 py-3 rounded-lg">
        <p className="text-[#59D55C] text-center [font-family:Manrope] text-base font-medium leading-[160%] tracking-[0.08px]">
          Start With 30-Day Free Trial
        </p>
        <p className="flex items-center gap-[5px] text-[#59D55C] font-normal">
          5 review request included{" "}
          <span className="w-1 h-1 bg-[#59D55C] block rounded-full"></span> No
          credit card charges until trial ends
        </p>
      </div>

      {/* 3rd */}
      <div className="w-full">
        <div className="space-y-4">
          {[
            "Send review requests via Google.",
            "Full access to paid features after trial ends.",
            "Unlimited review requests per month",
            "AI-generated professional, multilingual replies.",
            "Create custom message templates with review links.",
            "Advanced analytics dashboard",
          ].map((benefit, index) => (
            <div className="flex items-center gap-4">
              <span>
                <CheckCircle className="w-5 h-5" />
              </span>
              <span className=" text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                {benefit}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4th */}
      <div className="flex flex-col gap-3 w-full items-center">
        <div className="flex  gap-3 w-full">
          <CustomButton
            onClick={() => onContinue("trial")}
            variant="outline"
            className="w-full "
          >
            Start Free Trial
          </CustomButton>
          <CustomButton
            onClick={() => onContinue("bye_now")}
            className="w-full "
          >
            Bye Now
          </CustomButton>
        </div>
        <div className="text-[color:var(--color-grey-Font,#909296)] text-center [font-family:Manrope] text-xs font-normal tracking-[0.06px] gap-[5px]   flex items-center ">
          <p className="block">Credit card required</p>
          <p className="w-1 h-1 rounded-full bg-[#909296] " />
          <p className="block">Cancel anytime during trial</p>
        </div>
      </div>
    </div>
  );
};
