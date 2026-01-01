"use client";  

import React, { useState } from 'react'
 
import sendreqbgImg from "@/public/images/send-request/settings-bg.png";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import Image from "next/image";
import { Switch } from '../../../ui/switch';
import CustomDropdown from '../../../reusable/CustomDropdown';
import SendReviewRequestContent from '@/components/reusable/SendReviewRequestContent';

const methodOptions = [
  { value: "Immediately", label: "Immediately"},
  { value: "24 Hours", label: "24 Hours" },
  { value: "72 Hours", label: "72 Hours"  },
];

export default function SendReqSettings() {
  const [autoSendEnabled, setAutoSendEnabled] = useState(false);
  const [method, setMethod] = useState("");

  // Handle switch change
  const handleSwitchChange = (checked: boolean) => {
    setAutoSendEnabled(checked);
    
 
    if (!checked) {
      setMethod("");
    }
  };

  return (
    <div>
      <div className="border border-[#2B2D32] rounded-2xl mb-4 relative  ">
        <Image
          src={sendreqbgImg}
          alt="send req bg"
          className="absolute -top-6 left-0 pointer-events-none"
          priority
        />
        <div className="border-b border-[#383A3F] p-6">
          <h2 className="text-lg text-[#C1C2C5] font-semibold">
            Review Requests Settings
          </h2>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-lg text-[#C1C2C5] font-semibold">
                Send Review Requests Automatically
              </h2>
              <p className="text-sm text-[#909296] mt-2">
                When enabled, customers will receive a review request
                automatically—no manual work needed.
              </p>
            </div>
            
            <Switch 
              checked={autoSendEnabled}
              onCheckedChange={handleSwitchChange}
              className="ml-4"
            />
          </div>
          
          <div className='w-1/2 mt-6'>
            <p className='text-sm text-[#6A6A6E] mb-2'>
              When to send SMS after check-in? 
            </p>
            <CustomDropdown 
              options={methodOptions} 
              value={method} 
              onChange={setMethod}  
              menuZIndex='z-40' 
              parentZIndex='z-50'
              disabled={!autoSendEnabled} // Disable when switch is off
              
            />
            
           
          </div>
        </div>
      </div>
      <div className=' border border-[#272725] rounded-2xl'>

      <SendReviewRequestContent
        backgroundImage={reviewbgImg}
        backgroundImageAlt="Send review request background"
      />
      </div>
    </div>
  )
}