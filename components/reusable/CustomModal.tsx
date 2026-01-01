// components/reusable/Modal.tsx
import React from "react";
import Image, { StaticImageData } from "next/image";
import CrossIcon from "../Icons/ClientDashboardIcon/Home/CrossIcon";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  closeButton?: boolean;
  className?: string;
  title?: string;
  subTitle?: string;
}

const CustomModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  closeButton = false,
  className = "w-full",
  title,
  subTitle,
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/30 backdrop-blur-[3px] p-4"
      onClick={handleBackdropClick}
    >
      <div
        className={`bg-[#1D1D1D] w-full mx-auto border border-[#272725] relative shadow-[-6px_8px_14px_0_rgba(0,0,0,0.36)] ${className}`}
      >
        <Image
          src={reviewbgImg}
          alt="modal background"
          className="absolute top-0 left-0 pointer-events-none z-30"
          placeholder="blur" // Optional: for better loading
        />

        <div className="relative z-10">
          <div
            className={` ${
              title && "border-b border-[#272725] p-6 relative flex items-center justify-between   "
            }   ${!title && !subTitle && closeButton && "justify-end p-6"}`}
          >
            <div className="flex-1 min-w-0">
              <h2 className="text-lg text-[#C1C2C5] font-semibold">{title}</h2>
              <p className="text-sm text-[#909296] mt-2">{subTitle}</p>
            </div>

            {closeButton && (
              <button
                onClick={onClose}
                className="bg-[#232321] p-2 rounded-full cursor-pointer flex-shrink-0 ml-4 hover:bg-[#2D2D2D] transition-colors"
                type="button"
              >
                <CrossIcon />
              </button>
            )}
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

export default CustomModal;