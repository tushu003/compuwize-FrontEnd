"use client";
import React, { useState, useMemo } from "react";
import PageHeader from "@/components/reusable/PageHeader";
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import Image from "next/image";
import MessageCross from "@/components/Icons/ClientDashboardIcon/ai-agents/MessageCross";
import aiAgentbg from "@/public/images/ai-agent/Ellipse 1.png";
import MessageAgent from "@/components/Icons/ClientDashboardIcon/ai-agents/MessageAgent";
import SendAgent from "@/components/Icons/ClientDashboardIcon/ai-agents/SendAgent";
import CustomDropdown from "@/components/reusable/CustomDropdown";
import CustomTable from "@/components/reusable/CustomTable";
import CustomPagination from "@/components/reusable/CustomPagination";
import { AgentColumn } from "@/components/client/column/AgentColumn";
import agentData from "@/data/agentsData.json";

import AgentModal from "@/components/client/pages/agent/AgentModal";
import SearchIcon from "@/components/Icons/ClientDashboardIcon/SearchIcon";

const timeOptions = [
  { value: "Immediately", label: "Immediately" },
  { value: "After 6 hours", label: "After 6 hours" },
  { value: "After 24 hours", label: "After 24 hours" },
  { value: "After 48 hours", label: "After 48 hours" },
  { value: "After 72 hours", label: "After 72 hours" },
  { value: "After 96 hours", label: "After 96 hours" },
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

export default function AgentHome() {
  const [checkin, setCheckin] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [openModal, setOpenModal] = useState(false);
  const [sort, setSort] = useState("");
  const [platform, setPlatform] = useState("");

  // Calculate pagination values
  const totalItems = agentData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  // Get current page data
  const currentPageData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return agentData.slice(startIndex, endIndex);
  }, [currentPage, itemsPerPage, agentData]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const handleCreateAgent = () => {
    setOpenModal(true);
  };

  return (
    <div>
      <PageHeader
        title="Reviews AI "
        subtitle="Set up your AI Agent to automate customer replies and manage interactions effortlessly."
      />

      <div>
        <div className=" flex items-center justify-between p-6 border border-[#383A3F] mt-4 rounded-t-2xl relative">
          <Image
            src={reviewbgImg}
            alt=" bg gradient"
            className=" absolute top-0 left-0"
          />
          <h3 className=" text-lg text-[#C1C2C5] font-semibold">
            Reviews Al Agent Settings
          </h3>
          <button className=" py-3 px-6 border border-[#FE5000] bg-[#FE5000] rounded-[8px] ext-base text-white font-semibold cursor-pointer">
            Save
          </button>
        </div>
        <div className=" border-x border-b border-[#383A3F] p-6 rounded-b-2xl">
          <div className=" flex flex-col md:flex-row md:items-center gap-4 w-full">
            <div className=" p-4 flex gap-4 border border-[#383A3F] hover:border-[#FE5000] rounded-[12px] relative flex-1 ">
              <Image
                src={aiAgentbg}
                alt="ai agent bg"
                className=" absolute top-0 left-0"
              />
              <MessageCross />
              <div>
                <h2 className=" text-2xl text-[#C1C2C5] font-bold">Off</h2>
                <p className=" text-xs text-[#909296] mt-2">
                  Turn off Reviews Al to stop receiving suggestions.
                </p>
              </div>
            </div>
            <div className=" p-4 flex gap-4 border border-[#383A3F] hover:border-[#FE5000] rounded-[12px] relative flex-1">
              <Image
                src={aiAgentbg}
                alt="ai agent bg"
                className=" absolute top-0 left-0"
              />
              <MessageAgent />
              <div>
                <h2 className=" text-2xl text-[#C1C2C5] font-bold">
                  Suggestive
                </h2>
                <p className=" text-xs text-[#909296] mt-2">
                  Get AI powered reply suggestions for your reviews.
                </p>
              </div>
            </div>
            <div className=" p-4 flex gap-4 border border-[#383A3F] hover:border-[#FE5000] rounded-[12px] relative flex-1  ">
              <Image
                src={aiAgentbg}
                alt="ai agent bg"
                className=" absolute top-0 left-0"
              />
              <SendAgent />
              <div>
                <h2 className=" text-2xl text-[#C1C2C5] font-bold">
                  Auto Responses
                </h2>
                <p className=" text-xs text-[#909296] mt-2">
                  AI instantly replies to your customers automatically
                </p>
              </div>
            </div>
          </div>

          <div className=" mt-6 flex items-center gap-4">
            <div className=" flex-1">
              <label htmlFor="" className=" text-xs text-[#AAAAB0] mb-2 block">
                When to send SMS after check-in?{" "}
              </label>
              <CustomDropdown
                options={timeOptions}
                value={checkin}
                onChange={setCheckin}
                maxHeight="180px"
              />
            </div>
            <div className=" flex-1">
              <label htmlFor="" className=" text-xs text-[#AAAAB0] mb-2 block">
                Wait time before responding
              </label>
              <CustomDropdown
                options={timeOptions}
                value={checkin}
                onChange={setCheckin}
                maxHeight="180px"
              />
            </div>
          </div>
        </div>
      </div>

      <div className=" ">
        <div className=" flex items-center justify-between p-6 border border-[#383A3F] mt-4 rounded-t-2xl relative">
          <Image
            src={reviewbgImg}
            alt=" bg gradient"
            className=" absolute top-0 left-0"
          />
          <h3 className=" text-lg text-[#C1C2C5] font-semibold">
            Reviews Al Agents
          </h3>
          <button
            onClick={handleCreateAgent}
            className=" py-3 px-6 border border-[#FE5000] bg-[#FE5000] hover:bg-[#FE5000]/80 rounded-[8px] ext-base text-white font-semibold cursor-pointer"
          >
            Create Agent
          </button>
        </div>

        <div className=" flex justify-between items-center py-4 px-2 border-x border-[#272725]">
          <div className="lg:flex-1 w-full lg:max-w-[400px] relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <SearchIcon />
                      </div>
                      <input
                        type="text"
                        // value={searchQuery}
                        // onChange={(e) => setSearchQuery(e.target.value)}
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
              placeholder="All Platform"
              className="px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base"
            />

            </div>
          </div>
        </div>

        <CustomTable
          columns={AgentColumn}
          data={currentPageData}
          hasWrapperBorder={true}
          wrapperBorderColor="#272725"
          headerStyles={{
            backgroundColor: "#202020",
          }}
          cellBorderColor="#272725"
        />

        {/* Add CustomPagination component */}
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          hasNextPage={hasNextPage}
          hasPrevPage={hasPrevPage}
          onPageChange={handlePageChange}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={handleItemsPerPageChange}
          showItemsPerPage={true}
          itemsPerPageOptions={[2, 5, 10, 15, 20, 25]}
          showingLabel="Showing"
          resultsLabel="results"
        />
      </div>

      <AgentModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
}
