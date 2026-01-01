import SendModalBothIcon from '@/components/Icons/ClientDashboardIcon/Home/SendModalBothIcon';
import SendModalEmailIcon from '@/components/Icons/ClientDashboardIcon/Home/SendModalEmailIcon';
import SendModalMessageIcon from '@/components/Icons/ClientDashboardIcon/Home/SendModalMessageIcon';
import CustomDropdown from '@/components/reusable/CustomDropdown'
import CustomModal from '@/components/reusable/CustomModal'
import React, { useState } from 'react'


const languageOption = [
  { value: "Static : English", label: "Static : English" },
  { value: "Static : French", label: "Static : French" },
  {
    value: "Dynamic : Automatically match customer’s language",
    label: "Dynamic : Automatically match customer’s language",
  },
];

const methodOptions = [
  { value: "SMS", label: "SMS", icon: SendModalMessageIcon },
  { value: "Email", label: "Email", icon: SendModalEmailIcon },
  { value: "Both", label: "Both", icon: SendModalBothIcon },
];

const reviewOption = [
  { value: "5 stars ", label: "5 stars " },
  { value: "4 stars or above", label: "4 stars or above" },
  { value: "3 stars or above", label: "3 stars or above" },
  { value: "2 stars or above", label: "2 stars or above" },
  { value: "4 stars or below", label: "4 stars or below" },
  { value: "2 stars or below", label: "2 stars or below" },
  { value: "All reviews", label: "All reviews" },
];

export default function AgentModal({openModal,setOpenModal}) {
    const [language, setLanguage] = useState("");
    const [method, setMethod] = useState("");
    const [review, setReview] = useState("");


  return (
    <div>
         <CustomModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title="Al Agent"
        closeButton={true}
        className="max-w-[800px] rounded-2xl"
      >
        <div className=" p-6 space-y-4">
          <div>
            <label htmlFor="agent" className=" block mb-2">
              Agent Name
            </label>
            <input
              type="text"
              name=""
              id="agent"
              className=" border border-[#383A3F] w-full bg-[#2D2D2D] py-4 px-3 rounded-[8px]"
              placeholder=" Enter full name"
            />
          </div>
          <div>
            <label htmlFor="agent" className=" block mb-2">
              Select the language Of the Agent
            </label>
            <div className=" bg-[#2D2D2D] py-2.5 px-3 rounded-[8px] border border-[#383A3F]">
              <textarea
                name=""
                id=""
                className=" w-full h-[80px] outline-0 "
                placeholder="Your task is to assist users efficiently and naturally, understand their intent, provide accurate and concise responses, and adapt your tone based on the context (professional, friendly, or informative). "
              ></textarea>
            </div>
          </div>
          {/* language dropdown */}
          <div>
            <label htmlFor="agent" className="block mb-2">
              Select the language Of the Agent
            </label>
            <div className="p-2 rounded-[8px] border border-[#383A3F] flex items-center gap-3">
              <div className="flex-1/3">
                <CustomDropdown
                  options={languageOption}
                  value={language}
                  onChange={setLanguage}
                  variant="split"
                  parentZIndex="z-70"
                  menuZIndex="z-60"
                  className="py-2 px-3"
                />
              </div>
              <p className="flex-2/3 text-[#C1C2C5] px-3">
                {language || "Select a language to see it here"}
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="" className="block mb-2 ">
              Method
            </label>
            <CustomDropdown
              options={methodOptions}
              value={method}
              onChange={setMethod}
              parentZIndex="z-50"
              menuZIndex="z-40"
            />
          </div>
          <div>
            <label htmlFor="" className="block mb-2 ">
              Review Type
            </label>
            <CustomDropdown
              options={reviewOption}
              value={review}
              onChange={setReview}
              maxHeight="150px"
            />
          </div>
        </div>
        <div className=" flex items-center gap-3.5 justify-end px-6 py-5 border-t border-[#272725]">
          <button className="text-white text-base font-semibold py-3 px-6 border border-[#383A3F] rounded-[8px] cursor-pointer">
            Cancel
          </button>
          <button className="text-white text-base font-semibold py-3 px-6 border border-[#FE5000] bg-[#FE5000] hover:bg-[#FE5000]/80  rounded-[8px] cursor-pointer">
            Save
          </button>
        </div>
      </CustomModal>
    </div>
  )
}
