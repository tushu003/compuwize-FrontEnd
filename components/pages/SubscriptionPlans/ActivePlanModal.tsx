"use client";
import CustomButton from "@/components/reusable/CustomButton";
import CustomModal from "@/components/reusable/CustomModal";
import { useRouter } from "next/navigation";
import React from "react";

export default function ActivePlanModal() {
  const [isOpen, setIsOpen] = React.useState(false);

  const router = useRouter();
  const handleConfirm = () => {
    // Navigate to the desired page on confirm
    router.push("/");
  };
  return (
    <div className="">
      <CustomButton onClick={() => setIsOpen(true)} variant="primary">
        Active Paid Plan
      </CustomButton>

      {/* modal dialog */}
      <CustomModal
        className="md:min-w-[422px]  [background:var(--color-grey-main-page-bg,#1D1D1D)] shadow-[-6px_8px_14px_0_rgba(0,0,0,0.36)] p-8 rounded-2xl "
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <div className=" space-y-6">
          <h2 className="max-w-[278px] mx-auto text-[color:var(--color-grey-White,#FFF)] text-center [font-family:Manrope] text-2xl font-semibold leading-[130%] tracking-[0.12px] ">
            You’re about to Activate your paid Plan
          </h2>

          <div className="flex items-center justify-between gap-[14px]">
            <CustomButton
              onClick={() => setIsOpen(false)}
              className="flex-1"
              variant="outline"
            >
              Cancel
            </CustomButton>
            <CustomButton className="flex-1">Confirm</CustomButton>
          </div>
        </div>
      </CustomModal>
    </div>
  );
}
