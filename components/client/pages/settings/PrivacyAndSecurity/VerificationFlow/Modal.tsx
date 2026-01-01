import React from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs ">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative  max-w-full  rounded-2xl border border-[#272725] bg-[#1D1D1D]  z-10">
        {children}
      </div>
    </div>
  );
};


