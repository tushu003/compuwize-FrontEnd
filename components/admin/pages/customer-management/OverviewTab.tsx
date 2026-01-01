"use client";
import React, { useState } from "react";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import profileImg from "@/public/images/profile-2.png";
import businessLogo from "@/public/images/c_logo.png";
import Image from "next/image";
import { Upload } from "lucide-react";

export default function OverviewTab() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [businessLogoImage, setBusinessLogoImage] = useState<string | null>(null);

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBusinessLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setBusinessLogoImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    console.log("Saving changes...");
    setIsEditing(false);
  };

  return (
    <div>
      {/* personal information */}
      <div className="">
        <div className="p-6 relative border border-[#272725] rounded-t-2xl flex items-center justify-between">
          <Image
            src={reviewbgImg}
            alt="review-image"
            className="absolute top-0 left-0"
          />
          <h2 className="text-[#C1C2C5] text-xl font-semibold">
            Personal Information
          </h2>
          <div className="border border-[#2ABA3B] rounded-full px-2 py-0.5 flex items-center gap-1">
            <div className="w-1 h-1 bg-[#2ABA3B] rounded-full"></div>
            <p className="text-sm text-[#2ABA3B] font-medium">active</p>
          </div>
        </div>
        <div className="p-6 border-x border-b border-[#272725] rounded-b-2xl">
          <div>
            <div className="mb-4">
              <label htmlFor="profile-upload" className="text-sm text-[#AAAAB0] block mb-2">
                Profile Image
              </label>
               <div className="flex items-center gap-4">
                <div className="relative">
                  <Image
                    src={profileImage || profileImg}
                    alt="profile img"
                    width={80}
                    height={80}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
                  />
                  {isEditing && (
                    <label htmlFor="profile-upload" className="absolute -bottom-2 -right-2 bg-[#FE5000] p-1.5 rounded-full cursor-pointer hover:bg-[#FE5000]/90 transition-colors">
                      <Upload size={14} className="text-white" />
                    </label>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    type="file"
                    id="profile-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileImageUpload}
                    disabled={!isEditing}
                  />
                  {isEditing && (
                    <p className="text-xs text-[#AAAAB0]">
                      Click the upload icon to change profile image
                    </p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mt-4">
              <label htmlFor="name" className="text-sm text-[#AAAAB0]">
                Name
              </label>
              <input
                type="text"
                name=""
                id="name"
                className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Cameron Williamson"
                disabled={!isEditing}
              />
            </div>
            
            <div className="mt-4 flex flex-col md:flex-row items-center gap-4">
              <div className="flex-1 w-full md:w-auto">
                <label htmlFor="phone" className="text-sm text-[#AAAAB0]">
                  Contact Phone
                </label>
                <input
                  type="text"
                  name=""
                  id="phone"
                  className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="+1 000-000-0000"
                  disabled={!isEditing}
                />
              </div>
              <div className="flex-1 w-full md:w-auto">
                <label htmlFor="email" className="text-sm text-[#AAAAB0]">
                  Email{" "}
                </label>
                <input
                  type="text"
                  name=""
                  id="email"
                  className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="yourmail@gamil.com"
                  disabled={!isEditing}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* business information */}
      <div className="mt-6">
        <div className="p-6 relative border border-[#272725] rounded-t-2xl flex items-center justify-between">
          <Image
            src={reviewbgImg}
            alt="review-image"
            className="absolute top-0 left-0"
          />
          <h2 className="text-[#C1C2C5] text-xl font-semibold">
            Business Information
          </h2>
        </div>
        <div className="p-6 border-x border-b border-[#272725] rounded-b-2xl">
          <div className="flex flex-col md:flex-row items-end gap-4">
            <div className="flex-1">
              <label htmlFor="logo-upload" className="mb-2 text-sm text-[#AAAAB0] block">
                Business logo
              </label>
             
        <div className="flex items-center gap-4">
                <div className="relative">
                  <Image
                    src={businessLogoImage || businessLogo}
                    alt="business logo"
                    width={56}
                    height={56}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  {isEditing && (
                    <label htmlFor="logo-upload" className="absolute -bottom-2 -right-2 bg-[#FE5000] p-1.5 rounded-full cursor-pointer hover:bg-[#FE5000]/90 transition-colors">
                      <Upload size={14} className="text-white" />
                    </label>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    type="file"
                    id="logo-upload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleBusinessLogoUpload}
                    disabled={!isEditing}
                  />
                  {isEditing && (
                    <p className="text-xs text-[#AAAAB0]">
                      Click the upload icon to change business logo
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <label htmlFor="b-name" className="text-sm text-[#AAAAB0]">
                Business Name
              </label>
              <input
                type="text"
                name=""
                id="b-name"
                className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Maple Moose"
                disabled={!isEditing}
              />
            </div>
          </div>
          
          <div className="mt-4 flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 w-full md:w-auto">
              <label htmlFor="b-type" className="text-sm text-[#AAAAB0]">
                Business type / industry
              </label>
              <input
                type="text"
                name=""
                id="b-type"
                className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[#AAAAB0] placeholder:text-sm"
                placeholder="Food & Beverage"
                disabled={!isEditing}
              />
            </div>
            <div className="flex-1 w-full md:w-auto">
              <label htmlFor="w-url" className="text-sm text-[#AAAAB0]">
                Website URL
              </label>
              <input
                type="text"
                name=""
                id="w-url"
                className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[#AAAAB0] placeholder:text-sm"
                placeholder="yourmail@gamil.com"
                disabled={!isEditing}
              />
            </div>
          </div>
          
          <div className="mt-4 flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1 w-full md:w-auto">
              <label htmlFor="b-phone" className="text-sm text-[#AAAAB0]">
                Contact Phone
              </label>
              <input
                type="text"
                name=""
                id="b-phone"
                className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[#AAAAB0] placeholder:text-sm"
                placeholder="+1 000-000-0000"
                disabled={!isEditing}
              />
            </div>
            <div className="flex-1 w-full md:w-auto">
              <label htmlFor="b-email" className="text-sm text-[#AAAAB0]">
                Email
              </label>
              <input
                type="text"
                name=""
                id="b-email"
                className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[#AAAAB0] placeholder:text-sm"
                placeholder="yourmail@gamil.com"
                disabled={!isEditing}
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="b-address" className="text-sm text-[#AAAAB0]">
              Primary location / address
            </label>
            <input
              type="text"
              name=""
              id="b-address"
              className="px-3 py-4 border border-[#383A3F] rounded-[8px] bg-[#2D2D2D] block w-full focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[#AAAAB0] placeholder:text-sm"
              placeholder="1605 Annafeld Parkway East #101 Billings, MT 59101"
              disabled={!isEditing}
            />
          </div>
        </div>
      </div>
      
      {/* buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
        {!isEditing ? (
          <button 
            onClick={() => setIsEditing(true)}
            className="text-base text-white font-semibold py-3 px-6 bg-[#FE5000] rounded-[8px] hover:bg-[#FE5000]/80 cursor-pointer w-full sm:w-auto"
          >
            Edit
          </button>
        ) : (
          <>
            <button 
              onClick={handleCancel}
              className="text-base text-[#909296] font-semibold py-3 px-6 bg-transparent border border-[#272725] rounded-[8px] hover:bg-[#2D2D2D] cursor-pointer w-full sm:w-auto order-2 sm:order-1"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="text-base text-white font-semibold py-3 px-6 bg-[#FE5000] rounded-[8px] hover:bg-[#FE5000]/80 cursor-pointer w-full sm:w-auto order-1 sm:order-2"
            >
              Save
            </button>
          </>
        )}
      </div>
    </div>
  );
}