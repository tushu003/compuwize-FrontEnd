import React, { useState } from "react";
import Image from "next/image";
import profileImg from "@/public/images/reviews-ai/profile.png";
import StarIcon from "@/components/Icons/ClientDashboardIcon/Home/StarIcon";
import ClockIcon from "@/components/Icons/ClientDashboardIcon/Home/ClockIcon";
import ReplyIcon from "@/components/Icons/ClientDashboardIcon/ai-reviews/ReplyIcon";
import TrashIcon from "@/components/Icons/ClientDashboardIcon/ai-reviews/TrashIcon";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";

const typeOption = [
  { value: "ai reply", label: "AI Reply" },
  { value: "manual reply", label: "Manual Reply" },
];

const platformOption = [
  { value: "facebook", label: "Facebook" },
  { value: "google", label: "Google" },
  { value: "both", label: "Both" },
];

const sortByOption = [
  { value: "oldest first", label: "Oldest first" },
  { value: "newest first", label: "Newest first" },
  { value: "a to z", label: "A to Z" },
];

const statusOptions = [
  { value: "sent", label: "AI Reply: sent" },
  { value: "pending", label: "AI Reply: pending" },
];

// Sample data for 7 reviews
const initialReviews = [
  {
    id: 1,
    name: "Jennifer Lee",
    rating: 4.8,
    status: "pending",
    statusText: "AI Reply: pending",
    time: "Jan 15, 4:30 PM",
    comment: "Outstanding! From start to finish, everything was perfect. The attention to detail was impressive.",
    platform: "google",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 3.5,
    status: "pending",
    statusText: "AI Reply: pending",
    time: "Jan 14, 2:15 PM",
    comment: "Good service but delivery was a bit late. Food was still warm though.",
    platform: "facebook",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    rating: 5.0,
    status: "pending",
    statusText: "AI Reply: pending",
    time: "Jan 13, 11:45 AM",
    comment: "Absolutely amazing experience! Will definitely come back again. Highly recommend!",
    platform: "google",
  },
  {
    id: 4,
    name: "Robert Davis",
    rating: 2.8,
    status: "pending",
    statusText: "AI Reply: pending",
    time: "Jan 12, 6:20 PM",
    comment: "The quality wasn't as expected. Could be better for the price.",
    platform: "facebook",
  },
  {
    id: 5,
    name: "Emily Wilson",
    rating: 4.2,
    status: "pending",
    statusText: "AI Reply: pending",
    time: "Jan 11, 9:10 AM",
    comment: "Friendly staff and great atmosphere. Food was delicious!",
    platform: "google",
  },
  {
    id: 6,
    name: "David Brown",
    rating: 4.9,
    status: "pending",
    statusText: "AI Reply: pending",
    time: "Jan 10, 3:45 PM",
    comment: "Best service in town! Everything exceeded my expectations.",
    platform: "both",
  },
  {
    id: 7,
    name: "Lisa Martinez",
    rating: 3.0,
    status: "pending",
    statusText: "AI Reply: pending",
    time: "Jan 9, 8:30 PM",
    comment: "Average experience. Nothing special but nothing terrible either.",
    platform: "facebook",
  },
];

