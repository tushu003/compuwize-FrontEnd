'use client';
import React, { useState } from "react";
import CustomDropdown from "../reusable/CustomDropdown";
import SendModalMessageIcon from "../Icons/ClientDashboardIcon/Home/SendModalMessageIcon";
import SendModalEmailIcon from "../Icons/ClientDashboardIcon/Home/SendModalEmailIcon";
import SendModalBothIcon from "../Icons/ClientDashboardIcon/Home/SendModalBothIcon";
import SearchableInput, { SearchableItem } from "../reusable/SearchableInput";
import CrossIcon from "../Icons/ClientDashboardIcon/Home/CrossIcon";
import Image, { StaticImageData } from "next/image";

interface SendReviewRequestContentProps {
  isOpen?: boolean;
  onClose?: () => void;
  showCloseButton?: boolean; // Explicit control for close button
  variant?: 'modal' | 'standalone'; // Different variants for different use cases
  backgroundImage?: StaticImageData; // Use StaticImageData for imported images
  backgroundImageAlt?: string; // Separate alt text prop
}

export const mockUsers: SearchableItem[] = [
  {
    id: "1",
    label: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 234-567-8901",
  },
  {
    id: "2",
    label: "Emily Johnson",
    email: "emily.johnson@example.com",
    phone: "+1 234-567-8902",
  },
  {
    id: "3",
    label: "Michael Brown",
    email: "michael.brown@example.com",
    phone: "+1 234-567-8903",
  },
  {
    id: "4",
    label: "Sarah Davis",
    email: "sarah.davis@example.com",
    phone: "+1 234-567-8904",
  },
  {
    id: "5",
    label: "David Wilson",
    email: "david.wilson@example.com",
    phone: "+1 234-567-8905",
  },
  {
    id: "6",
    label: "Jennifer Miller",
    email: "jennifer.miller@example.com",
    phone: "+1 234-567-8906",
  },
  {
    id: "7",
    label: "Robert Taylor",
    email: "robert.taylor@example.com",
    phone: "+1 234-567-8907",
  },
  {
    id: "8",
    label: "Lisa Anderson",
    email: "lisa.anderson@example.com",
    phone: "+1 234-567-8908",
  },
  {
    id: "9",
    label: "William Thomas",
    email: "william.thomas@example.com",
    phone: "+1 234-567-8909",
  },
  {
    id: "10",
    label: "Jessica Jackson",
    email: "jessica.jackson@example.com",
    phone: "+1 234-567-8910",
  },
  {
    id: "11",
    label: "Christopher White",
    email: "christopher.white@example.com",
    phone: "+1 234-567-8911",
  },
  {
    id: "12",
    label: "Amanda Harris",
    email: "amanda.harris@example.com",
    phone: "+1 234-567-8912",
  },
  {
    id: "13",
    label: "Daniel Martin",
    email: "daniel.martin@example.com",
    phone: "+1 234-567-8913",
  },
  {
    id: "14",
    label: "Michelle Thompson",
    email: "michelle.thompson@example.com",
    phone: "+1 234-567-8914",
  },
  {
    id: "15",
    label: "James Garcia",
    email: "james.garcia@example.com",
    phone: "+1 234-567-8915",
  },
  {
    id: "16",
    label: "Ashley Martinez",
    email: "ashley.martinez@example.com",
    phone: "+1 234-567-8916",
  },
  {
    id: "17",
    label: "Matthew Robinson",
    email: "matthew.robinson@example.com",
    phone: "+1 234-567-8917",
  },
  {
    id: "18",
    label: "Stephanie Clark",
    email: "stephanie.clark@example.com",
    phone: "+1 234-567-8918",
  },
  {
    id: "19",
    label: "Andrew Rodriguez",
    email: "andrew.rodriguez@example.com",
    phone: "+1 234-567-8919",
  },
  {
    id: "20",
    label: "Elizabeth Lewis",
    email: "elizabeth.lewis@example.com",
    phone: "+1 234-567-8920",
  },
];

const SendReviewRequestContent: React.FC<SendReviewRequestContentProps> = ({
  isOpen,
  onClose,
  showCloseButton,
  variant = 'standalone', // Default to standalone
  backgroundImage,
  backgroundImageAlt = "background image"
}) => {
  // State for form fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+1 000-000-0000");
  const [email, setEmail] = useState("youmail@gmail.com");
  const [method, setMethod] = useState("");
  const [message, setMessage] = useState(
    "[Start] Thank you for selecting [Business name]. Please go open the pages and browse to see what suits your Type or a wider website (http://projects.website.com/)."
  );

  // Dropdown options
  const methodOptions = [
    { value: "SMS", label: "SMS", icon: SendModalMessageIcon },
    { value: "Email", label: "Email", icon: SendModalEmailIcon },
    { value: "Both", label: "Both", icon: SendModalBothIcon },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, phone, email, method, message });
  };

  const handleUserSelect = (user: SearchableItem) => {
    setName(user.label);
  };

  // Determine if close button should be shown
  const shouldShowCloseButton = variant === 'modal' || showCloseButton === true;

  return (
    <div className="bg-[#1D1D1D] w-full   rounded-2xl relative">
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt={backgroundImageAlt}
          className="absolute top-0 left-0 pointer-events-none z-30"
          placeholder="blur" // Optional: for better loading
        />
      )}
      
      <div className="relative z-10">
        {/* Header */}
        <div className="p-6 border-b border-[#272725] relative flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg text-[#C1C2C5] font-semibold">
              Send Review Request
            </h2>
            <p className="text-sm text-[#909296] mt-2">
              Invite Your Customers to Leave a Review
            </p>
          </div>
          
          {/* Show close button only when explicitly needed */}
          {shouldShowCloseButton && onClose && (
            <button
              onClick={onClose}
              className="bg-[#232321] p-2 rounded-full cursor-pointer flex-shrink-0 ml-4 hover:bg-[#2D2D2D] transition-colors"
              type="button"
            >
              <CrossIcon />
            </button>
          )}
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 p-6">
            <SearchableInput
              items={mockUsers}
              value={name}
              onValueChange={setName}
              onItemSelect={handleUserSelect}
              label="Name"
              placeholder="Enter full name"
              searchKeys={["label", "email", "phone"]}
              showAvatar={true}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-[#C1C2C5] text-sm font-medium mb-2">
                  Contact Phone
                </label>
                <input
                  id="phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] px-4 py-3 text-[#C1C2C5] focus:outline-none focus:border-[#FE5000] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[#C1C2C5] text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] px-4 py-3 text-[#C1C2C5] focus:outline-none focus:border-[#FE5000] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#C1C2C5] text-sm font-medium mb-2">
                Method
              </label>
              <CustomDropdown
                options={methodOptions}
                value={method}
                onChange={setMethod}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="message" className="block text-[#C1C2C5] text-sm font-medium">
                  Message
                </label>
                <span className="text-[#909296] text-sm">Default</span>
              </div>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] px-4 py-3 text-[#C1C2C5] placeholder-[#909296] focus:outline-none focus:border-[#FE5000] transition-colors resize-none"
              />
            </div>
          </div>

          <div className="border-t border-[#272725] flex justify-end py-5 px-6">
            <input
              type="submit"
              value="Send Review"
              className="cursor-pointer py-2 px-4 bg-[#FE5000] hover:bg-[#d64807] rounded-[8px] text-base text-[#FFF] font-semi"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default SendReviewRequestContent;