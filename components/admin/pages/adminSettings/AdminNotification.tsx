"use client";

import CustomButton from "@/components/reusable/CustomButton";
import PageHeader from "@/components/reusable/PageHeader";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import { useState, useEffect } from "react";

type NotificationSettings = {
  reviewRequests: {
    newCustomerReview: boolean;
    aiReplySent: boolean;
    automaticReviewReminderSent: boolean;
  };
};

const defaultSettings: NotificationSettings = {
  reviewRequests: {
    newCustomerReview: true,
    aiReplySent: true,
    automaticReviewReminderSent: true,
  },
};

export default function AdminNotificationsContent() {
  const cardCls =
    "relative overflow-hidden rounded-2xl border border-[#272725] bg-[#1D1D1D]";
  const labelCls =
    "text-[#C1C2C5] font-[Manrope] text-sm font-normal leading-[160%]";

  const [initialSettings, setInitialSettings] =
    useState<NotificationSettings>(defaultSettings);
  const [settings, setSettings] =
    useState<NotificationSettings>(defaultSettings);
  const [isModified, setIsModified] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    const hasChanged =
      JSON.stringify(settings) !== JSON.stringify(initialSettings);
    setIsModified(hasChanged);
  }, [settings, initialSettings]);

  const handleSwitchChange = <
    S extends keyof NotificationSettings,
    K extends keyof NotificationSettings[S]
  >(
    section: S,
    key: K
  ) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: !prev[section][key],
      },
    }));
  };

  const handleSave = async () => {
    if (!isModified || isSaving) return;

    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));

    setInitialSettings(settings);
    setIsModified(false);
    setIsSaving(false);
  };

  const handleReset = () => {
    if (isResetting) return;

    setIsResetting(true);
    setTimeout(() => {
      setSettings(defaultSettings);
      setIsResetting(false);
    }, 400);
  };

  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="flex sm:flex-row flex-col gap-4 items-center justify-between py-3">
        <PageHeader
          className="flex-1"
          title="Notification Settings"
        />

        <div className="flex gap-3.5">
          <CustomButton
            variant="outline"
            onClick={handleReset}
            disabled={isResetting || !isModified}
          >
            Reset Default
          </CustomButton>

          <CustomButton
            onClick={handleSave}
            disabled={!isModified || isSaving}
          >
            {isSaving ? "Saving..." : "Save"}
          </CustomButton>
        </div>
      </div>

      {/* Card */}
      <div className={cardCls}>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <p className={labelCls}>New Customer Sign Up</p>
            <Switch
              checked={settings.reviewRequests.newCustomerReview}
              onCheckedChange={() =>
                handleSwitchChange(
                  "reviewRequests",
                  "newCustomerReview"
                )
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <p className={labelCls}>Customer Plan upgraded</p>
            <Switch
              checked={settings.reviewRequests.aiReplySent}
              onCheckedChange={() =>
                handleSwitchChange("reviewRequests", "aiReplySent")
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <p className={labelCls}>
              Customer Subscription Cancellation
            </p>
            <Switch
              checked={
                settings.reviewRequests.automaticReviewReminderSent
              }
              onCheckedChange={() =>
                handleSwitchChange(
                  "reviewRequests",
                  "automaticReviewReminderSent"
                )
              }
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
    </section>
  );
}
