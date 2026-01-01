"use client";
import Image from "next/image";
import React, { useState } from "react";
import logo from "@/public/images/auth/logo.png";
import Otp from "./Otp";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthLayout from "./AuthLayout";

export default function VerifyOtp() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  const handleOTPSubmit = async (otp: string) => {
    console.log("OTP Submitted:", otp);
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("OTP verified successfully!");
      router.push("/client/sign-up-success");
      // Handle success
    } catch (error) {
      console.error("OTP verification failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancle = () => {
    router.push("/client/sign-up");
  };

  return (
    <AuthLayout className=" z-50">
      {/* Your content here */}
      
      <div className="max-w-[500px] mx-auto pt-16  ">
        <div className="flex justify-center">
          <Image src={logo} alt="logo" />
        </div>
        <div className="text-center space-y-3 mt-16">
          <h3 className="text-2xl text-white font-semibold">
            Verify Your Email
          </h3>
          <p className="text-white text-sm">Enter verification code</p>
        </div>

        {/* ================================== */}
      </div>
      
     
 
      <Otp
        onOTPSubmit={handleOTPSubmit}
        showCancelButton={true}
        onCancel={handleCancle}
        loading={isLoading}
      />

     
      
    </AuthLayout>
  );
}