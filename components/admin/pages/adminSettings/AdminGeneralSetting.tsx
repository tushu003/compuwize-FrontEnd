"use client";

import CustomButton from "@/components/reusable/CustomButton";
import PageHeader from "@/components/reusable/PageHeader";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import { Edit, Save, User } from "lucide-react";
import { useState } from "react";

const cardCls =
  "relative overflow- rounded-2xl border border-[#272725] bg-[#1D1D1D]";
const labelCls =
  "block mb-2 text-sm font-normal leading-[140%] tracking-[0.07px] text-[#AAAAB0]";
const inputCls = (disabled: boolean) =>
  `w-full rounded-md px-3 py-2 h-13 text-[#E1E1E6] outline-none border transition-colors ${
    disabled
      ? "bg-[#252525] border-[#383A3F] cursor-not-allowed opacity-70"
      : "bg-[#2D2D2D] border-[#383A3F] focus:border-[#FE5000]"
  } placeholder:text-[#6F7075]`;

type AccountInfo = {
  name: string;
  email: string;
};

type BrandingInfo = {
  platformName: string;
  platformLogo: string;
  signupOnboardingImage: string;
  loginOnboardingImage: string;
};

const languages = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
  { value: "es", label: "Spanish" },
];

const dateFormats = [
  { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
  { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
  { value: "YYYY/MM/DD", label: "YYYY/MM/DD" },
];

type PreferenceSettings = {
  autoTimezone: boolean;
  language: string;
  dateFormat: string;
};

export default function AdminGeneralSetting() {
  const [accountInfo, setAccountInfo] = useState<AccountInfo>({
    name: "Cameron Williamson",
    email: "yourmail@gmail.com",
  });

  const [brandingInfo, setBrandingInfo] = useState<BrandingInfo>({
    platformName: "SnapTap",
    platformLogo: "Platform_logo.PNG",
    signupOnboardingImage: "Onboarding_Image_1.PNG",
    loginOnboardingImage: "Onboarding_Image_2.PNG",
  });

  const [preferences, setPreferences] = useState<PreferenceSettings>({
    autoTimezone: true,
    language: "en",
    dateFormat: "DD/MM/YYYY",
  });

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [editingSection, setEditingSection] = useState<
    "account" | "branding" | null
  >(null);
  const [saving, setSaving] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const reader = new FileReader();
    reader.onload = () => setAvatarPreview(reader.result as string);
    reader.readAsDataURL(e.target.files[0]);
  };

  const toggleEditing = (section: "account" | "branding") => {
    setEditingSection((prev) => (prev === section ? null : section));
  };

  const handleSave = async () => {
    if (!editingSection) return;
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setEditingSection(null);
    setSaving(false);
  };

  const disabled = (section: "account" | "branding") =>
    editingSection !== section;

  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <PageHeader className="flex-1" title="General Settings" />

          
        </div>

        <div className="flex flex-col items-start gap-3">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border bg-[#DFDFDF]">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Admin avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              <User size={32} className="text-black" />
            )}
          </div>
          <label className="cursor-pointer text-sm text-[#AAAAB0] hover:text-white">
            Upload Picture
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>
        </div>

        <div className="space-y-1">
          <h4 className="text-lg font-semibold leading-[160%] text-[#C1C2C5]">
            Cameron Williamson
          </h4>
          <p className="text-sm font-normal leading-[140%] tracking-[0.07px] text-[#AAAAB0]">
            Last sign in 4 minutes ago
          </p>
        </div>
      </div>

      <div className={cardCls}>
        <div className="flex flex-col gap-4 border-b border-[#2C2C2C] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold leading-[160%] text-[#F5F5F5]">
              Account Information
            </h3>
            <p className="text-xs text-[#8B8B90]">
              Manage your admin contact and access details.
            </p>
          </div>
          {editingSection !== "branding" && (
            <CustomButton
              onClick={
                editingSection === "account"
                  ? handleSave
                  : () => toggleEditing("account")
              }
              disabled={saving && editingSection === "account"}
              className="flex w-full items-center justify-center gap-2 sm:w-auto"
            >
              {editingSection === "account" ? (
                <>
                  <Save size={16} /> {saving ? "Saving..." : "Save"}
                </>
              ) : (
                <>
                  <Edit size={16} /> Edit
                </>
              )}
            </CustomButton>
          )}
        </div>

        <div className="relative z-10 px-6 py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls}>Name</label>
              <input
                className={inputCls(disabled("account"))}
                value={accountInfo.name}
                onChange={(e) =>
                  setAccountInfo((prev) => ({ ...prev, name: e.target.value }))
                }
                disabled={disabled("account")}
              />
            </div>
            <div>
              <label className={labelCls}>Email</label>
              <input
                className={inputCls(disabled("account"))}
                value={accountInfo.email}
                onChange={(e) =>
                  setAccountInfo((prev) => ({ ...prev, email: e.target.value }))
                }
                disabled={disabled("account")}
              />
            </div>
          </div>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt="account info background"
          width={700}
          height={300}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70"
        />
      </div>

      <div className={cardCls}>
        <div className="flex flex-col gap-4 border-b border-[#2C2C2C] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold leading-[160%] text-[#F5F5F5]">
              Platform Branding Settings
            </h3>
            {/* <p className="text-xs text-[#8B8B90]">Customize your platform branding elements.</p> */}
          </div>
          {editingSection !== "account" && (
            <CustomButton
              onClick={
                editingSection === "branding"
                  ? handleSave
                  : () => toggleEditing("branding")
              }
              disabled={saving && editingSection === "branding"}
              className="flex w-full items-center justify-center gap-2 sm:w-auto"
            >
              {editingSection === "branding" ? (
                <>
                  <Save size={16} /> {saving ? "Saving..." : "Save"}
                </>
              ) : (
                <>
                  <Edit size={16} /> Edit
                </>
              )}
            </CustomButton>
          )}
        </div>

        <div className="relative z-10 px-6 py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls}>Platform Name</label>
              <input
                className={inputCls(disabled("branding"))}
                value={brandingInfo.platformName}
                onChange={(e) =>
                  setBrandingInfo((prev) => ({
                    ...prev,
                    platformName: e.target.value,
                  }))
                }
                disabled={disabled("branding")}
              />
            </div>
            <div>
              <label className={labelCls}>Platform Logo</label>
              <input
                className={inputCls(disabled("branding"))}
                value={brandingInfo.platformLogo}
                onChange={(e) =>
                  setBrandingInfo((prev) => ({
                    ...prev,
                    platformLogo: e.target.value,
                  }))
                }
                disabled={disabled("branding")}
              />
            </div>
            <div>
              <label className={labelCls}>Signup Onboarding Image</label>
              <input
                className={inputCls(disabled("branding"))}
                value={brandingInfo.signupOnboardingImage}
                onChange={(e) =>
                  setBrandingInfo((prev) => ({
                    ...prev,
                    signupOnboardingImage: e.target.value,
                  }))
                }
                disabled={disabled("branding")}
              />
            </div>
            <div>
              <label className={labelCls}>Login Onboarding Image</label>
              <input
                className={inputCls(disabled("branding"))}
                value={brandingInfo.loginOnboardingImage}
                onChange={(e) =>
                  setBrandingInfo((prev) => ({
                    ...prev,
                    loginOnboardingImage: e.target.value,
                  }))
                }
                disabled={disabled("branding")}
              />
            </div>
          </div>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt="branding info background"
          width={700}
          height={300}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70"
        />
      </div>

      <div className={cardCls}>
        <div className="border-b border-[#2C2C2C] px-6 py-4">
          <h3 className="text-lg font-semibold leading-[160%] text-[#F5F5F5]">
            Preferences
          </h3>
          {/* <p className="text-xs text-[#8B8B90]">
            Configure default experience preferences.
          </p> */}
        </div>
        <div className="relative z-10 space-y-6 px-6 py-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="">Automatic time zone</span>
            <Switch
              checked={preferences.autoTimezone}
              onCheckedChange={(checked) =>
                setPreferences((prev) => ({ ...prev, autoTimezone: checked }))
              }
              className="data-[state=checked]:bg-[#FE5000]"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="">Language</span>
            <div className="w-full sm:w-[200px]">
              <CustomDropdown
                options={languages}
                value={preferences.language}
                onChange={(value) =>
                  setPreferences((prev) => ({ ...prev, language: value }))
                }
                className="h-11 rounded-md bg-[#2D2D2D] px-3 text-sm"
              />
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="">Date format</span>
            <div className="w-full sm:w-[200px]">
              <CustomDropdown
                options={dateFormats}
                value={preferences.dateFormat}
                onChange={(value) =>
                  setPreferences((prev) => ({ ...prev, dateFormat: value }))
                }
                className="h-11 rounded-md bg-[#2D2D2D] px-3 text-sm"
              />
            </div>
          </div>
        </div>
        <Image
          src="/images/client-home/setting-bg.png"
          alt="preferences background"
          width={700}
          height={300}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70"
        />
      </div>
    </section>
  );
}
