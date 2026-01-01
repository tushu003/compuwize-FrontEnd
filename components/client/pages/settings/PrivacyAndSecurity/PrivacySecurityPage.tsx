"use client";

import CustomButton from "@/components/reusable/CustomButton";
import Image from "next/image";
import { useState } from "react";
import { VerificationFlow } from "./VerificationFlow/VerificationFlow";

const inputCls = (disabled: boolean) =>
  `w-full rounded-md px-3 py-2 h-13 text-[#AAAAB0] outline-none border transition-colors ${
    disabled
      ? "bg-[#252525] border-[#383A3F] cursor-not-allowed opacity-70"
      : "bg-[#2D2D2D] border-[#383A3F] focus:border-[#FE5000]"
  } placeholder:text-[#6F7075]`;
const labelCls =
  "block mb-2 text-sm font-normal leading-[140%] tracking-[0.07px] text-[#AAAAB0]";
const sectionTitleCls = "text-[#C1C2C5]  text-lg font-semibold leading-[160%]";
const descriptionCls =
  "self-stretch text-[#909296]  text-xs font-normal leading-[132%] tracking-[0.06px] mt-2";
const cardCls =
  "relative overflow-hidden rounded-2xl border border-[#272725] bg-[#1D1D1D]";

export default function PrivacySecurityContent() {
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
  });
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangePasswordClick = () => {
    setIsVerificationOpen(true);
  };

  const handleVerified = () => {
    // TODO: integrate real change-password API here.
    // For now just log; UI remains the same.
    // eslint-disable-next-line no-console
    console.log("User verified, proceed to change password", passwords);
  };

  return (
    <section className="space-y-6 container">
      {/* Header */}
      <div className="flex items-center justify-between py-3">
        <h2 className="text-[#C1C2C5] font-manrope text-[32px] font-bold">
          Privacy & Security
        </h2>
      </div>

      {/* Change Password Section */}
      <div className={cardCls}>
        <div className="p-6 border-b border-[#2C2E33]">
          <h3 className={sectionTitleCls}>Change Password</h3>
          <p className={descriptionCls}>Set a new password for your account.</p>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className={labelCls}>
              Current Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="current"
              placeholder="Enter current password"
              className={inputCls(false)}
              onChange={handleInputChange}
              value={passwords.current}
            />
          </div>

          <div>
            <label className={labelCls}>
              New Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="new"
              placeholder="Enter new password"
              className={inputCls(false)}
              onChange={handleInputChange}
              value={passwords.new}
            />
          </div>

          <div className="flex justify-end">
            <CustomButton
              onClick={handleChangePasswordClick}
              disabled={!passwords.current || !passwords.new}
            >
              Change Password
            </CustomButton>
          </div>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-0 w-full opacity-60"
        />
      </div>

      {/* Two-factor Authentication Section */}
      <div className={cardCls}>
        <div className="p-6">
          <h3 className={sectionTitleCls}>Two-factor Authentication</h3>
          <div className="my-6  border-t border-[#2C2E33] -mx-6"></div>
          <p className={descriptionCls + " text-xs mb-4"}>
            Two-factor authentication (2FA) adds an extra layer of security to
            your account. By settling up an authenticator app, you'll have the
            option to use it alongside your phone number and email for verifying
            your identity during login.
          </p>
          <CustomButton
            variant="outline"
            className="border-[#2C2E33] text-white py-2 px-6 h-auto"
          >
            Setup Two-factor Authentication
          </CustomButton>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-0 w-full opacity-60"
        />
      </div>

      {/* Deactivate Account Section */}
      <div className={cardCls}>
        <div className="p-6">
          <h3 className={sectionTitleCls}>Deactivate Account</h3>
          <div className="my-6 border-t border-[#2C2E33] -mx-6"></div>
          <p className={descriptionCls + " text-sm mb-6"}>
            Deactivating your account will restrict access to all features and
            services. Your data will be retained securely in accordance with our
            policy. You may reactivate your account anytime by signing in again.
          </p>
          <CustomButton
            variant="outline"
            className="border-[#909296] text-[#C1C2C5] hover:bg-[#2C2E33]/50"
          >
            Setup Two-factor Authentication
          </CustomButton>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-0 w-full opacity-60"
        />
      </div>
      {/* Delete Account Section */}
      <div className={cardCls}>
        <div className="p-6">
          <h3 className={sectionTitleCls}>Delete Account</h3>
          <div className="my-6 border-t border-[#2C2E33] -mx-6"></div>
          <p className={descriptionCls + " text-sm mb-4"}>
            Deactivating your account will restrict access to all features and
            services. Your data will be retained securely in accordance with our
            policy. You may reactivate your account anytime by signing in again.
          </p>
          <CustomButton
            variant="outline"
            className="border-[#EB3D4D] text-[#EB3D4D] hover:bg-[#2C2E33]/50"
          >
            Delete Account
          </CustomButton>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-0 w-full opacity-60"
        />
      </div>

      {/* Verification Flow (modal-based) */}
      <VerificationFlow
        isOpen={isVerificationOpen}
        onClose={() => setIsVerificationOpen(false)}
        onVerified={handleVerified}
      />
    </section>
  );
}