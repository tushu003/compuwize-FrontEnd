"use client";

import { useState } from "react";
import CustomButton from "@/components/reusable/CustomButton";
import { X } from "lucide-react";

const labelCls =
  "block mb-2 text-sm font-normal leading-[140%] tracking-[0.07px] text-[#C1C2C5]";

const inputCls = (disabled: boolean) =>
  `w-full rounded-lg px-3 py-2 h-12 text-white outline-none border transition-colors ${
    disabled
      ? "bg-[#25262B] border-[#373A40] cursor-not-allowed opacity-70"
      : "bg-[#25262B] border-[#373A40] focus:border-[#FE5000]"
  } placeholder:text-[#5C5F66]`;

type ContactInputProps = {
  method: "email" | "phone";
  onContinue: (contact: string) => void;
  onBack: () => void;
  onClose: () => void;
  isSubmitting?: boolean;
};

export const ContactInput: React.FC<ContactInputProps> = ({
  method,
  onContinue,
  onBack,
  onClose,
  isSubmitting = false,
}) => {
  const [contact, setContact] = useState("");

  const handleSubmit = () => {
    if (contact.trim()) {
      onContinue(contact);
    }
  };

  const isEmail = method === "email";

  return (
    <div className="relative w-full max-w-[726px]">
      <button
        onClick={onClose}
        className="bg-[#232321] p-2 rounded-full cursor-pointer flex-shrink-0 ml-4 hover:bg-[#2D2D2D] transition-colors absolute
         top-2 right-4 z-10"
        type="button"
      >
        <X />
      </button>
      {/* Header Section */}
      <div className="w-full p-6 pb-4">
        <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] mb-1">
          Secure Your Account with Two-Factor Authentication
        </h3>
        <p className="text-[#909296] text-sm font-normal leading-[140%]">
          Adding an extra layer of security to your account helps protect your
          personal information.
        </p>
      </div>

      {/* Input Section */}
      <div className="w-full px-6 py-4 space-y-2">
        <label className={labelCls}>
          {isEmail ? "Email Address" : "Contact Phone"}
        </label>
        <input
          type={isEmail ? "email" : "tel"}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={isEmail ? "Enter email address" : "+1 000-000-0000"}
          className={inputCls(isSubmitting)}
          disabled={isSubmitting}
        />
        <p className="text-[#909296] text-xs font-normal">
          A 4-digit code will be sent to your{" "}
          {isEmail ? "mail" : "Phone Number"}
        </p>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col gap-3 px-6 py-6 w-full border-t border-[#2C2E33] mt-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {/* <CustomButton
          onClick={onBack}
          className=" text-sm hover:text-white transition-colors"
        >
         
          Back
        </CustomButton> */}
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CustomButton
            variant="outline"
            onClick={onClose}
            className="w-full border-[#383A3F] text-[#C1C2C5] sm:w-auto"
          >
            Cancel
          </CustomButton>
          <CustomButton
            onClick={handleSubmit}
            disabled={!contact.trim() || isSubmitting}
            className="w-full bg-[#FE5000] hover:bg-[#E64900] sm:w-auto"
          >
            {isSubmitting ? "Sending..." : "Send Code"}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
