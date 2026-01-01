import React from 'react'
import LinkIcon from "@/components/Icons/ClientDashboardIcon/review-link/LinkIcon";
import Image from 'next/image';
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";

export default function ReviewLink() {
  return (
   <div>
        <div className=" relative p-6 border border-[#272725] rounded-t-2xl">
          <Image
            src={reviewbgImg}
            alt="bg image"
            className=" absolute top-0 left-0"
          />
          <h2 className=" text-lg text-[#C1C2C5] font-semibold">Review Link</h2>
        </div>
        <div className=" border-x border-b border-[#272725] p-6 ">
          <h3 className=" text-sm text-[#AAAAB0]">Setup your custom link</h3>
          <div className=" border border-[#383A3F] p-3   bg-[#2D2D2D] rounded-[8px] mt-2 flex items-center gap-2">
            <LinkIcon />
            <p className=" text-sm text-[#AAAAB0]">
              https.•//search.google.com/local/writereview?placeid=ChlJeZS7VXZO€WERa9xTKbqOwxa
            </p>
          </div>
          <p className=" text-xs text-[#AAAAB0] mt-2">Your customers will provide reviews through the given link</p>
        </div>
        <div className=" flex justify-end border-x border-b border-[#272725] rounded-b-2xl py-5 px-6">
          <div className=" flex items-center gap-3.5">
            <button className=" text-base text-white font-semibold py-2 px-6 border border-[#383A3F] rounded-[8px] cursor-pointer">Cancel</button>
            <button className=" text-base text-white font-semibold py-2 px-6   rounded-[8px] bg-[#FE5000] cursor-pointer">Save</button>
          </div>
        </div>
      </div>
  )
}