export default function NotReplied() {
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState("");
  const [platform, setPlatform] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [reviews, setReviews] = useState(initialReviews);
  const [expandedReplyId, setExpandedReplyId] = useState<number | null>(null);
  const [replyTexts, setReplyTexts] = useState<{ [key: number]: string }>({});

  const handleReplyClick = (id: number) => {
    setExpandedReplyId(expandedReplyId === id ? null : id);
  };

  const handleReplyTextChange = (id: number, text: string) => {
    setReplyTexts(prev => ({
      ...prev,
      [id]: text
    }));
  };

  const handleGenerateReply = (id: number) => {
    // Mock AI-generated reply
    const generatedReply = "Thank you for your valuable feedback! We're glad to hear about your experience and appreciate you taking the time to share it with us.";
    handleReplyTextChange(id, generatedReply);
  };

  const handleSendReply = (id: number) => {
    // Update review status to "sent"
    setReviews(prev => prev.map(review => 
      review.id === id 
        ? { 
            ...review, 
            status: "sent",
            statusText: "AI Reply: sent" 
          }
        : review
    ));
    
    // Close the textarea
    setExpandedReplyId(null);
    
    // Clear the reply text
    const newReplyTexts = { ...replyTexts };
    delete newReplyTexts[id];
    setReplyTexts(newReplyTexts);
  };

  const handleDeleteReview = (id: number) => {
    setReviews(prev => prev.filter(review => review.id !== id));
    
    // Clear reply text if exists
    const newReplyTexts = { ...replyTexts };
    delete newReplyTexts[id];
    setReplyTexts(newReplyTexts);
    
    // Close if it was expanded
    if (expandedReplyId === id) {
      setExpandedReplyId(null);
    }
  };

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = searchQuery === "" || 
      review.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = status === "" || review.status === status;
    const matchesPlatform = platform === "" || review.platform === platform;
    
    return matchesSearch && matchesStatus && matchesPlatform;
  });

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-4 my-4">
        {/* Search Input */}
        <div className="lg:flex-1 w-full lg:max-w-[400px] relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <SearchIcon />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or comment..."
            className="w-full pl-10 pr-3 py-2 sm:py-3 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#1A1A1A] text-white text-sm sm:text-base"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 flex-1">
          <div className="grid grid-cols-2 sm:flex sm:flex-1 sm:grid-cols-none gap-3 sm:gap-4">
            <div className="w-full">
              <CustomDropdown
                options={typeOption}
                value={type}
                onChange={setType}
                placeholder="Reply Type"
                variant="sortby"
                className="px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base"
              />
            </div>
            <div className="w-full">
              <CustomDropdown
                options={platformOption}
                value={platform}
                onChange={setPlatform}
                variant="sortby"
                placeholder="All Platform"
                className="px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-1 sm:grid-cols-none gap-3 sm:gap-4">
            <div className="w-full">
              <CustomDropdown
                options={statusOptions}
                value={status}
                onChange={setStatus}
                variant="status"
                placeholder="Select Status"
                statusStyles={{
                  sent: {
                    customClass:
                      "text-[#36B22F] bg-[#2d3b2e] py-0.5 px-2 rounded-full text-sm",
                  },
                  pending: {
                    customClass:
                      "text-[#FBBD00] bg-[#453c2c] py-0.5 px-2 rounded-full text-sm",
                  },
                }}
                className="px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base"
              />
            </div>
            <div className="w-full">
              <CustomDropdown
                options={sortByOption}
                value={sort}
                onChange={setSort}
                variant="sortby"
                placeholder="Sort by"
                className="px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#232323] p-4 border border-[#383A3F] mt-4 rounded-[12px] max-h-[575px] overflow-auto custom-scrollbar">
        <h2 className="text-lg text-[#C1C2C5] font-semibold mb-4">
          Recent Reviews 
        </h2>

        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-[#232323] border border-[#383A3F] rounded-[12px] p-4"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <Image src={profileImg} alt="profile img" />
                  <div>
                    <h2 className="text-lg text-[#C1C2C5] font-semibold">
                      {review.name}
                    </h2>
                    <div className="flex items-center gap-2 mt-1">
                      <StarIcon />
                      <p className="text-[#C1C2C5]">{review.rating.toFixed(1)}</p>
                      <div className={`text-xs py-1 px-2 rounded-full ${
                        review.status === 'sent' 
                          ? 'text-[#36B22F] bg-[#2d3b2e]' 
                          : 'text-[#FBBD00] bg-[#453c2c]'
                      }`}>
                        {review.statusText}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ClockIcon />
                  <p className="text-xs text-[#909296]">{review.time}</p>
                </div>
              </div>

              <p className="text-xs text-[#909296] my-2">{review.comment}</p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => handleReplyClick(review.id)}
                  className="flex items-center gap-2.5 hover:text-white transition-colors cursor-pointer"
                >
                  <ReplyIcon />
                  <p className="text-xs text-[#909296] hover:text-white">
                     Reply
                  </p>
                </button>
                <button
                  onClick={() => handleDeleteReview(review.id)}
                  className="flex items-center gap-2.5 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <TrashIcon />
                  <p className="text-xs text-[#909296] hover:text-red-400">Delete</p>
                </button>
              </div>

              {expandedReplyId === review.id && (
                <div className="w-full bg-[#2D2D2D] px-1.5 py-2.5 rounded-[4px] mt-2 relative">
                  <textarea
                    value={replyTexts[review.id] || ""}
                    onChange={(e) => handleReplyTextChange(review.id, e.target.value)}
                    placeholder="Type your reply here..."
                    className="w-full border-none outline-none h-24 bg-transparent text-white px-2 py-1 resize-none"
                  />
                  <div className="flex items-center gap-2 absolute bottom-2.5 right-1.5 z-50">
                    <button
                      onClick={() => handleGenerateReply(review.id)}
                      className="text-xs text-white font-bold py-2 px-6 border rounded-[4px] hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      Generate
                    </button>
                    <button
                      onClick={() => handleSendReply(review.id)}
                      className="text-xs text-white font-bold py-2 px-6 border border-[#FE5000] rounded-[4px] bg-[#FE5000] hover:bg-[#e54800] transition-colors cursor-pointer"
                    >
                      Send
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-8">
            <p className="text-[#909296]">No reviews found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}