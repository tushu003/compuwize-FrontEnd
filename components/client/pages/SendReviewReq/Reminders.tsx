import { Switch } from "@/components/ui/switch";
import React, { useState } from "react";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import Image from "next/image";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import WarningIcon from "@/components/Icons/ClientDashboardIcon/send-request/WarningIcon";

export default function Reminders() {
  
  const [days, setDays] = useState("");
  const [reminders, setReminders] = useState("");

  const [reminderOn, setReminderOn] = useState(false);
  const [autoReminder,setAutoReminder] = useState(false)

  const daysOption = [
    { value: "24 Hours", label: "24 Hours" },
    { value: "3 days", label: "3 Days" },
    { value: "5 days", label: "5 Days" },
  ];
  const remindersOptions = [
    { value: "5 remainders", label: "5 Reminders" },
    { value: "10 remainders", label: "10 Reminders" },
    { value: "15 reminders", label: "15 Reminders" },
  ];

 const remindersList =[
  'First reminder sent after 3 days',
  'Maximum of 5 reminders per customer',
  'Reminders stop once customer leaves a review',
  'Fully automated no action needed'
 ]

  const handleReminderChange = (checked: boolean) => {
    setReminderOn(checked);
  };

  return (
    <div className="">
      <div
        className={`border border-[#272725]  ${
          reminderOn ? "rounded-t-2xl " : "rounded-2xl"
        } p-6 relative`}
      >
        <Image
          src={reviewbgImg}
          alt="reminders bg"
          className=" absolute top-0 left-0"
        />
        <div className="flex  items-center justify-between">
          <div className="flex-1">
            <h2 className="text-lg text-[#C1C2C5] font-semibold">
              Reminder Settings
            </h2>
            <p className="text-sm text-[#909296] mt-2">
              Automatically send reminders to customers who haven't left a
              review
            </p>
          </div>

          <Switch
            checked={reminderOn}
            onCheckedChange={handleReminderChange}
            className="ml-4"
          />
        </div>
      </div>

      {/* Conditionally render the second switch container */}
      {reminderOn && (
        <div>
        <div className={`p-6 border-x border-b border-[#272725] ${!autoReminder && ' rounded-b-2xl'} `}>
          <div className=" flex flex-col md:flex-row md:items-center gap-4 mb-4">
            <div className=" flex-1">
              <label htmlFor="" className=" block mb-2 text-sm text-[#AAAAB0]">
                Days Before First Reminder{" "}
              </label>
              <CustomDropdown
                value={days}
                onChange={setDays}
                options={daysOption}
              />
              <p className=" text-xs text-[#AAAAB0] mt-1">
                Time to wait before sending the first reminder
              </p>
            </div>
            <div className=" flex-1">
              <label htmlFor="" className=" block mb-2 text-sm text-[#AAAAB0]">
                Maximum Reminders
              </label>
              <CustomDropdown
                value={reminders}
                onChange={setReminders}
                options={remindersOptions}
              />
              <p className=" text-xs text-[#AAAAB0] mt-1">
                Total number Of reminders to send per customer
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between p-6 border border-[#272725] rounded-2xl relative">
            <Image
              src={reviewbgImg}
              alt="reminders bg"
              className=" absolute top-0 left-0"
            />
            <div className="flex-1">
              <h2 className="text-lg text-[#C1C2C5] font-semibold">
                Fully Automated Reminders
              </h2>
              <p className="text-sm text-[#909296] mt-2">
                Send reminders automatically without manual approval
              </p>
            </div>

            <Switch
              checked={autoReminder}
              onCheckedChange={(checked) => setAutoReminder(checked)}
              className="ml-4"
            />
          </div>
          <div className=" border border-[#FE5000] py-5 px-3  rounded-[8px] mt-4 bg-[#F2680C0D]">
            <div className=" flex items-center gap-2.5">
              <WarningIcon />
              <h3 className=" text-base text-white font-medium">
                How Reminders Work
              </h3>
            </div>
            {/* ===================== */}
            <ul className=" block ml-6 text-sm mt-4">
              {
                autoReminder 
                ?
                <>
                  {remindersList.map((remainder, index) => (
                <li className="  list-disc" key={index}>
                  {remainder}
                </li>
              ))}

                </>
                :
                <li className="  list-disc" >
                   Manual approval required for each reminder
                </li>
              }
            
            </ul>
          </div>

          
        </div>

        <div className=" border-x border-b border-[#272725]  p-6 flex justify-end rounded-b-2xl">
          <button className=" px-4 py-3 bg-[#FE5000] rounded-[8px] text-white text-base font-semibold cursor-pointer hover:bg-[#FE5000]/80">
          Save Settings

          </button>
        </div>

        </div>
      )}
    </div>
  );
}
