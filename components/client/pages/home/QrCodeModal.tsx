import React, { useState } from "react";
import Image from "next/image";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import CustomTabs, { TabItem } from "@/components/reusable/CustomTabs";
import GoogleWhite from "@/components/Icons/ClientDashboardIcon/Home/GoogleWhite";
import FacebookWhite from "@/components/Icons/ClientDashboardIcon/Home/FacebookWhite";
import CustomModal from "@/components/reusable/CustomModal";
import CrossIcon from "@/components/Icons/ClientDashboardIcon/Home/CrossIcon";
 

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Define your tab types
type PlatformTab = "google" | "facebook";

const QRCodeModal: React.FC<QRCodeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<PlatformTab>("google");

  // Specify the generic type for TabItem
  const platformTabs: TabItem<PlatformTab>[] = [
    {
      id: "google",
      label: "Google",
      icon: <GoogleWhite />,
    },
    {
      id: "facebook",
      label: "Facebook",
      icon: <FacebookWhite />,
    },
    // You can add more tabs by extending the PlatformTab type
    // type PlatformTab = "google" | "facebook" | "instagram" | "youtube";
  ];

  const tabContents: Record<PlatformTab, React.ReactNode> = {
    google: (
      <div className="text-center">
        <h3 className="text-lg font-semibold text-[#C1C2C5] mb-2">Google Reviews QR</h3>
        <p className="text-sm text-[#909296]">Scan to leave Google review</p>
      </div>
    ),
    facebook: (
      <div className="text-center">
        <h3 className="text-lg font-semibold text-[#C1C2C5] mb-2">Facebook Reviews QR</h3>
        <p className="text-sm text-[#909296]">Scan to leave Facebook review</p>
      </div>
    ),
  };

  return (
    <CustomModal 
      isOpen={isOpen} 
      onClose={onClose} 
      closeButton={false}
      className="max-w-[725px]  border border-[#272725] rounded-2xl"
    >
      <div className="bg-[#1D1D1D] mx-auto relative rounded-2xl">
    
        {/* Content Container */}
        <div className="relative z-10">
          {/* Header */}
          <div className="p-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg text-[#C1C2C5] font-semibold">
                Share the QR Code
              </h2>
              <p className="text-sm text-[#909296] mt-2">
                Invite Your Customers to Leave a Review
              </p>
            </div>
            <button 
              onClick={onClose}
              className="bg-[#232321] p-2 rounded-full cursor-pointer hover:bg-[#2D2D2D] transition-colors"
              type="button"
            >
              <CrossIcon/>
            </button>
          </div>

          {/* Content */}
          <div className="px-4">
            {/* Use CustomTabs with the generic type */}
            <CustomTabs<PlatformTab>
              tabs={platformTabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              className="mb-6"
            />

            {/* Simple QR Code Display */}
            <div className="rounded-xl p-8 mb-6 flex items-center justify-center">
              <div className="text-center">
                <span className="text-[#909296] text-sm">
                  {activeTab === "google" ? "Google" : "Facebook"}
                </span>
                {/* Display content based on active tab */}
                {tabContents[activeTab]}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="border-t border-[#272725] flex justify-end gap-3 py-5 px-6">
            <button
              type="button"
              className="px-6 py-2 bg-[#383A3F] border border-[#454545] rounded-[8px] text-[#C1C2C5] hover:bg-[#454545] transition-colors"
            >
              Download
            </button>
            <button
              type="button"
              className="px-6 py-2 bg-[#FE5000] rounded-[8px] text-white hover:bg-[#d64807] transition-colors"
            >
              Generate QR Code
            </button>
          </div>
        </div>
      </div>
    </CustomModal>
  );
};

export default QRCodeModal;