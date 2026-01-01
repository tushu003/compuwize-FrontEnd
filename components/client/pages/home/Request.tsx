import React from "react";
 
import Image from "next/image";
import actionbg from '@/public/images/client-home/quick-action-bg.png'
import FbIcon from "@/components/Icons/ClientDashboardIcon/Home/FbIcon";
import GoogleIcon from "@/components/Icons/ClientDashboardIcon/Home/GoogleIcon";
import MessageCrossIcon from "@/components/Icons/ClientDashboardIcon/Home/MessageCrossIcon";
import MessageIcon from "@/components/Icons/ClientDashboardIcon/Home/MessageIcon";
import ClockIcon from "@/components/Icons/ClientDashboardIcon/Home/ClockIcon";

// Mock data interface
interface RequestItem {
  id: string;
  customerName: string;
  initial: string;
  platform: "google" | "facebook";
  requestType: "both" | "text" | "rating";
  timestamp: string;
  status: "sent" | "pending" | "reminded";
}

// Mock data
const mockRequests: RequestItem[] = [
  {
    id: "1",
    customerName: "Sarah Johnson",
    initial: "S",
    platform: "google",
    requestType: "both",
    timestamp: "Jan 15, 4:30 PM",
    status: "sent"
  },
  {
    id: "2",
    customerName: "Mike Chen",
    initial: "M",
    platform: "facebook",
    requestType: "text",
    timestamp: "Jan 14, 2:15 PM",
    status: "pending"
  },
  {
    id: "3",
    customerName: "Emily Davis",
    initial: "E",
    platform: "google",
    requestType: "rating",
    timestamp: "Jan 13, 11:45 AM",
    status: "reminded"
  },
  {
    id: "4",
    customerName: "Alex Rodriguez",
    initial: "A",
    platform: "facebook",
    requestType: "both",
    timestamp: "Jan 12, 3:20 PM",
    status: "sent"
  },
  {
    id: "5",
    customerName: "John Smith",
    initial: "J",
    platform: "google",
    requestType: "rating",
    timestamp: "Jan 11, 9:15 AM",
    status: "pending"
  },
  {
    id: "6",
    customerName: "Lisa Wang",
    initial: "L",
    platform: "facebook",
    requestType: "text",
    timestamp: "Jan 10, 5:45 PM",
    status: "reminded"
  }
];

// Status color mapping
const statusColors = {
  sent: {
    bg: "bg-[#36B22F1A]",
    text: "text-[#36B22F]"
  },
  pending: {
    bg: "bg-[#FF00001A]",
    text: "text-[#F00]"
  },
  reminded: {
    bg: "bg-[#1877F21A]",
    text: "text-[#1877F2]"
  }
};

// Platform icon mapping
const PlatformIcon = ({ platform }: { platform: "google" | "facebook" }) => {
  if (platform === "facebook") {
    return <FbIcon />;
  }
  return <GoogleIcon />;
};

export default function Request() {
  // Use empty array to see "no data" message: const requests: RequestItem[] = [];
  const requests: RequestItem[] =  mockRequests;

  return (
    <div className="w-full">
      <h2 className="text-lg text-[#C1C2C5] font-semibold">
        Recent Requests
      </h2>
      
      {/* Recent requests list with fixed height and scroll */}
      <div className="mt-4 w-full">
        {requests.length > 0 ? (
          <div className="h-[400px] overflow-y-auto space-y-4 pr-2 custom-scrollbar w-full">
            {requests.map((request) => (
              <div key={request.id} className="relative flex items-center gap-3 rounded-[12px] bg-[#232323] p-3 w-full min-w-0">
                   <Image src={actionbg} alt=" action bg" className=" absolute top-0 right-2" />
                {/* Customer initial avatar */}
                <div className="text-[32px] text-[#C1C2C5] font-bold px-5 py-2 rounded-lg bg-[#2D2D2D] min-w-[70px] text-center shrink-0">
                  {request.initial}
                </div>
                
                {/* Request details */}
                <div className="flex items-center justify-between w-full min-w-0">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-[#C1C2C5] font-semibold text-lg truncate">
                      {request.customerName}
                    </h2>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                      <div className="flex items-center gap-2 shrink-0">
                        <PlatformIcon platform={request.platform} />
                        <p className="text-[#909296] text-sm capitalize truncate">
                          {request.platform}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <MessageIcon />
                        <p className="text-[#909296] text-sm capitalize truncate">
                          {request.requestType}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <ClockIcon />
                        <p className="text-[#909296] text-sm truncate">
                          {request.timestamp}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Status badge */}
                  <div className={`${statusColors[request.status].bg} ${statusColors[request.status].text} py-1 px-3 rounded-full text-sm font-medium capitalize self-start shrink-0 ml-2`}>
                    {request.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No data found message */
          <div className="flex flex-col items-center justify-center bg-[#232323] py-11 rounded-[12px]  h-[400px] w-full">
            <MessageCrossIcon />
            <h3 className="text-lg text-[#C1C2C5] font-semibold text-center mt-3 mb-1">
              No Requests yet..
            </h3>
            <p className="text-lg text-[#909296] text-center">
              Add your business accounts to send review requests
            </p>
          </div>
        )}
      </div>
    </div>
  );
}