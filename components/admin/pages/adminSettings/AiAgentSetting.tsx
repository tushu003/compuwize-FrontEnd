"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import CustomButton from "@/components/reusable/CustomButton";
import Image from "next/image";

const cardCls =
  "relative overflow-hidden rounded-2xl border border-[#272725] bg-[#1D1D1D]";

const titleCls =
  "text-[#C1C2C5] font-[Manrope] text-lg font-semibold leading-[160%]";

const descCls = "text-[#909296] font-[Manrope] text-xs leading-[132%]";

const rowTitleCls = "text-[#C1C2C5] font-[Manrope] text-sm font-medium";

export default function AiAgentSetting() {
  const [settings, setSettings] = useState({
    autoReply: true,
    autoReviewRequest: true,
    multiLanguage: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <section className="container space-y-4">
      <div className={cardCls}>
        {/* Header */}
        <div className="p-6 border-b border-[#272725]">
          <h3 className={titleCls}>General AI Agent Settings</h3>
          <p className={`${descCls} mt-1`}>
            General AI Agent settings will be applicable for all subscriptions.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Automatic AI replies */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className={rowTitleCls}>Automatic AI replies</p>
              <p className={descCls}>
                Allow AI to draft or send replies to customer reviews
                automatically.
              </p>
            </div>
            <Switch
              checked={settings.autoReply}
              onCheckedChange={() => handleToggle("autoReply")}
            />
          </div>

          {/* Automatic AI Review Request */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className={rowTitleCls}>Automatic AI Review Request</p>
              <p className={descCls}>
                Let AI create personalized review request messages.
              </p>
            </div>
            <Switch
              checked={settings.autoReviewRequest}
              onCheckedChange={() => handleToggle("autoReviewRequest")}
            />
          </div>

          {/* Enable Multi-Language AI */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className={rowTitleCls}>Enable Multi-Language AI</p>
              <p className={descCls}>
                AI automatically detects and replies in the customer’s language.
              </p>
            </div>
            <Switch
              checked={settings.multiLanguage}
              onCheckedChange={() => handleToggle("multiLanguage")}
            />
          </div>
        </div>
        {/* Background image (as in your original file) */}
        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
        />
      </div>

      <div className={cardCls}>
        {/* Header */}
        <div className="p-6 border-b border-[#272725]">
          <h3 className={titleCls}>AI agent for Starter Plan</h3>
          {/* <p className={`${descCls} mt-1`}>
            General AI Agent settings will be applicable for all subscriptions.
          </p> */}
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Automatic AI replies */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className={rowTitleCls}>Automatic AI replies</p>
              <p className={descCls}>
                Allow AI to draft or send replies to customer reviews
                automatically.
              </p>
            </div>
            <Switch
              checked={settings.autoReply}
              onCheckedChange={() => handleToggle("autoReply")}
            />
          </div>

          {/* Automatic AI Review Request */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className={rowTitleCls}>Automatic AI Review Request</p>
              <p className={descCls}>
                Let AI create personalized review request messages.
              </p>
            </div>
            <Switch
              checked={settings.autoReviewRequest}
              onCheckedChange={() => handleToggle("autoReviewRequest")}
            />
          </div>

          {/* Enable Multi-Language AI */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className={rowTitleCls}>Enable Multi-Language AI</p>
              <p className={descCls}>
                AI automatically detects and replies in the customer’s language.
              </p>
            </div>
            <Switch
              checked={settings.multiLanguage}
              onCheckedChange={() => handleToggle("multiLanguage")}
            />
          </div>
        </div>

        {/* Background image (as in your original file) */}
        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
        />
      </div>
      <p className="self-stretch text-[color:var(--Font-color,#909296)] text-center [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
        You can create only 3 AI Agent Settings
      </p>

      <CustomButton variant="outline" className="ml-auto">
        Create New AI Agents Settings
      </CustomButton>
    </section>
  );
}
