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
  accountUpdates: {
    newCustomerReview: boolean;
    subscriptionRenewalReminder: boolean;
  };
};

const defaultSettings: NotificationSettings = {
  reviewRequests: {
    newCustomerReview: true,
    aiReplySent: true,
    automaticReviewReminderSent: true,
  },
  accountUpdates: {
    newCustomerReview: true,
    subscriptionRenewalReminder: true,
  },
};

export default function NotificationsContent() {
  const cardCls =
    "relative overflow-hidden rounded-2xl border border-[#272725] bg-[#1D1D1D]";
  const labelCls =
    "text-[#C1C2C5] [font-family:Manrope] text-lg font-normal leading-[160%]";

  const [initialSettings, setInitialSettings] =
    useState<NotificationSettings>(defaultSettings);
  const [settings, setSettings] =
    useState<NotificationSettings>(defaultSettings);
  const [isModified, setIsModified] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  // Check if settings have been modified
  useEffect(() => {
    const hasChanged =
      JSON.stringify(settings) !== JSON.stringify(defaultSettings);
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
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In a real app, you would save to an API here
      console.log("Saving settings:", settings);

      setInitialSettings(settings);

      // Show success state
      setIsModified(false);

      // You could show a success toast here
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Failed to save settings:", error);
      alert("Failed to save settings. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (isResetting) return;

    setIsResetting(true);

    // Show reset animation
    setTimeout(() => {
      setSettings(defaultSettings);
      setIsResetting(false);
      // You could show a toast here
      alert("Settings reset to default!");
    }, 500);
  };

  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="flex sm:flex-row flex-col gap-4 items-center justify-between py-3">
        <PageHeader className="flex-1" title=" Notifications Settings"></PageHeader>
        <div className="flex gap-3.5">
          <CustomButton
            variant="outline"
            onClick={handleReset}
            disabled={isResetting || !isModified}
            className={isResetting ? "opacity-70 cursor-not-allowed" : ""}
          >
            {isResetting ? "Resetting..." : "Reset Default"}
          </CustomButton>
          <CustomButton
            onClick={handleSave}
            disabled={!isModified || isSaving}
            className={
              !isModified
                ? "opacity-50 cursor-not-allowed"
                : isSaving
                ? "opacity-70 cursor-not-allowed"
                : ""
            }
          >
            {isSaving ? "Saving..." : "Save"}
          </CustomButton>
        </div>
      </div>

      {/* Review Requests Section */}
      <div className={cardCls}>
        <div className="p-6 border-b border-gray">
          <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] mb-2">
            Review Requests
          </h3>
          <p className="self-stretch text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-xs font-normal leading-[132%] tracking-[0.06px]">
            Stay updated on review activities and customer responses.
          </p>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <p className={labelCls}>New Customer Review</p>
            <Switch
              checked={settings.reviewRequests.newCustomerReview}
              onCheckedChange={() =>
                handleSwitchChange("reviewRequests", "newCustomerReview")
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <p className={labelCls}>AI Reply Sent</p>
            <Switch
              checked={settings.reviewRequests.aiReplySent}
              onCheckedChange={() =>
                handleSwitchChange("reviewRequests", "aiReplySent")
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <p className={labelCls}>Automatic Review Reminder Sent</p>
            <Switch
              checked={settings.reviewRequests.automaticReviewReminderSent}
              onCheckedChange={() =>
                handleSwitchChange(
                  "reviewRequests",
                  "automaticReviewReminderSent"
                )
              }
            />
          </div>
        </div>

        {/* Background image */}
        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
          priority={false}
        />
      </div>

      {/* Account Updates Section */}
      <div className={cardCls}>
        <div className="p-6 border-b border-gray">
          <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] mb-2">
            Account Updates
          </h3>
          <p className="self-stretch text-[color:var(--color-grey-Font,#909296)] [font-family:Manrope] text-xs font-normal leading-[132%] tracking-[0.06px]">
            Get notified about important account changes and updates.
          </p>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <p className={labelCls}>New Customer Review</p>
            <Switch
              checked={settings.accountUpdates.newCustomerReview}
              onCheckedChange={() =>
                handleSwitchChange("accountUpdates", "newCustomerReview")
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <p className={labelCls}>Subscription Renewal Reminder</p>
            <Switch
              checked={settings.accountUpdates.subscriptionRenewalReminder}
              onCheckedChange={() =>
                handleSwitchChange(
                  "accountUpdates",
                  "subscriptionRenewalReminder"
                )
              }
            />
          </div>
        </div>

        {/* Background image */}
        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
          priority={false}
        />
      </div>

      {/* Modified indicator */}
      {isModified && (
        <div className="fixed bottom-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
          You have unsaved changes
        </div>
      )}
    </section>
  );
}
