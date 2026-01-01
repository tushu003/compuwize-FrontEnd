"use client";

import CustomButton from "@/components/reusable/CustomButton";
import { User, Image as ImageIcon, Edit, Save, X } from "lucide-react";
import Image from "next/image";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import PageHeader from "@/components/reusable/PageHeader";

const cardCls =
  "relative overflow- rounded-2xl border border-[#272725] bg-[#1D1D1D]";
const labelCls =
  "block mb-2 text-sm font-normal leading-[140%] tracking-[0.07px] text-[#AAAAB0]";

const inputCls = (disabled: boolean) =>
  `w-full rounded-md px-3 py-2 h-13 text-[#AAAAB0] outline-none border transition-colors ${
    disabled
      ? "bg-[#252525] border-[#383A3F] cursor-not-allowed opacity-70"
      : "bg-[#2D2D2D] border-[#383A3F] focus:border-[#FE5000]"
  } placeholder:text-[#6F7075]`;

const businessOptions = [
  { value: "Food&Beverage", label: "Food & Beverage" },
  { value: "Health&Wellness", label: "Health & Wellness" },
  { value: "Beauty&PersonalCare", label: "Beauty & Personal Care" },
  { value: "HomeServices", label: "Home Services" },
  { value: "Automotive", label: "Automotive" },
  { value: "Hospitality&Travel", label: "Hospitality & Travel" },
  { value: "Retail&Ecommerce", label: "Retail & E-Commerce" },
  { value: "ProfessionalServices", label: "Professional Services" },
  { value: "Education&Training", label: "Education & Training" },
  { value: "Pets&Animals", label: "Pets & Animals" },
  { value: "Entertainment&Events", label: "Entertainment & Events" },
  { value: "Technology&Software", label: "Technology & Software" },
  { value: "RealEstate", label: "Real Estate" },
];

type UserData = {
  name: string;
  phone: string;
  email: string;
};

type BusinessData = {
  logo: File | null;
  businessName: string;
  businessType: string;
  websiteUrl: string;
  businessPhone: string;
  businessEmail: string;
  location: string;
};

type PreferencesData = {
  automaticTimezone: boolean;
  language: string;
  dateFormat: string;
};

type BackupData = {
  userData: UserData;
  businessData: BusinessData;
  preferencesData: PreferencesData;
  avatarPreview: string | null;
  logoPreview: string | null;
};

