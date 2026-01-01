import CustomButton from "@/components/reusable/CustomButton";
import { X } from "lucide-react";

type SuccessMessageProps = {
  onClose: () => void;
};

export const SuccessMessage: React.FC<SuccessMessageProps> = ({ onClose }) => {
  return (
    <div className="relative w-full max-w-[520px] space-y-8 px-6 py-9 text-center">
      <button
        onClick={onClose}
        className="bg-[#232321] p-2 rounded-full cursor-pointer flex-shrink-0 ml-4 hover:bg-[#2D2D2D] transition-colors absolute
         top-2 right-4 z-10"
        type="button"
      >
        <X />
      </button>
      <div className="flex justify-center">
        <img src="\images\auth\success.png" alt="" />
      </div>

      <div>
        <h3 className="mb-2 text-center text-2xl font-bold leading-[130%] text-white sm:text-[32px] [font-family:Manrope]">
          Verification Successful!
        </h3>
        <p className="text-[#909296] text-sm">
          Your identity has been verified. You can now change your password.
        </p>
      </div>

      <div className="w-full justify-center ">
        <CustomButton className="w-full" onClick={onClose}>
          Go Back
        </CustomButton>
      </div>
    </div>
  );
};
