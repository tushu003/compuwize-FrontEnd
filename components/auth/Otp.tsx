'use client'
import Link from "next/link";
import { useRef, useState, ChangeEvent, KeyboardEvent, FormEvent } from "react";

interface OTPInputProps {
    onCancel?: () => void;
  onOTPSubmit: (otp: string) => void;
  length?: number;
  loading?: boolean;
  showCancelButton?: boolean;
  cancelButtonText?: string;
}

export function Otp({
  onOTPSubmit,
  length = 4,
   onCancel,
  loading = false,
  showCancelButton = false,
  cancelButtonText = "Cancel"
}: OTPInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string): void => {
    if (!/^\d?$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus to next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      // Move to previous input on backspace
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').slice(0, length);
    const pasteArray = pasteData.split('');
    
    const newOtp = [...otp];
    pasteArray.forEach((char, index) => {
      if (index < length && /^\d$/.test(char)) {
        newOtp[index] = char;
      }
    });
    
    setOtp(newOtp);
    
    // Focus on the last filled input or first empty one
    const focusIndex = Math.min(pasteArray.length, length - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const otpCode = otp.join('');
    
    if (otpCode.length !== length) {
      alert(`Please enter a ${length}-digit OTP code`);
      return;
    }

    onOTPSubmit(otpCode);
  };


  const handleCancel = (): void => {
    if (onCancel) {
      onCancel();
    }
  };

  const isOTPComplete = otp.every(digit => digit !== '');

  return (
    <div className="w-full max-w-md mx-auto px-4 sm:px-6 lg:px-0   z-40">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        {/* OTP Inputs */}
        <div className="flex flex-col">
          <div className="py-4 sm:py-6 lg:py-8">
            <div className="flex justify-center gap-2 sm:gap-3 lg:gap-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    if (el) inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="\d*"
                  maxLength={1}
                  value={digit}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => 
                    handleChange(index, e.target.value)
                  }
                  onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => 
                    handleKeyDown(index, e)
                  }
                  onPaste={handlePaste}
                  className="
                    w-12 h-14 
                    sm:w-14 sm:h-16 
                    lg:w-16 lg:h-[71px] 
                    border border-[#383A3F] 
                    rounded-lg 
                    text-white 
                    text-center 
                    text-lg sm:text-xl lg:text-2xl
                    font-semibold 
                    focus:border-[#FE5000] 
                    focus:  focus:ring-[#FE5000] 
                    focus:outline-none 
                    transition-colors 
                    disabled:opacity-50
                    bg-[#2D2D2D]
                  "
                  disabled={loading}
                  aria-label={`OTP digit ${index + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 mt-3 sm:mt-4">
              <p className="text-xs sm:text-sm text-[#AAAAB0] text-center">
                A 4-digit code was sent to your email
              </p>  
              <Link 
                href='#' 
                className="underline text-[#FE5000] cursor-pointer text-xs sm:text-sm hover:text-[#e54800] transition-colors"
              >
                Resend Code
              </Link> 
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isOTPComplete || loading}
          className="
            bg-[#FE5000] 
            text-white 
            w-full 
            text-sm sm:text-base lg:text-lg
            font-bold 
            py-3 sm:py-4 lg:py-4
            rounded-xl 
            cursor-pointer 
            hover:bg-[#e54800] 
            disabled:bg-[#909296] 
            disabled:cursor-not-allowed 
            transition-all 
            ease-in 
            duration-200 
            flex 
            items-center 
            justify-center
            min-h-[52px] sm:min-h-[60px] lg:min-h-[64px]
          "
        >
          {loading ? (
            <>
              <svg 
                className="animate-spin -ml-1 mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 text-white" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-sm sm:text-base">Verifying...</span>
            </>
          ) : (
            <span className="text-sm sm:text-base">Verify</span>
          )}
        </button>
        {/* Cancel Button  */}



           {/* Cancel Button - Conditionally Rendered */}
          {showCancelButton && (
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="
                border border-[#383A3F]
                text-white 
                w-full 
                text-sm sm:text-base lg:text-lg
                font-bold 
                py-3 sm:py-4 lg:py-4
                rounded-xl 
                cursor-pointer 
                 
                disabled:bg-[#909296] 
                disabled:cursor-not-allowed 
                disabled:border-[#909296]
                transition-all 
                ease-in 
                duration-200 
                flex 
                items-center 
                justify-center
                min-h-[52px] sm:min-h-[60px] lg:min-h-[64px]
              "
            >
              {cancelButtonText}
            </button>
          )}
      </form>
    </div>
  );
}

// Export default for easier imports
export default Otp;