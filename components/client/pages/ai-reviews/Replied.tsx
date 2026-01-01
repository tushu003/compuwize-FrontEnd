"use client";
import React, { useState } from "react";
import { MessageSquare, ChevronDown, Send, X, Plus } from "lucide-react";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import StarIcon from "@/components/Icons/ClientDashboardIcon/Home/StarIcon";
import ClockIcon from "@/components/Icons/ClientDashboardIcon/Home/ClockIcon";
import TrashIcon from "@/components/Icons/ClientDashboardIcon/ai-reviews/TrashIcon";
import ReplyIcon from "@/components/Icons/ClientDashboardIcon/ai-reviews/ReplyIcon";
import NoMessageIcon from "@/components/Icons/ClientDashboardIcon/ai-reviews/NoMessageIcon";
import Image from "next/image";
import profileImg from "@/public/images/reviews-ai/profile.png";

// Sample data for 7 reviews
const initialReviews = [
  {
    id: 1,
    name: "Jennifer Lee",
    avatar: profileImg,
    rating: 4.8,
    status: "sent",
    time: "Jan 15, 4:30 PM",
    comment:
      "Outstanding! From start to finish, everything was perfect. The attention to detail was impressive.",
    platform: "google",
    hasReplies: true,
    replies: [
      {
        id: 101,
        name: "Snap tap",
        avatar: "S",
        rating: 4.8,
        time: "Jan 15, 4:35 PM",
        comment:
          "Thank you so much for your kind words! We're thrilled to hear that everything met your expectations and that you appreciated the attention to detail. It was a pleasure working with you from start to finish, and we look forward to serving you again in the future!",
      },
    ],
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: profileImg,
    rating: 4.5,
    status: "pending",
    time: "Jan 14, 11:20 AM",
    comment:
      "Good service but the wait time was longer than expected. Staff was friendly though.",
    platform: "facebook",
    hasReplies: false,
    replies: [],
  },
  {
    id: 3,
    name: "Sarah Johnson",
    avatar: profileImg,
    rating: 5.0,
    status: "sent",
    time: "Jan 13, 3:15 PM",
    comment:
      "Absolutely amazing experience! Will definitely come back again. Highly recommended!",
    platform: "google",
    hasReplies: true,
    replies: [
      {
        id: 102,
        name: "Snap tap",
        avatar: "S",
        rating: 5.0,
        time: "Jan 13, 3:30 PM",
        comment:
          "We're delighted to hear you had an amazing experience! Thank you for your recommendation and we can't wait to welcome you back.",
      },
    ],
  },
  {
    id: 4,
    name: "David Wilson",
    avatar: profileImg,
    rating: 3.8,
    status: "pending",
    time: "Jan 12, 9:45 AM",
    comment:
      "Average experience. The product quality could be better for the price paid.",
    platform: "facebook",
    hasReplies: false,
    replies: [],
  },
  {
    id: 5,
    name: "Emma Thompson",
    avatar: profileImg,
    rating: 4.9,
    status: "sent",
    time: "Jan 11, 7:20 PM",
    comment:
      "Exceptional customer service! They went above and beyond to help me. Truly impressed.",
    platform: "google",
    hasReplies: true,
    replies: [
      {
        id: 103,
        name: "Snap tap",
        avatar: "S",
        rating: 4.9,
        time: "Jan 11, 7:45 PM",
        comment:
          "Thank you Emma! We always strive to exceed expectations. Your satisfaction is our top priority.",
      },
    ],
  },
  {
    id: 6,
    name: "Robert Garcia",
    avatar: profileImg,
    rating: 4.2,
    status: "sent",
    time: "Jan 10, 2:10 PM",
    comment: "Good value for money. Quick delivery and good packaging.",
    platform: "facebook",
    hasReplies: false,
    replies: [],
  },
  {
    id: 7,
    name: "Lisa Park",
    avatar: profileImg,
    rating: 4.7,
    status: "pending",
    time: "Jan 9, 10:05 AM",
    comment:
      "Professional team and excellent results. Very happy with the service provided.",
    platform: "google",
    hasReplies: false,
    replies: [],
  },
];

