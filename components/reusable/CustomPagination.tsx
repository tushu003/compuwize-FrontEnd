"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PaginationLeftArrow from "../Icons/ClientDashboardIcon/PaginationLeftArrow";
import PaginationRightArrow from "../Icons/ClientDashboardIcon/PaginationRightArrow";

interface CustomPaginationProps {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  onPageChange: (page: number) => void;
  show?: boolean;
  totalItems?: number;
  itemsPerPage?: number;

  // New props for items per page functionality
  onItemsPerPageChange?: (itemsPerPage: number) => void;
  itemsPerPageOptions?: number[];
  showItemsPerPage?: boolean;
  itemsPerPageLabel?: string;
 
  showingLabel?: string;
  resultsLabel?: string;
}

export default function CustomPagination({
  currentPage,
  totalPages,
  hasNextPage,
  hasPrevPage,
  onPageChange,
  show = true,
  totalItems = 0,
  itemsPerPage = 10,
  onItemsPerPageChange,
  itemsPerPageOptions = [3,5, 10, 15, 20, 25, 30, 50],
  showItemsPerPage = false,
 
  
  showingLabel = "Showing",
  resultsLabel = "results",
}: CustomPaginationProps) {
  const handlePrevious = () => {
    if (hasPrevPage) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (hasNextPage) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    onPageChange(page);
  };

  const handleItemsPerPageChange = (value: string) => {
    const newItemsPerPage = parseInt(value);
    onItemsPerPageChange?.(newItemsPerPage);
    onPageChange(1);
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    
    
    if (totalPages <= 4) {
 
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }
    
   
 
    pages.push(1);
    
    if (currentPage === 1) {
      // Page 1: 1, 2, ..., last
      pages.push(2, "ellipsis", totalPages);
    } else if (currentPage === 2) {
      // Page 2: 1, 2, 3, last
      if (totalPages === 5) {
        pages.push(2, 3, totalPages);
      } else {
        pages.push(2, 3, "ellipsis", totalPages);
      }
    } else if (currentPage === totalPages - 1) {
      // Last-1 page: 1, ..., last-1, last
      pages.push("ellipsis", totalPages - 1, totalPages);
    } else if (currentPage === totalPages) {
      // Last page: 1, ..., last-1, last
      pages.push("ellipsis", totalPages - 1, totalPages);
    } else {
      // Middle pages: 1, ..., current, ..., last
      pages.push("ellipsis", currentPage, "ellipsis", totalPages);
    }
    
    
    if (pages.length > 4) {
      // Pattern: 1, current (or nearby), ellipsis, last
      const simplifiedPages: (number | string)[] = [1];
      
      if (currentPage === 1) {
        simplifiedPages.push(2, "ellipsis", totalPages);
      } else if (currentPage === totalPages) {
        simplifiedPages.push("ellipsis", totalPages - 1, totalPages);
      } else {
        simplifiedPages.push(currentPage, "ellipsis", totalPages);
      }
      
      return simplifiedPages;
    }
    
    return pages;
  };

  // Calculate showing range
  const getShowingRange = () => {
    if (totalItems === 0) return { from: 0, to: 0 };

    const from = (currentPage - 1) * itemsPerPage + 1;
    const to = Math.min(currentPage * itemsPerPage, totalItems);

    return { from, to };
  };

  const showingRange = getShowingRange();
  const pages = getPageNumbers();

  if (!show) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between   text-[#5D5D5D] text-sm leading-[21px] rounded-b-lg select-none gap-4  border-x border-b border-[#272725] py-4 px-5">
      {/* Left side: Showing X to Y of Z results */}
      <div className="  whitespace-nowrap text-sm text-[#909296] font-medium">
        {showingLabel} <span className="font-medium">{showingRange.from}</span>{" "}
        to <span className="font-medium">{showingRange.to}</span> of{" "}
        <span className="font-medium">{totalItems}</span> {resultsLabel}
      </div>

      {/* Middle: Items per page dropdown */}
      {showItemsPerPage && onItemsPerPageChange && (
        <div className="flex items-center gap-2 border border-[#272725] rounded-[8px]">
          <p className=" p-2 border-r border-[#272725] text-[#909296] text-sm font-medium">Per page</p>
          <Select
            value={itemsPerPage.toString()}
            onValueChange={handleItemsPerPageChange}
          >
            <SelectTrigger className="  h-9 border-none   cursor-pointer">
              <SelectValue className="text-[#909296] text-sm font-medium">
                {itemsPerPage}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-white border border-gray-200 shadow-lg rounded-md">
              {itemsPerPageOptions.map((option) => (
                <SelectItem
                  key={option}
                  value={option.toString()}
                  className="text-gray-700 hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700 data-[state=checked]:bg-blue-50 data-[state=checked]:text-blue-700 px-3 py-2 cursor-pointer"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        
        </div>
      )}

      {/* Right side: Pagination */}
      <div className="select-none">
        <Pagination>
          <PaginationContent>
            {/* Previous Button */}
            <PaginationItem className="mr-2">
              <div
                onClick={handlePrevious}
                className={`w-full h-[35px] flex items-center p-1.5 cursor-pointer rounded-md border border-[#272725] ${
                  !hasPrevPage ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <PaginationLeftArrow />
              </div>
            </PaginationItem>

            {/* Page Numbers Container */}
            <div className="flex items-center border border-[#272725] rounded-md overflow-hidden divide-x divide-[#272725] mx-2">
              {/* Page Numbers */}
              {pages.map((item, index) => {
                if (item === "ellipsis") {
                  return (
                    <PaginationItem key={`ellipsis-${index}`}>
                      {/* Fixed: Wrap PaginationEllipsis in a div for styling */}
                      <div className="min-w-[35px] h-[35px] flex items-center justify-center px-2 border-0 rounded-none text-[#5D5D5D]">
                        <PaginationEllipsis />
                      </div>
                    </PaginationItem>
                  );
                }
                
                const page = item as number;
                return (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={page === currentPage}
                      className={`
                        min-w-[35px] h-[35px] flex items-center justify-center
                        border-0 rounded-none
                        transition-all duration-200
                        hover:no-underline
                        ${
                          page === currentPage
                            ? "bg-[#FE5000] text-[#fff] font-medium  "
                            : "bg-transparent text-[#5D5D5D] hover:bg-[#FE5000]"
                        }
                      `}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageClick(page);
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
            </div>

            {/* Next Button */}
            <PaginationItem className="ml-2">
              <div
                onClick={handleNext}
                className={`w-full h-[35px] flex items-center  p-1.5 cursor-pointer rounded-md border border-[#272725] ${
                  !hasNextPage ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <PaginationRightArrow />
              </div>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}