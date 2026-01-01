"use client";

import { useEffect, useState, useRef } from "react";
import CustomButton from "@/components/reusable/CustomButton";
import { X } from "lucide-react";

type OTPVerificationProps = {
  method: "email" | "phone";
  contact: string;
  onVerify: (otp: string) => void;
  onClose: () => void;
  onBack: () => void;
  onResend?: () => Promise<void> | void;
  isSubmitting?: boolean;
};

export const OTPVerification: React.FC<OTPVerificationProps> = ({
  method,
  contact,
  onVerify,
  onClose,
  onBack,
  onResend,
  isSubmitting = false,
}) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleInputChange = (value: string, index: number) => {
    const cleanValue = value.replace(/\D/g, "");
    if (!cleanValue && value !== "") return;

    const newOtp = [...otp];
    newOtp[index] = cleanValue.substring(cleanValue.length - 1);
    setOtp(newOtp);

    if (cleanValue && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (!onResend || timer > 0) return;
    setTimer(60);
    await onResend();
  };

  const handleSubmit = () => {
    const otpString = otp.join("");
    if (otpString.length === 4) {
      onVerify(otpString);
    }
  };

  return (
    <div className="relative w-full max-w-[480px] p-6">
   
 <button
        onClick={onClose}
        className="bg-[#232321] p-2 rounded-full cursor-pointer flex-shrink-0 ml-4 hover:bg-[#2D2D2D] transition-colors absolute
         top-2 right-4 z-10"
        type="button"
      >
        <X />
      </button>
      <div className="text-center mb-8 w-full">
        <h3 className="text-[#C1C2C5] text-lg font-medium mb-6">
          Enter verification code
        </h3>
        
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="h-14 w-14 rounded-xl border border-[#373A40] bg-[#25262B] text-center text-xl text-white transition-colors focus:border-[#FE5000] focus:outline-none sm:h-16 sm:w-16 sm:text-2xl"
            />
          ))}
        </div>

        <p className="text-[#909296] text-sm">
          A 4-digit code was sent to your {method === "email" ? "Email" : "Phone Number"}{" "}
          {timer > 0 ? (
            <span className="text-[#6F7075] ml-1">({timer}s)</span>
          ) : (
            <button
              onClick={handleResend}
              className="text-[#FE5000] hover:underline ml-1"
            >
              Resend Code
            </button>
          )}
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 pt-4 sm:flex-row sm:justify-center">
        <CustomButton
          variant="outline"
          onClick={onClose}
          className="h-11 w-full border-[#383A3F] text-[#C1C2C5] sm:w-auto sm:px-10"
        >
          Cancel
        </CustomButton>
        <CustomButton
          onClick={handleSubmit}
          disabled={otp.some(d => d === "") || isSubmitting}
          className="h-11 w-full bg-[#FE5000] sm:w-auto sm:px-10"
        >
          {isSubmitting ? "Verifying..." : "Verify"}
        </CustomButton>
      </div>
    </div>
  );
};
