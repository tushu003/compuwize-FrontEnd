"use client";
import Image from "next/image";
import topLeftImg from "@/public/images/auth/top-left-bg.png";
import bottomRightImg from "@/public/images/auth/bottom-right-bg.png";
import Link from "next/link";

interface AuthLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export default function AuthLayout({ children, className = "" }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-black overflow-hidden relative flex flex-col z-20">
      {/* Background Images */}
      <div className="absolute top-0 left-0 z-10">
        <Image src={topLeftImg} alt="top left image" />
      </div>
      <div className="absolute bottom-0 right-0">
        <Image src={bottomRightImg} alt="bottom right image" />
      </div>

      {/* Main Content */}
      <div className={`${className}`}>
        {children}
      </div>

      {/* Footer */}
      <div className="mt-auto py-6 z-30">
        <div className="flex flex-col sm:flex-row items-center justify-center px-4 gap-2">
          <p className="text-[#A0AEC0] text-sm text-center sm:text-left">
            © 2025 snaptap. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href='#' className="text-[#FE5000] font-semibold text-sm hover:underline transition-colors">
              Terms & Conditions
            </Link>
            <Link href='#' className="text-[#FE5000] font-semibold text-sm hover:underline transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}