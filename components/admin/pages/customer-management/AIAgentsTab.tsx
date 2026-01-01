import React, { useState, useEffect } from "react";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import Image from "next/image";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";
import CustomTable from "@/components/reusable/CustomTable";
import agentData from '@/data/agentData.json';
import { AgentColumn } from "../../columns/AgentColumn";
import CustomPagination from "@/components/reusable/CustomPagination";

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

const ITEMS_PER_PAGE = 5; // Default items per page

export default function AIAgentsTab() {
  const [sort, setSort] = useState("");
  const [platform, setPlatform] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(ITEMS_PER_PAGE);
  const [filteredData, setFilteredData] = useState(agentData);

  // Filter data based on search query
  useEffect(() => {
    let filtered = agentData;
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.agentName.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.reviewSource.toLowerCase().includes(query) ||
        item.reviewType.toLowerCase().includes(query)
      );
    }
    
    // Apply platform filter
    if (platform && platform !== "both") {
      filtered = filtered.filter(item => item.reviewSource === platform);
    }
    
    // Apply sort filter
    if (sort) {
      filtered = [...filtered].sort((a, b) => {
        switch (sort) {
          case "oldest first":
            return new Date(a.dateUpdated).getTime() - new Date(b.dateUpdated).getTime();
          case "newest first":
            return new Date(b.dateUpdated).getTime() - new Date(a.dateUpdated).getTime();
          case "a to Z":
            return a.agentName.localeCompare(b.agentName);
          default:
            return 0;
        }
      });
    }
    
    setFilteredData(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchQuery, platform, sort]);

  // Calculate pagination values
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;
  
  // Get data for current page
  const getPaginatedData = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
  };

  return (
    <div>
      <div className="p-6 relative border border-[#272725] rounded-t-2xl  ">
        <Image
          src={reviewbgImg}
          alt="review-image"
          className="absolute top-0 left-0"
        />
        <h2 className="text-[#C1C2C5] text-xl font-semibold">
          Total Al Agents: {filteredData.length}
        </h2>
      </div>
      
      <div className=" py-4 px-2 border-x border-[#272725]">
        <div className=" flex justify-between items-center ">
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
          <div className=" flex items-center gap-4 max-w-[455px] w-full">
            <div className=" flex-1">
              <CustomDropdown
                options={platformOption}
                value={platform}
                onChange={setPlatform}
                variant="sortby"
                placeholder="All Platform"
                className="px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base "
              />
            </div>
            <div className=" flex-1">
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

      <CustomTable 
        data={getPaginatedData()} 
        columns={AgentColumn}  
        hasWrapperBorder={true}
        wrapperBorderColor="#272725"
        headerStyles={{
          backgroundColor: "#202020",
        }}
        cellBorderColor="#272725"
        borderColor="#272725"
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
      />

      {/* Custom Pagination */}
      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        hasNextPage={hasNextPage}
        hasPrevPage={hasPrevPage}
        onPageChange={handlePageChange}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={handleItemsPerPageChange}
        itemsPerPageOptions={[2,5, 10, 15, 20, 25]}
        showItemsPerPage={true}
        showingLabel="Showing"
        resultsLabel="AI agents"
      />
    </div>
  );
}