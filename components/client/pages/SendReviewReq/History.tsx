import React, { useState } from 'react'
 
import historyData from '@/data/historyData.json'
import CustomTable from '../../../reusable/CustomTable'
import { HistoryColumn } from '../../column/HistoryColumn'
import historyBg from '@/public/images/send-request/history-bg.png'
import Image from 'next/image'
import CustomDropdown from '@/components/reusable/CustomDropdown'
import CustomPagination from '@/components/reusable/CustomPagination'
import SearchIcon from '@/components/Icons/ClientDashboardIcon/SearchIcon'

export default function History() {
const [status, setStatus] = useState("");
const [sortby, setSortBy] = useState("");
const [currentPage, setCurrentPage] = useState(1);
const [itemsPerPage, setItemsPerPage] = useState(10); 


const statusOption = [
  {value:"all status",label:"All Status"},
    { value: "sent", label: "Sent" },
    { value: "reviewed", label: "Reviewed" },
    { value: "reminded", label: "Reminded" },
  ];

  const statusStyles={
    reminded: {
      borderColor: 'border-[#7A75FF]',
      textColor: 'text-[#7A75FF]',
      dotColor: 'bg-[#7A75FF]',
      showDot: true,
      
    },
    reviewed: {
      borderColor: 'border-[#2ABA3B]',
      textColor: 'text-[#2ABA3B]',
      dotColor: 'bg-[#2ABA3B]',
      showDot: true, // Hide dot for reviewed
    },
    
    sent: {
      borderColor: 'border-[#DBA016]',
      textColor: 'text-[#DBA016]',
      dotColor: 'bg-[#DBA016]',
      showDot: true, // Hide dot for reviewed
    }
  }

const sortByOption = [
    {value:"oldest first",label:"Oldest first"},
    { value: "newest first", label: "Newest first" },
    { value: "a to Z", label: "A to Z" },
  
  ];

  const totalItems = historyData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = historyData.slice(startIndex, endIndex);


  return (
    <div className=''>

      <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 border-t rounded-t-[12px] border-x border-[#272725] relative'>
  
  {/* Background Image - Keep original positioning */}
  <Image 
    src={historyBg} 
    alt='history bg' 
    className='absolute top-0 left-0 w-full h-full object-cover'
    priority
  />
  
  {/* Content Container - Same layout as desktop but stacked on mobile */}
  <div className='relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4 sm:gap-0'>
    
    {/* Text Content - Left side (same as desktop) */}
    <div className='sm:w-auto'>
      <h3 className='text-lg text-[#C1C2C5] font-semibold sm:text-lg md:text-xl'>
        Request History
      </h3>
      <p className='text-sm text-[#909296] mt-2 sm:mt-2'>
        Invite Your Customers to Leave a Review
      </p>
    </div>
    
    {/* Buttons - Right side (stack on mobile, side by side on desktop) */}
    <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto'>
      <button className='w-full sm:w-auto py-2 px-6 text-white text-base font-semibold border border-[#383A3F] rounded-[8px] hover:bg-[#383A3F] transition-colors'>
        Refresh
      </button>
      <button className='w-full sm:w-auto py-2 px-6 text-white text-base font-semibold border border-transparent bg-[#FE5000] rounded-[8px] hover:bg-[#E64800] transition-colors'>
        Export
      </button>
    </div>
    
  </div>
  
</div>

 <div className='p-4 border-x border-t border-[#272725]'>
  <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4'>
    
    {/* Search Input - Full width on mobile, left side on desktop */}
     <div className="lg:flex-1 w-full lg:max-w-[400px] relative">
               <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                 <SearchIcon />
               </div>
               <input
                 type="text"
                
                 
                 placeholder="Search by name or comment..."
                 className="w-full pl-10 pr-3 py-2 sm:py-3 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#1A1A1A] text-white text-sm sm:text-base"
               />
             </div>

    {/* Dropdowns - Stack on mobile, side by side on desktop */}
    <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto'>
      <div className='w-full sm:w-[200px] lg:w-[220px]'>
        <CustomDropdown 
          options={statusOption} 
          value={status} 
          onChange={setStatus}  
          menuZIndex='z-40' 
          parentZIndex='z-50'
          variant='status'
          placeholder='All Status'
          
        />
      </div>
      <div className='w-full sm:w-[200px] lg:w-[220px]'>
        <CustomDropdown 
          options={sortByOption} 
          value={sortby} 
          onChange={setSortBy}  
          menuZIndex='z-40' 
          parentZIndex='z-50'
          variant='sortby'
          placeholder='Sort By'
        />
      </div>
    </div>

  </div>
</div>
        <CustomTable 
        columns={HistoryColumn} 
        data={paginatedData}  
         headerStyles={{
          backgroundColor:'#202020'
         }}
         hasWrapperBorder={true}
         wrapperBorderColor='#272725'
         cellBorderColor='#272725'
         
        />
        <div className=' '>

         <CustomPagination 
          currentPage={currentPage}
          totalPages={totalPages}
          hasNextPage={hasNextPage}
          hasPrevPage={hasPrevPage}
          onPageChange={setCurrentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={setItemsPerPage}
          showItemsPerPage={true}
        
        />
        </div>
    </div>
  )
}

 