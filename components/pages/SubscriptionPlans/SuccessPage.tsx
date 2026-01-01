import React from "react";
import { CheckCircle } from "lucide-react";
import CustomButton from "@/components/reusable/CustomButton";

export const Success: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center animate-fade-in py-12 h">
      <img src="/images/auth/success.png" alt="" />
      <h2 className="text-[32px] font-bold text-white mb-2 leading-[140%] tracking-[-0.24px]">
        Payment Successful!
      </h2>
      <p className="text-zinc-400 max-w-md mb-8">
        Your payment has been completed successfully. <br />
        Thank you for your purchase.
      </p>
      <CustomButton
        onClick={() => window.location.reload()}
        className="w-full"
      >
        Go to Dashboard
      </CustomButton>
    </div>
  );
};
