import React from "react";
import { twMerge } from "tailwind-merge";

interface CustomButtonProps {
  children: React.ReactNode;
  variant?: "outline" | "primary";
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export default function CustomButton({
  children,
  variant = "primary",
  onClick,
  className = "",
  disabled = false,
}: CustomButtonProps) {
  const baseStyles =
    "flex justify-center items-center gap-2 transition rounded-lg font-[Manrope] font-semibold text-center shadow-sm " +
    "h-10 px-4 text-sm " +
    "sm:h-11 sm:px-5 sm:text-base " +
    "md:h-12 md:px-6 " +
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

  const variantStyles = {
    outline:
      "border border-[#383A3F] bg-transparent text-white hover:bg-[#2B2B2B] disabled:hover:bg-transparent",
    primary:
      "bg-[#FE5000] text-white hover:opacity-90 disabled:hover:opacity-50",
  };

  const combinedStyles = twMerge(
    baseStyles,
    variantStyles[variant],
    className
  );

  return (
    <button
      onClick={onClick}
      className={combinedStyles}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
