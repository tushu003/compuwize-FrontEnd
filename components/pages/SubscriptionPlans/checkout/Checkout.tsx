import React, { useState } from "react";
import { CheckoutMode, PaymentMethod } from "../type";
import { PaymentForm } from "./PaymentForm";
import { OrderSummary } from "./OrderSummary";

interface CheckoutProps {
  onBack: () => void;
  onConfirm: () => void;
  mode: CheckoutMode;
}

export const Checkout: React.FC<CheckoutProps> = ({
  onBack,
  onConfirm,
  mode,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      onConfirm();
      setIsProcessing(false);
    }, 2000);
  };

  const isTrial = mode === "trial";

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <p className=" text-sm font-semibold leading-[140%] tracking-[0.07px]">
          Get the <span className="font-medium text-white">Pro Plan</span> to
          explore all premium features,{" "}
          {isTrial ? "free for the first 30 days!" : "instantly!"}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start gap-[26px]">
        <PaymentForm
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
        />
        <OrderSummary
          mode={mode}
          onSubscribe={handleSubscribe}
          isProcessing={isProcessing}
        />
      </div>
    </div>
  );
};

<style>
  {`
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`}
</style>;
