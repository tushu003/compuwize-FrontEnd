"use client";

import CustomButton from "@/components/reusable/CustomButton";
import PageHeader from "@/components/reusable/PageHeader";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import Image from "next/image";
import { useState } from "react";

const cardCls =
  "relative  overflow-scrool rounded-2xl border border-[#272725] bg-[#1D1D1D]";
const labelCls =
  "block mb-2 text-sm font-normal leading-[140%] tracking-[0.07px] text-[#AAAAB0]";
const inputCls = (disabled: boolean) =>
  `w-full rounded-md px-3 py-2 h-13 text-[#E1E1E6] outline-none border transition-colors ${
    disabled
      ? "bg-[#252525] border-[#383A3F] cursor-not-allowed opacity-70"
      : "bg-[#2D2D2D] border-[#383A3F] focus:border-[#FE5000]"
  } placeholder:text-[#6F7075]`;

const smsProviderOptions = [
  { value: "twilio", label: "Twilio" },
  { value: "vonage", label: "Vonage" },
  { value: "plivo", label: "Plivo" },
];

const emailProviderOptions = [
  { value: "postmark", label: "Postmark" },
  { value: "sendgrid", label: "SendGrid" },
  { value: "mailgun", label: "Mailgun" },
];

const countryCodeOptions = [
  { value: "+1", label: "USA" },
  { value: "+44", label: "UK" },
  { value: "+61", label: "AUS" },
];

type SMSSettings = {
  provider: string;
  sid: string;
  authToken: string;
  countryCode: string;
  phoneNumber: string;
};

type EmailSettings = {
  provider: string;
  fromName: string;
  fromEmail: string;
  apiKey: string;
};

const smsDefaults: SMSSettings = {
  provider: "twilio",
  sid: "",
  authToken: "",
  countryCode: "+1",
  phoneNumber: "70 123 45 67",
};

const emailDefaults: EmailSettings = {
  provider: "postmark",
  fromName: "",
  fromEmail: "noreply@yourcompany.com",
  apiKey: "",
};

