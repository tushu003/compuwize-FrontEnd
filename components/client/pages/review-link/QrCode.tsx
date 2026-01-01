import React from 'react'
import LinkIcon from '@/components/Icons/ClientDashboardIcon/review-link/LinkIcon'
import Image from 'next/image'
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import QrCodeIcon from '@/components/Icons/ClientDashboardIcon/Home/QrCodeIcon';
import QrIcon from '@/components/Icons/ClientDashboardIcon/review-link/QrIcon';

export default function QrCode() {
  return (
    <div>
     
        
        <div className="relative border    border-[#272725] p-6 rounded-2xl">
              <Image
            src={reviewbgImg}
            alt="bg image"
            className=" absolute top-0 left-0"
          />
          <h3 className=" text-sm text-[#AAAAB0]">Setup your custom link</h3>
          <div className=" border border-[#383A3F] p-3   bg-[#2D2D2D] rounded-[8px] mt-2 flex items-center gap-2">
            <LinkIcon />
            <p className=" text-sm text-[#AAAAB0]">
              https.•//search.google.com/local/writereview?placeid=ChlJeZS7VXZO€WERa9xTKbqOwxa
            </p>
          </div>
          <p className=" text-xs text-[#AAAAB0] mt-2">Your customers will provide reviews through the given link</p>
        </div>

        <div className=' bg-[#232323] h-[400px] rounded-2xl mt-5 flex items-center justify-center'>
              <div className='flex flex-col items-center justify-center '>
                <QrIcon/>
                <p className=' mt-3 text-lg text-[#909296] text-center'>Create and customize your QR code</p>
              </div>
        </div>

        <div className=' flex items-center justify-center py-5 mt-8'>
            <div className=' flex items-center gap-3.5'>
                <button className=' py-3 px-6 border border-[#383A3F] rounded-[8px] text-base text-white font-semibold'>Download</button>
                <button className=' py-3 px-6 border border-[#FE5000] bg-[#FE5000] rounded-[8px] ext-base text-white font-semibold'>Genarate new QR code</button>
            </div>
        </div>
        
      
    </div>
  )
}
