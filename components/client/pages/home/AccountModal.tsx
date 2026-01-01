import React from "react";
import FacebookIcon from "../../../Icons/ClientDashboardIcon/Home/FacebookIcon";
import GoogleIconbig from "../../../Icons/ClientDashboardIcon/Home/GoogleIconbig";
import CrossIcon from "../../../Icons/ClientDashboardIcon/Home/CrossIcon";
import CustomModal from "../../../reusable/CustomModal";

interface AddAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AccountModal: React.FC<AddAccountModalProps> = ({ isOpen, onClose }) => {
  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      className=" max-w-[596px]  rounded-2xl"
    >
      {/* Header */}
      <div className="p-6 border-b border-[#272725] relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 bg-[#232321] p-2 rounded-full z-50 cursor-pointer"
        >
          <CrossIcon />
        </button>

        <h2 className="text-lg text-[#C1C2C5] font-semibold text-center">
          Connect Your Business Accounts
        </h2>
        <p className="text-sm text-[#909296] text-center max-w-[361px] mt-2 mx-auto">
          Link your Facebook and Google Business accounts to import and manage
          your customer reviews in one place.
        </p>
      </div>

      {/* Content */}
      <div className="bg-[#1D1D1D] px-6 py-8 flex flex-col sm:flex-row items-center gap-4">
        <button className="relative border border-[#383A3F] rounded-[12px] p-4 hover:border-[#FE5000] cursor-pointer w-full">
          <FacebookIcon />
          <h2 className="text-xl text-[#C1C2C5] font-bold text-start pt-2 pb-4">
            Facebook
          </h2>
          <p className="text-xs text-[#909296] text-start">
            Connect your Facebook page to manage customer <br /> reviews
            effortlessly.
          </p>
        </button>

        <button className="relative border border-[#383A3F] rounded-[12px] p-4 hover:border-[#FE5000] cursor-pointer w-full">
          <GoogleIconbig />
          <h2 className="text-xl text-[#C1C2C5] font-bold text-start pt-2 pb-4">
            Google
          </h2>
          <p className="text-xs text-[#909296] text-start">
            Connect your Google account to manage customer <br /> reviews
            effortlessly.
          </p>
        </button>
      </div>
    </CustomModal>
  );
};

export default AccountModal;