export default function Replied() {
  // State to track if business account is added
  // Change this to true to show reviews, false to show add account message
  const [hasBusinessAccount, setHasBusinessAccount] = useState(false);

  const [reviews, setReviews] = useState(initialReviews);
  const [searchQuery, setSearchQuery] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState("");
  const [platform, setPlatform] = useState("");
  const [expandedReplies, setExpandedReplies] = useState<number[]>([]);
  const [showReplyInput, setShowReplyInput] = useState<number | null>(null);
  const [showNestedReplyInput, setShowNestedReplyInput] = useState<{
    reviewId: number;
    replyId: number;
  } | null>(null);
  const [replyText, setReplyText] = useState("");
  const [nestedReplyText, setNestedReplyText] = useState("");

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
    { value: "a to Z", label: "A to Z" },
  ];

  const statusOptions = [
    { value: "sent", label: "AI Reply: sent" },
    { value: "pending", label: "AI Reply: pending" },
  ];

  // Status styles restored to original design
  const getStatusStyle = (status: string) => {
    if (status === "sent") {
      return "text-[#36B22F] bg-[#2d3b2e] py-1.5 px-2 rounded-full text-sm";
    } else if (status === "pending") {
      return "text-[#FBBD00] bg-[#453c2c] py-1.5 px-2 rounded-full text-sm";
    }
    return "";
  };

  const getStatusLabel = (status: string) => {
    return status === "sent" ? "AI Reply: sent" : "AI Reply: pending";
  };

  // Filter reviews based on search and filters
  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      searchQuery === "" ||
      review.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = status === "" || review.status === status;
    const matchesPlatform = platform === "" || review.platform === platform;

    return matchesSearch && matchesStatus && matchesPlatform;
  });

  // Sort reviews
  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sort === "newest first") {
      return new Date(b.time).getTime() - new Date(a.time).getTime();
    } else if (sort === "oldest first") {
      return new Date(a.time).getTime() - new Date(b.time).getTime();
    } else if (sort === "a to Z") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  const toggleReplyVisibility = (reviewId: number) => {
    setExpandedReplies((prev) =>
      prev.includes(reviewId)
        ? prev.filter((id) => id !== reviewId)
        : [...prev, reviewId]
    );
  };

  const handleReplySubmit = (reviewId: number) => {
    if (replyText.trim()) {
      console.log(`Replying to review ${reviewId}:`, replyText);

      // Add the new reply to the review
      const newReply = {
        id: Date.now(),
        name: "You",
        avatar: "Y",
        rating: 0,
        time: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "numeric",
        }),
        comment: replyText,
      };

      setReviews((prev) =>
        prev.map((review) =>
          review.id === reviewId
            ? {
                ...review,
                hasReplies: true,
                replies: [...review.replies, newReply],
              }
            : review
        )
      );

      setReplyText("");
      setShowReplyInput(null);
    }
  };

  const handleNestedReplySubmit = (reviewId: number, replyId: number) => {
    if (nestedReplyText.trim()) {
      console.log(
        `Replying to nested reply ${replyId} in review ${reviewId}:`,
        nestedReplyText
      );

      // In a real app, you would add this nested reply to the database
      // For now, we'll just log it and reset

      setNestedReplyText("");
      setShowNestedReplyInput(null);
    }
  };

  const handleDeleteReview = (reviewId: number) => {
    if (confirm("Are you sure you want to delete this review?")) {
      setReviews((prev) => prev.filter((review) => review.id !== reviewId));
    }
  };

  const handleDeleteReply = (reviewId: number, replyId: number) => {
    if (confirm("Are you sure you want to delete this reply?")) {
      setReviews((prev) =>
        prev.map((review) =>
          review.id === reviewId
            ? {
                ...review,
                replies: review.replies.filter((reply) => reply.id !== replyId),
                hasReplies: review.replies.length > 1,
              }
            : review
        )
      );
    }
  };

  // Empty state component
  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center text-center h-[490px] bg-[#232323] rounded-[12px]">
      <div className="w-20 h-20 bg-[#2A2A2A] rounded-full flex items-center justify-center mb-4">
        <MessageSquare className="w-10 h-10 text-gray-500" />
      </div>
      <h3 className="text-xl font-semibold text-[#C1C2C5] mb-2">
        No reviews found
      </h3>
      <p className="text-[#909296] max-w-md">
        {searchQuery || status || platform
          ? "No reviews match your current filters. Try adjusting your search or filter criteria."
          : "You haven't received any reviews yet. Reviews will appear here once customers start reviewing your business."}
      </p>
      {(searchQuery || status || platform) && (
        <button
          onClick={() => {
            setSearchQuery("");
            setStatus("");
            setPlatform("");
            setType("");
            setSort("");
          }}
          className="mt-4 px-6 py-2 bg-[#FE5000] text-white rounded-lg hover:bg-[#FE5000]/90 transition-colors"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  
  const AddBusinessAccountMessage = () => (
    <div className="flex   items-center justify-center text-center h-[490px] bg-[#232323] rounded-[12px]   ">
      <div className=" w-[500px] flex flex-col items-center justify-center">
        <NoMessageIcon />
        <h2 className=" text-lg text-[#C1C2C5] font-semibold mt-3">
          Add business accounts to manage reviews.
        </h2>
        <p className=" text-xs text-[#909296] mt-1">
          No reviews yet. Connect your Facebook and Google business accounts and
          start managing reviews, sending review requests, and automate replies
          for customer reviews.{" "}
        </p>
        <button
          onClick={() => setHasBusinessAccount(true)}
          className="px-6 py-2 bg-[#FE5000] text-white rounded-[8px] hover:bg-[#FE5000]/80 transition-colors flex items-center gap-2 text-base font-semibold mt-4 cursor-pointer"
        >
          Add account
        </button>
      </div>
    </div>
  );

  return (
    <div className="w-full">
      

      <>
        {/* Search and Filter Section (only show when business account is added) */}
        <div className="flex flex-col lg:flex-row gap-4 mb-4">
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
            {/* Mobile: 2 columns grid */}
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

            {/* Mobile: 2 columns grid */}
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

    
        <div className="border border-[#383A3F] p-4 rounded-[12px] max-h-[575px] overflow-auto custom-scrollbar bg-[#202020]">
          <h2 className="text-lg text-[#C1C2C5] font-semibold mb-4">
            Recent Reviews
          </h2>

         
          {!hasBusinessAccount ? (
            <AddBusinessAccountMessage />
          ) : sortedReviews.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="space-y-4">
              {sortedReviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-[#232323] text-gray-300 p-4 sm:p-6 font-sans rounded-lg border border-[#383A3F]"
                >
                  <div className="mb-4">
                    <div className="   ">
                      <div className="flex-1 min-w-0">
                       
                        <div className="flex justify-between items-center">
                          <div className=" flex items-center gap-2">
                        
                          <Image
                            src={review.avatar}
                            alt={review.name}
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex-shrink-0"
                          />
                          <h2 className="text-[#C1C2C5] text-lg font-semibold">
                            {review.name}
                          </h2>
                           <div className="flex items-center gap-2">
                              <StarIcon />
                              <span className="text-xs text-[#909296]">
                                {review.rating}
                              </span>
                            </div>
                             <span className={getStatusStyle(review.status)}>
                              {getStatusLabel(review.status)}
                            </span>

                          </div>

                          
                          <span className="text-xs text-gray-500 flex items-center gap-1 whitespace-nowrap">
                            <ClockIcon />
                            {review.time}
                          </span>
                        </div>

                        {/* Comment Text */}
                        <p className="text-xs text-[#909296] leading-relaxed my-2 break-words">
                          {review.comment}
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
                          <button
                            onClick={() =>
                              setShowReplyInput(
                                showReplyInput === review.id ? null : review.id
                              )
                            }
                            className="flex items-center gap-2.5 whitespace-nowrap hover:text-[#FE5000] transition-colors"
                          >
                            <ReplyIcon />
                            <span className="text-xs text-[#909296] hover:text-[#FE5000]">
                              Reply
                            </span>
                          </button>
                          <button
                            onClick={() => handleDeleteReview(review.id)}
                            className="flex items-center gap-2.5 whitespace-nowrap hover:text-red-400 transition-colors"
                          >
                            <TrashIcon />
                            <span className="text-xs text-[#909296] hover:text-red-400">
                              Delete
                            </span>
                          </button>
                        </div>

                        {/* Reply Input Box (for main comment) */}
                        {showReplyInput === review.id && (
                          <div className="mt-4 p-3 border border-[#383A3F] rounded-lg bg-[#1A1A1A]">
                            <div className="flex flex-col gap-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-[#C1C2C5] font-medium">
                                  Replying to {review.name}
                                </span>
                                <button
                                  onClick={() => setShowReplyInput(null)}
                                  className="text-gray-400 hover:text-white transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                              <textarea
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                placeholder="Type your reply here..."
                                className="w-full p-3 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent bg-[#232323] text-white text-sm min-h-[100px] resize-y"
                                rows={3}
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => setShowReplyInput(null)}
                                  className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => handleReplySubmit(review.id)}
                                  disabled={!replyText.trim()}
                                  className={`px-4 py-2 text-sm rounded-lg flex items-center gap-2 transition-colors ${
                                    replyText.trim()
                                      ? "bg-[#FE5000] text-white hover:bg-[#FE5000]/90"
                                      : "bg-gray-700 text-gray-400 cursor-not-allowed"
                                  }`}
                                >
                                  <Send className="w-4 h-4" />
                                  Send Reply
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Hide/Show Reply Toggle */}
                        {review.hasReplies && review.replies.length > 0 && (
                          <button
                            onClick={() => toggleReplyVisibility(review.id)}
                            className="flex items-center gap-1 text-xs text-[#FE5000] hover:text-[#FE5000]/80 mt-3 transition"
                          >
                            {expandedReplies.includes(review.id)
                              ? "Hide"
                              : "Show"}{" "}
                            {review.replies.length}{" "}
                            {review.replies.length === 1 ? "reply" : "replies"}
                            <ChevronDown
                              className={`w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform ${
                                expandedReplies.includes(review.id)
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Replies Section */}
                  {expandedReplies.includes(review.id) &&
                    review.replies.length > 0 && (
                      <div className="space-y-4 ml-8 sm:ml-12 relative">
                        {review.replies.map((reply, index) => (
                          <div key={reply.id} className="relative">
                            {/* L-shaped connector for first reply */}
                            {index === 0 && (
                              <div className="absolute left-0 top-0 w-4 h-4 sm:w-6 sm:h-6 border-l border-b border-gray-600 rounded-bl-lg -ml-1 sm:-ml-1 -mt-1"></div>
                            )}

                            <div className="pl-4 sm:pl-6 flex items-start gap-3">
                              {/* Reply Avatar */}
                              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xs sm:text-sm flex-shrink-0">
                                {reply.avatar}
                              </div>

                              <div className="flex-1 min-w-0">
                                {/* Reply Header - Stack on mobile */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[#C1C2C5] text-lg font-semibold">
                                      {reply.name}
                                    </span>
                                    {reply.rating > 0 && (
                                      <div className="flex items-center gap-1">
                                        <StarIcon />
                                        <span className="text-xs sm:text-sm text-gray-400">
                                          {reply.rating}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                  <span className="text-xs text-gray-500 flex items-center gap-1 whitespace-nowrap">
                                    <ClockIcon />
                                    {reply.time}
                                  </span>
                                </div>

                                {/* Reply Text */}
                                <p className="text-xs text-[#909296] leading-relaxed mb-3 break-words">
                                  {reply.comment}
                                </p>

                                {/* Reply Action Buttons */}
                                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
                                  <button
                                    onClick={() =>
                                      setShowNestedReplyInput(
                                        showNestedReplyInput?.reviewId ===
                                          review.id &&
                                          showNestedReplyInput?.replyId ===
                                            reply.id
                                          ? null
                                          : {
                                              reviewId: review.id,
                                              replyId: reply.id,
                                            }
                                      )
                                    }
                                    className="flex items-center gap-2.5 whitespace-nowrap hover:text-[#FE5000] transition-colors"
                                  >
                                    <ReplyIcon />
                                    <span className="text-xs text-[#909296] hover:text-[#FE5000]">
                                      Reply
                                    </span>
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleDeleteReply(review.id, reply.id)
                                    }
                                    className="flex items-center gap-1.5 text-gray-400 hover:text-gray-200 transition whitespace-nowrap"
                                  >
                                    <TrashIcon />
                                    <span className="text-xs text-[#909296] hover:text-red-400">
                                      Delete
                                    </span>
                                  </button>
                                </div>

                                {/* Nested Reply Input Box */}
                                {showNestedReplyInput?.reviewId === review.id &&
                                  showNestedReplyInput?.replyId ===
                                    reply.id && (
                                    <div className="mt-4 p-3 border border-[#383A3F] rounded-lg bg-[#1A1A1A]">
                                      <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-center">
                                          <span className="text-sm text-[#C1C2C5] font-medium">
                                            Replying to {reply.name}
                                          </span>
                                          <button
                                            onClick={() =>
                                              setShowNestedReplyInput(null)
                                            }
                                            className="text-gray-400 hover:text-white transition-colors"
                                          >
                                            <X className="w-4 h-4" />
                                          </button>
                                        </div>
                                        <textarea
                                          value={nestedReplyText}
                                          onChange={(e) =>
                                            setNestedReplyText(e.target.value)
                                          }
                                          placeholder="Type your reply here..."
                                          className="w-full p-3 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent bg-[#232323] text-white text-sm min-h-[100px] resize-y"
                                          rows={3}
                                        />
                                        <div className="flex justify-end gap-2">
                                          <button
                                            onClick={() =>
                                              setShowNestedReplyInput(null)
                                            }
                                            className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
                                          >
                                            Cancel
                                          </button>
                                          <button
                                            onClick={() =>
                                              handleNestedReplySubmit(
                                                review.id,
                                                reply.id
                                              )
                                            }
                                            disabled={!nestedReplyText.trim()}
                                            className={`px-4 py-2 text-sm rounded-lg flex items-center gap-2 transition-colors ${
                                              nestedReplyText.trim()
                                                ? "bg-[#FE5000] text-white hover:bg-[#FE5000]/90"
                                                : "bg-gray-700 text-gray-400 cursor-not-allowed"
                                            }`}
                                          >
                                            <Send className="w-4 h-4" />
                                            Send Reply
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>
          )}
        </div>
      </>
    </div>
  );
}
