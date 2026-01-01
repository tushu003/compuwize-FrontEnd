import React from "react";
 
import Image from "next/image";
import profileImg from '@/public/images/client-home/Frame.png'
 
import reviewsbgImg from '@/public/images/client-home/reviews-bg.png'
import ClockIcon from "@/components/Icons/ClientDashboardIcon/Home/ClockIcon";
import StarRating from "@/components/reusable/Rating";
import MessageCrossIcon from "@/components/Icons/ClientDashboardIcon/Home/MessageCrossIcon";

// Mock data interface
interface ReviewItem {
  id: string;
  customerName: string;
  profileImage: string;
  comment: string;
  timestamp: string;
  rating: number;
  aiReplyStatus: "pending" | "sent";
}

// Mock data
const mockReviews: ReviewItem[] = [
  {
    id: "1",
    customerName: "Jennifer Lee",
    profileImage: "/images/client-home/Frame.png",
    comment: "Outstanding! From start to finish, everything was perfect. The attention to detail was impressive.",
    timestamp: "Jan 15, 4:30 PM",
    rating: 3.4,
    aiReplyStatus: "pending"
  },
  {
    id: "2",
    customerName: "Mike Johnson",
    profileImage: "/images/client-home/Frame.png",
    comment: "Great service and excellent customer support. Will definitely recommend to others!",
    timestamp: "Jan 14, 2:15 PM",
    rating: 4.8,
    aiReplyStatus: "sent"
  },
  {
    id: "3",
    customerName: "Sarah Wilson",
    profileImage: "/images/client-home/Frame.png",
    comment: "The product quality exceeded my expectations. Very happy with my purchase.",
    timestamp: "Jan 13, 11:45 AM",
    rating: 2.5,
    aiReplyStatus: "pending"
  },
  {
    id: "4",
    customerName: "David Brown",
    profileImage: "/images/client-home/Frame.png",
    comment: "Fast delivery and good communication. The item arrived in perfect condition.",
    timestamp: "Jan 12, 3:20 PM",
    rating: 5.0,
    aiReplyStatus: "sent"
  },
  {
    id: "5",
    customerName: "Emily Davis",
    profileImage: "/images/client-home/Frame.png",
    comment: "Amazing experience from start to finish. Highly recommended!",
    timestamp: "Jan 11, 10:30 AM",
    rating: 4.2,
    aiReplyStatus: "pending"
  },
  {
    id: "6",
    customerName: "Alex Rodriguez",
    profileImage: "/images/client-home/Frame.png",
    comment: "Good quality product and fast shipping. Will buy again.",
    timestamp: "Jan 10, 4:15 PM",
    rating: 3.8,
    aiReplyStatus: "sent"
  }
];

// Status color mapping
const statusColors = {
  pending: {
    bg: "bg-[#FBB9001A]",
    text: "text-[#FBBD00]"
  },
  sent: {
    bg: "bg-[#36B22F1A]",
    text: "text-[#36B22F]"
  }
};

export default function Reviews() {
  // Use empty array to see "no data" message: const reviews: ReviewItem[] = [];
  const reviews: ReviewItem[] = mockReviews;

  return (
    <div>
      <h2 className="text-lg text-[#C1C2C5] font-semibold">
        Recent Reviews
      </h2>
      
      {/* Recent reviews list with fixed height and scroll */}
      <div className="mt-4">
        {reviews.length > 0 ? (
          <div className="h-[400px] overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {reviews.map((review) => (
              <div 
                key={review.id} 
                className="relative flex flex-col lg:flex-row lg:justify-between p-4 bg-[#232323] rounded-[12px] border border-[#383A3F]"
              >
                {/* Background Image */}
                <Image 
                  src={reviewsbgImg} 
                  alt='reviews bg' 
                  className="absolute top-0 right-0 opacity-50 lg:opacity-100"
                />
                
                {/* Left Section - Customer Info & Comment */}
                <div className="relative z-10 lg:flex-1 lg:pr-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Image 
                      src={profileImg} 
                      alt="profile img" 
                      width={32} 
                      height={32} 
                      className="w-8 h-8"
                    />
                    <h2 className="text-lg text-[#C1C2C5] font-semibold">
                      {review.customerName}
                    </h2>
                  </div>
                  
                  <p className="text-[#909296] text-sm mb-3 line-clamp-3 lg:line-clamp-2">
                    {review.comment}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <ClockIcon />
                    <p className="text-[#909296] text-sm">{review.timestamp}</p>
                  </div>
                </div>

                {/* Right Section - Rating & Status */}
                <div className="relative z-10 flex flex-row justify-between items-center lg:flex-col lg:justify-between lg:items-end mt-4 lg:mt-0 lg:pl-4">
                  <div className="lg:mb-4">
                    <StarRating rating={review.rating} starSize={16} />
                  </div>
                  
                  <div className={`${statusColors[review.aiReplyStatus].bg} ${statusColors[review.aiReplyStatus].text} py-1 px-3 rounded-full text-sm font-medium capitalize`}>
                    AI Reply: {review.aiReplyStatus}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No data found message */
          <div className="flex flex-col items-center justify-center bg-[#232323] py-11 rounded-[12px] h-[400px]">
            <MessageCrossIcon />
            <h3 className="text-lg text-[#C1C2C5] font-semibold text-center mt-3 mb-1">
              No Reviews yet..
            </h3>
            <p className="text-lg text-[#909296] text-center">
              Add your business accounts to receive reviews
            </p>
          </div>
        )}
      </div>
    </div>
  );
}