export default function CommunicationSetting() {
  const [smsSettings, setSmsSettings] = useState<SMSSettings>(smsDefaults);
  const [emailSettings, setEmailSettings] =
    useState<EmailSettings>(emailDefaults);

  const [smsBackup, setSmsBackup] = useState<SMSSettings>(smsDefaults);
  const [emailBackup, setEmailBackup] = useState<EmailSettings>(emailDefaults);

  const [smsEditing, setSmsEditing] = useState(false);
  const [emailEditing, setEmailEditing] = useState(false);
  const [smsSaving, setSmsSaving] = useState(false);
  const [emailSaving, setEmailSaving] = useState(false);

  const smsModified = JSON.stringify(smsSettings) !== JSON.stringify(smsBackup);
  const emailModified =
    JSON.stringify(emailSettings) !== JSON.stringify(emailBackup);

  const handleSmsCancel = () => {
    setSmsSettings(smsBackup);
    setSmsEditing(false);
  };

  const handleEmailCancel = () => {
    setEmailSettings(emailBackup);
    setEmailEditing(false);
  };

  const handleSmsSave = async () => {
    if (!smsModified) return;
    setSmsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSmsBackup(smsSettings);
    setSmsSaving(false);
    setSmsEditing(false);
  };

  const handleEmailSave = async () => {
    if (!emailModified) return;
    setEmailSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setEmailBackup(emailSettings);
    setEmailSaving(false);
    setEmailEditing(false);
  };

  return (
    <section className="space-y-6">
      <PageHeader title="Communication Settings" />

      <div className={cardCls}>
        <div className="relative over z-10 flex flex-col gap-4 border-b border-[#2C2C2C] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold leading-[160%] text-[#F5F5F5]">
            SMS Configuration
          </h3>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-end">
            {smsEditing ? (
              <>
                <CustomButton
                  variant="outline"
                  onClick={handleSmsCancel}
                  className="flex w-full items-center justify-center gap-2 sm:w-auto"
                >
                  Cancel
                </CustomButton>
                <CustomButton
                  onClick={handleSmsSave}
                  disabled={!smsModified || smsSaving}
                  className={`flex w-full items-center justify-center gap-2 sm:w-auto ${
                    !smsModified || smsSaving
                      ? "cursor-not-allowed opacity-70"
                      : ""
                  }`}
                >
                  {smsSaving ? "Saving..." : "Save"}
                </CustomButton>
              </>
            ) : (
              <CustomButton
                onClick={() => {
                  setSmsBackup(smsSettings);
                  setSmsEditing(true);
                }}
                className="flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Edit
              </CustomButton>
            )}
          </div>
        </div>

        <div className="relative z-10 space-y-5 px-6 py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls}>SMS Provider</label>
              <CustomDropdown
                options={smsProviderOptions}
                value={smsSettings.provider}
                onChange={(value) =>
                  setSmsSettings((prev) => ({ ...prev, provider: value }))
                }
                disabled={!smsEditing}
                className="h-13 rounded-md bg-[#2D2D2D] px-3 text-sm"
              />
            </div>
            <div>
              <label className={labelCls}>SID</label>
              <input
                className={inputCls(!smsEditing)}
                type="text"
                placeholder="Enter SID"
                value={smsSettings.sid}
                onChange={(e) =>
                  setSmsSettings((prev) => ({ ...prev, sid: e.target.value }))
                }
                disabled={!smsEditing}
              />
            </div>
            <div>
              <label className={labelCls}>Global SMS Number</label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <CustomDropdown
                  options={countryCodeOptions}
                  value={smsSettings.countryCode}
                  onChange={(value) =>
                    setSmsSettings((prev) => ({ ...prev, countryCode: value }))
                  }
                  disabled={!smsEditing}
                  className="h-13 w-full rounded-md bg-[#2D2D2D] px-3 text-sm sm:w-[140px]"
                  maxHeight={180}
                  menuZIndex={"z-100"}
                  parentZIndex="z-90"
                />
                <input
                  className={inputCls(!smsEditing)}
                  type="text"
                  placeholder="70 123 45 67"
                  value={smsSettings.phoneNumber}
                  onChange={(e) =>
                    setSmsSettings((prev) => ({
                      ...prev,
                      phoneNumber: e.target.value,
                    }))
                  }
                  disabled={!smsEditing}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Auth Token</label>
              <input
                className={inputCls(!smsEditing)}
                type="text"
                placeholder="Enter your API key"
                value={smsSettings.authToken}
                onChange={(e) =>
                  setSmsSettings((prev) => ({
                    ...prev,
                    authToken: e.target.value,
                  }))
                }
                disabled={!smsEditing}
              />
            </div>
          </div>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt="sms configuration background"
          width={700}
          height={300}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70"
        />
      </div>

      <div className={cardCls}>
        <div className="relative z-10 flex flex-col gap-4 border-b border-[#2C2C2C] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold leading-[160%] text-[#F5F5F5] ">
            Email Configuration
          </h3>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-end">
            {emailEditing ? (
              <>
                <CustomButton
                  variant="outline"
                  onClick={handleEmailCancel}
                  className="flex w-full items-center justify-center gap-2 sm:w-auto"
                >
                  Cancel
                </CustomButton>
                <CustomButton
                  onClick={handleEmailSave}
                  disabled={!emailModified || emailSaving}
                  className={`flex w-full items-center justify-center gap-2 sm:w-auto ${
                    !emailModified || emailSaving
                      ? "cursor-not-allowed opacity-70"
                      : ""
                  }`}
                >
                  {emailSaving ? "Saving..." : "Save"}
                </CustomButton>
              </>
            ) : (
              <CustomButton
                onClick={() => {
                  setEmailBackup(emailSettings);
                  setEmailEditing(true);
                }}
                className="flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                Edit
              </CustomButton>
            )}
          </div>
        </div>

        <div className="relative z-10 space-y-5 px-6 py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls}>Email Provider</label>
              <CustomDropdown
                options={emailProviderOptions}
                value={emailSettings.provider}
                onChange={(value) =>
                  setEmailSettings((prev) => ({ ...prev, provider: value }))
                }
                disabled={!emailEditing}
                className="h-13 rounded-md bg-[#2D2D2D] px-3 text-sm"
              />
            </div>
            <div>
              <label className={labelCls}>From Email Address</label>
              <input
                className={inputCls(!emailEditing)}
                type="email"
                placeholder="noreply@yourcompany.com"
                value={emailSettings.fromEmail}
                onChange={(e) =>
                  setEmailSettings((prev) => ({
                    ...prev,
                    fromEmail: e.target.value,
                  }))
                }
                disabled={!emailEditing}
              />
            </div>
            <div>
              <label className={labelCls}>From Name</label>
              <input
                className={inputCls(!emailEditing)}
                type="text"
                placeholder="Enter name"
                value={emailSettings.fromName}
                onChange={(e) =>
                  setEmailSettings((prev) => ({
                    ...prev,
                    fromName: e.target.value,
                  }))
                }
                disabled={!emailEditing}
              />
            </div>
            <div>
              <label className={labelCls}>API Key</label>
              <input
                className={inputCls(!emailEditing)}
                type="text"
                placeholder="Enter your API key"
                value={emailSettings.apiKey}
                onChange={(e) =>
                  setEmailSettings((prev) => ({
                    ...prev,
                    apiKey: e.target.value,
                  }))
                }
                disabled={!emailEditing}
              />
            </div>
          </div>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt="email configuration background"
          width={700}
          height={300}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70"
        />
      </div>
    </section>
  );
}
