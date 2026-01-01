"use client"

import Image from 'next/image'
import recentActivityBg from '@/public/images/client-home/recent-review-bg.png'
import StarIcon from '@/components/Icons/ClientDashboardIcon/Home/StarIcon'
import SendIcon from '@/components/Icons/ClientDashboardIcon/Home/SendIcon'
import ClockIcon from '@/components/Icons/ClientDashboardIcon/Home/ClockIcon'
 

export interface ActivityItem {
  id: string
  type: 'review' | 'request'
  title: string
  description: string
  time: string
  userName: string
  status?: 'pending' | 'completed' | 'replied' | 'no-status'
  rating?: number
  iconColor?: string
}

interface RecentActivityItemProps {
  activity: ActivityItem
}

export const RecentActivityItem = ({ activity }: RecentActivityItemProps) => {
  const { type, title, description, time, userName, status, rating } = activity

  // Determine icon and background based on type
  const isReview = type === 'review'
  
  // Icon background color
  const iconBgColor = isReview ? 'bg-[#37342a]' : 'bg-[#2e3642]'
  
  // Status handling
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          show: true,
          text: 'AI Reply: pending',
          color: 'text-[#FBBD00] bg-[#423b28]'
        }
      case 'completed':
        return {
          show: true,
          text: 'AI Reply: sent',
          color: 'text-[#36B22F] bg-[#233226]'
        }
      case 'replied':
        return {
          show: true,
          text: 'Manually replied',
          color: 'text-[#7A75FF] bg-[#2a2842]'
        }
      case 'no-status':
      default:
        return {
          show: false,
          text: '',
          color: ''
        }
    }
  }

  const statusConfig = getStatusConfig()

  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start border border-[#232323] p-4 rounded-[12px] bg-[#232323] relative min-h-[120px] sm:min-h-0">
      {/* Background image - hidden on mobile, positioned properly on desktop */}
      <Image 
        src={recentActivityBg} 
        alt="recent activity bg" 
        className="absolute top-0 right-96 hidden sm:block"
        sizes="(max-width: 640px) 0px, 100px"
      />
      
      {/* Main content - flex column on mobile, row on desktop */}
      <div className="flex items-start gap-3 flex-1 min-w-0">
        {/* Icon container */}
        <div className={`p-1.5 ${iconBgColor} rounded-[2px] flex-shrink-0 mt-0.5`}>
          {isReview ? (
            <StarIcon width={16} height={16} className="w-4 h-4" />
          ) : (
            <SendIcon width={16} height={16} fill="#7A75FF" className="w-4 h-4" />
          )}
        </div>
        
        {/* Text content */}
        <div className="flex-1 min-w-0">
          <h2 className="text-base sm:text-lg text-[#C1C2C5] font-semibold leading-tight sm:leading-normal line-clamp-1">
            {rating ? `New ${rating} star review from ${userName}` : title}
          </h2>
          <p className="text-xs sm:text-sm text-[#909296] my-2 line-clamp-2">
            {description}
          </p>
          <div className="flex items-center gap-2">
            <ClockIcon  />
            <p className="text-xs sm:text-sm text-[#909296] truncate">{time}</p>
          </div>
        </div>
      </div>
      
      {/* Status badge - conditionally shown based on status type */}
      {statusConfig.show && (
        <div className="self-start sm:self-center mt-2 sm:mt-0 sm:ml-4">
          <p className={`text-xs ${statusConfig.color} py-1.5 px-2 rounded-full whitespace-nowrap`}>
            {statusConfig.text}
          </p>
        </div>
      )}
    </div>
  )
}