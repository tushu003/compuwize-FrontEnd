import React, { useState } from "react";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import CustomModal from "@/components/reusable/CustomModal";
import SendReviewRequestContent from "@/components/reusable/SendReviewRequestContent";
 

interface SendReviewRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

 
const SendReviewRequestModal: React.FC<SendReviewRequestModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
     
  
  
      className=" max-w-[725px] rounded-2xl"
    >
      <SendReviewRequestContent isOpen={isOpen} onClose={onClose} showCloseButton />
    </CustomModal>
  );
};

export default SendReviewRequestModal;