export default function GeneralSettingContent() {
  // Edit state
  const [isEditing, setIsEditing] = useState(false);
  const [isModified, setIsModified] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form data
  const [userData, setUserData] = useState<UserData>({
    name: "Cameron Williamson",
    phone: "+1 123-456-7890",
    email: "cameron@example.com",
  });

  const [businessData, setBusinessData] = useState<BusinessData>({
    logo: null,
    businessName: "Maple Moose",
    businessType: "Food&Beverage",
    websiteUrl: "https://maplemoose.com",
    businessPhone: "+1 987-654-3210",
    businessEmail: "info@maplemoose.com",
    location: "123 Main St, New York, NY 10001",
  });

  const [preferencesData, setPreferencesData] = useState<PreferencesData>({
    automaticTimezone: true,
    language: "English (UK)",
    dateFormat: "DD/MM/YYYY",
  });

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  // Backup data for cancel
  const [backupData, setBackupData] = useState<BackupData>({
    userData: { ...userData },
    businessData: { ...businessData },
    preferencesData: { ...preferencesData },
    avatarPreview: null,
    logoPreview: null,
  });

  // Check for modifications
  useEffect(() => {
    const userChanged =
      JSON.stringify(userData) !== JSON.stringify(backupData.userData);
    const businessChanged =
      JSON.stringify(businessData) !== JSON.stringify(backupData.businessData);
    const preferencesChanged =
      JSON.stringify(preferencesData) !==
      JSON.stringify(backupData.preferencesData);
    const mediaChanged =
      avatarPreview !== backupData.avatarPreview ||
      logoPreview !== backupData.logoPreview;

    setIsModified(
      userChanged || businessChanged || preferencesChanged || mediaChanged
    );
  }, [
    userData,
    businessData,
    preferencesData,
    avatarPreview,
    logoPreview,
    backupData,
  ]);

  const handleEditToggle = () => {
    if (!isEditing) {
      // Entering edit mode - backup current data
      setBackupData({
        userData: { ...userData },
        businessData: { ...businessData },
        preferencesData: { ...preferencesData },
        avatarPreview,
        logoPreview,
      });
    } else {
      // Cancelling edit - revert to backup
      if (isModified) {
        if (
          window.confirm(
            "You have unsaved changes. Are you sure you want to cancel?"
          )
        ) {
          setUserData({ ...backupData.userData });
          setBusinessData({ ...backupData.businessData });
          setPreferencesData({ ...backupData.preferencesData });
          setAvatarPreview(backupData.avatarPreview);
          setLogoPreview(backupData.logoPreview);
          setIsModified(false);
        } else {
          return; // Don't exit edit mode
        }
      }
    }
    setIsEditing(!isEditing);
  };

  const handleSave = async () => {
    if (!isModified) return;

    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Update backup data with new values
      setBackupData({
        userData: { ...userData },
        businessData: { ...businessData },
        preferencesData: { ...preferencesData },
        avatarPreview,
        logoPreview,
      });

      setIsModified(false);
      setIsEditing(false);

      // Show success message
      alert("Settings saved successfully!");

      // In a real app, you would make an API call here
      console.log("Saving data:", {
        userData,
        businessData,
        preferencesData,
      });
    } catch (error) {
      console.error("Failed to save settings:", error);
      alert("Failed to save settings. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUserDataChange = (field: keyof UserData, value: string) => {
    setUserData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBusinessDataChange = (
    field: keyof BusinessData,
    value: string
  ) => {
    setBusinessData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "avatar" | "logo"
  ) => {
    if (!e.target.files || !e.target.files[0]) return;

    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === "logo") {
        setLogoPreview(reader.result as string);
        setBusinessData((prev) => ({
          ...prev,
          logo: file,
        }));
      } else {
        setAvatarPreview(reader.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="space-y-6">
      {/* Top Header */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <PageHeader className="flex-1" title="General Settings" />
       
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-end">
            {isEditing && (
              <>
                <CustomButton
                  variant="outline"
                  onClick={handleEditToggle}
                  disabled={isSaving}
                  className="flex w-full items-center gap-2 sm:w-auto"
                >
                  <X size={16} />
                  Cancel
                </CustomButton>
                <CustomButton
                  onClick={handleSave}
                  disabled={!isModified || isSaving}
                  className={`flex w-full items-center gap-2 sm:w-auto ${
                    !isModified || isSaving
                      ? "opacity-70 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {isSaving ? (
                    "Saving..."
                  ) : (
                    <>
                      <Save size={16} />
                      Save Changes
                    </>
                  )}
                </CustomButton>
              </>
            )}
            {!isEditing && (
              <CustomButton
                onClick={handleEditToggle}
                className="flex w-full items-center gap-2 sm:w-auto"
              >
                <Edit size={16} />
                Edit
              </CustomButton>
            )}
          </div>
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-start gap-3">
          <div className="h-20 w-20 rounded-full border flex items-center justify-center bg-[#DFDFDF] overflow-hidden">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt={`${userData.name} avatar preview`}
                className="h-full w-full object-cover"
              />
            ) : (
              <User size={32} className="text-black" />
            )}
          </div>

          {/* Upload - Only show when editing */}
          {isEditing && (
            <div className="flex items-center gap-3">
              <label
                htmlFor="avatar"
                className="text-sm text-[#AAAAB0] cursor-pointer hover:text-white"
              >
                Upload Picture
              </label>
              <input
                id="avatar"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e, "avatar")}
              />
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h4 className="text-[#C1C2C5] text-lg font-semibold leading-[160%]">
            {userData.name}
          </h4>
          <p className="text-[#AAAAB0] text-sm font-normal leading-[140%] tracking-[0.07px]">
            Last sign in 4 minutes ago
          </p>
        </div>
      </div>

      {/* Personal Info Card */}
      <div className={cardCls}>
        <div className="p-6 border-b border-gray">
          <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] h-10">
            Personal Information
          </h3>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label htmlFor="name" className={labelCls}>
              Name
            </label>
            <input
              id="name"
              name="name"
              className={inputCls(!isEditing)}
              type="text"
              autoComplete="name"
              placeholder="John Doe"
              value={userData.name}
              onChange={(e) => handleUserDataChange("name", e.target.value)}
              disabled={!isEditing}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className={labelCls}>
                Contact Phone
              </label>
              <input
                id="phone"
                name="phone"
                className={inputCls(!isEditing)}
                type="tel"
                autoComplete="tel"
                placeholder="+1 000-000-0000"
                value={userData.phone}
                onChange={(e) => handleUserDataChange("phone", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelCls}>
                Email
              </label>
              <input
                id="email"
                name="email"
                className={inputCls(!isEditing)}
                type="email"
                autoComplete="email"
                placeholder="you@gmail.com"
                value={userData.email}
                onChange={(e) => handleUserDataChange("email", e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
          priority={false}
        />
      </div>

      {/* Business Info Card */}
      <div className={cardCls}>
        <div className="p-6 border-b border-gray">
          <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] h-10">
            Business Information
          </h3>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="">
              <p className="mb-2 text-[color:var(--Body-text,#AAAAB0)] [font-family:Manrope] text-sm font-normal leading-[140%] tracking-[0.07px]">
                Business logo
              </p>
              <div className="inline-flex flex-col items-center gap-3">
                <div className="flex items-center justify-center w-15 h-15 bg-[#DFDFDF] rounded-full overflow-hidden">
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Business logo preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ImageIcon />
                  )}
                </div>

                {isEditing && (
                  <label
                    htmlFor="logo"
                    className="text-sm text-[#7A75FF] cursor-pointer hover:text-white"
                  >
                    Edit Picture
                  </label>
                )}
                <input
                  id="logo"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, "logo")}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="mt-4 md:mt-10">
              <label htmlFor="business-name" className={labelCls}>
                Business Name
              </label>
              <input
                id="business-name"
                name="businessName"
                className={inputCls(!isEditing)}
                type="text"
                placeholder="Maple Moose"
                value={businessData.businessName}
                onChange={(e) =>
                  handleBusinessDataChange("businessName", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>

            <div className="max-h-[280px]">
              <label htmlFor="business-type" className={labelCls}>
                Business type / industry
              </label>
              <CustomDropdown
                options={businessOptions}
                value={businessData.businessType}
                onChange={(value) =>
                  handleBusinessDataChange("businessType", value)
                }
                menuZIndex="z-40"
                parentZIndex="z-50"
                maxHeight={210}
                className="w-full px-3 py-2 h-13"
                disabled={!isEditing}
              />
            </div>
            <div>
              <label htmlFor="website-url" className={labelCls}>
                Website URL
              </label>
              <input
                id="website-url"
                name="websiteUrl"
                className={inputCls(!isEditing)}
                type="url"
                placeholder="https://example.com"
                value={businessData.websiteUrl}
                onChange={(e) =>
                  handleBusinessDataChange("websiteUrl", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>

            <div>
              <label htmlFor="business-phone" className={labelCls}>
                Contact Phone
              </label>
              <input
                id="business-phone"
                name="businessPhone"
                className={inputCls(!isEditing)}
                type="tel"
                placeholder="+1 000-000-0000"
                value={businessData.businessPhone}
                onChange={(e) =>
                  handleBusinessDataChange("businessPhone", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>

            <div>
              <label htmlFor="business-email" className={labelCls}>
                Email
              </label>
              <input
                id="business-email"
                name="businessEmail"
                className={inputCls(!isEditing)}
                type="email"
                placeholder="you@gmail.com"
                value={businessData.businessEmail}
                onChange={(e) =>
                  handleBusinessDataChange("businessEmail", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="location" className={labelCls}>
                Primary location / address
              </label>
              <input
                id="location"
                name="location"
                className={inputCls(!isEditing)}
                type="text"
                placeholder="123 Main St, City, State ZIP"
                value={businessData.location}
                onChange={(e) =>
                  handleBusinessDataChange("location", e.target.value)
                }
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <Image
          src="/images/client-home/setting-bg.png"
          alt=""
          width={700}
          height={300}
          className="pointer-events-none absolute top-0 left-0 z-10 w-full opacity-70"
          priority={false}
        />
      </div>

      {/* Preferences */}
      <div className={cardCls}>
        <div className="p-6 border-b border-gray">
          <h3 className="text-[#C1C2C5] text-lg font-semibold leading-[160%] h-10">
            Preferences
          </h3>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>Automatic time zone</p>
            <Switch
              checked={preferencesData.automaticTimezone}
              onCheckedChange={(checked) =>
                setPreferencesData((prev) => ({
                  ...prev,
                  automaticTimezone: checked,
                }))
              }
              disabled={!isEditing}
              // className="data-[state=checked]:bg-primary"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ">
            <p className="">Language</p>
            <div className="min-w-[162px]">
              <CustomDropdown
                options={[
                  { value: "English (UK)", label: "English (UK)" },
                  { value: "French", label: "French" },
                ]}
                value={preferencesData.language}
                onChange={(value) =>
                  setPreferencesData((prev) => ({
                    ...prev,
                    language: value,
                  }))
                }
                menuZIndex="z-55"
                parentZIndex="z-60"
                className="w-full px-3 py-2 gap-2 rounded-md text-sm text-nowrap"
                variant="sortby"
                disabled={!isEditing}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>Date format</p>
            <div className="min-w-[162px]">
              <CustomDropdown
                options={[
                  { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
                  { value: "YYYY/MM/DD", label: "YYYY/MM/DD" },
                ]}
                value={preferencesData.dateFormat}
                onChange={(value) =>
                  setPreferencesData((prev) => ({
                    ...prev,
                    dateFormat: value,
                  }))
                }
                menuZIndex="z-40"
                parentZIndex="z-50"
                maxHeight={136}
                className="h-9 w-full px-3 py-2 gap-2 text-sm"
                variant="sortby"
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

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
      {isEditing && isModified && (
        <div className="fixed bottom-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
          You have unsaved changes
        </div>
      )}
    </section>
  );
}
