"use client";
import React, { useState } from "react";
import CustomTable from "@/components/reusable/CustomTable";
import PageHeader from "@/components/reusable/PageHeader";
import templatesData from "@/data/messageTemplates.json";
import { MessageColumn } from "@/components/client/column/MessageTemplateColumn";
import CustomModal from "@/components/reusable/CustomModal";
import CustomDropdown from "@/components/reusable/CustomDropdown";

export default function page() {
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "default", label: "Default" },
  ];

  // CORRECTED: Use the same colors as in your CustomDropdown builtInStyles
  const statusStyles = {
    active: {  
      borderColor: 'border-[#2ABA3B]',  // Green for active (as in builtInStyles)
      textColor: 'text-[#2ABA3B]',
      dotColor: 'bg-[#2ABA3B]',
    },
    inactive: {  
      borderColor: 'border-[#EB3D4D]',  // Red for inactive (as in builtInStyles)
      textColor: 'text-[#EB3D4D]',
      dotColor: 'bg-[#EB3D4D]',
    },
    default: {  
      borderColor: 'border-[#7A75FF]',  // Purple for default
      textColor: 'text-[#7A75FF]',
      dotColor: 'bg-[#7A75FF]',
    },
  };

  // OR you can use the built-in styles directly (no need for statusStyles prop):
  // const statusStyles = {}; // Empty object to use built-in styles from CustomDropdown

  const handleCreateTemp = () => {
    setOpenModal(true);
  };

  const headerRightComponent = (
    <button
      onClick={handleCreateTemp}
      className="text-base text-[#fff] bg-[#FE5000] rounded-[8px] cursor-pointer font-semibold py-2.5 px-4"
    >
      Create New
    </button>
  );

  return (
    <div>
      <CustomModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        className="max-w-[725px] rounded-2xl"
        closeButton={true}
        title="SMS Template"
        subTitle="Personalize the automated review request message for your customers"
      >
        <div className="p-6 space-y-4 border-b border-[#272725]">
          <div>
            <label
              htmlFor="name"
              className="block text-sm text-[#AAAAB0] mb-2"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] px-4 py-3 text-[#C1C2C5] focus:outline-none focus:border-[#FE5000] transition-colors"
              placeholder="Template name"
            />
          </div>

          <div>
            <label className="block text-sm text-[#AAAAB0] mb-2">Status</label>
            <CustomDropdown
              options={statusOptions}
              value={status}
              onChange={setStatus}
              variant="status"
              placeholder="Set Status"
              statusStyles={statusStyles} // Pass the corrected styles
              defaultStatusStyle={{  // Add this for unknown statuses
                borderColor: 'border-gray-400',
                textColor: 'text-gray-400',
                dotColor: 'bg-gray-400',
                showDot: true,
              }}
              showTickMark={false}
              menuZIndex="z-[100]"
              parentZIndex="z-[99]"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-sm text-[#AAAAB0]">
              Message
            </label>
            <textarea
              name=""
              id="message"
              className="w-full bg-[#2D2D2D] rounded-[8px] px-3 py-2.5 placeholder:text-sm placeholder:text-[#AAAAB0] h-[150px] text-white mt-2"
              placeholder="Hello! Thank you for choosing {{location.name}}. Would you be willing to take 30 seconds to leave us a review? The link below makes it easy: {{reputation.review_link}"
            />
          </div>
        </div>
        <div className="flex justify-end py-5 px-6">
          <button className="py-2 px-4 bg-[#FE5000] rounded-[8px] text-base text-white font-semibold cursor-pointer hover:bg-[#FE5000]/80">
            Save
          </button>
        </div>
      </CustomModal>

      <PageHeader
        title="SMS Templates"
        subtitle="Customize the message sent automatically to request reviews from your customers"
        rightComponent={headerRightComponent}
        className="md:items-center"
      />

      <div className="mt-4">
        <CustomTable
          columns={MessageColumn}
          data={templatesData}
          hasWrapperBorder={false}
          headerStyles={{
            backgroundColor: "#202020",
          }}
          cellBorderColor="#272725"
        />
      </div>
    </div>
  );
}