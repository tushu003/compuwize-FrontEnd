'use client'
import React, { useState, useEffect } from 'react'
import CustomTable from '@/components/reusable/CustomTable'
import customersData from '@/data/customersData.json'
import { CustomersColumns } from '../../columns/CustomersColumns'
import PageHeader from '@/components/reusable/PageHeader'
import SearchIcon from '@/components/Icons/ClientDashboardIcon/SearchIcon'
import CustomDropdown from '@/components/reusable/CustomDropdown'
import CustomPagination from '@/components/reusable/CustomPagination'

// Define types for customer data
interface CustomerContact {
  email?: string
  phone?: string
}

interface Customer {
  id?: number | string
  no?: number
  name?: string
  email?: string
  contact?: CustomerContact
  status?: string
  createdDate?: string
  date?: string
  startDate?: string
  [key: string]: any // For other properties
}

export default function CustomerManageHome() {
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [statusFilter, setStatusFilter] = useState<string>("")
  const [sortByFilter, setSortByFilter] = useState<string>("")
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [itemsPerPage, setItemsPerPage] = useState<number>(10)

  const rightComponent = (
    <button className="px-4 py-2 text-white text-base font-semibold border border-transparent bg-[#FE5000] rounded-[8px] hover:bg-[#E64800] transition-colors">
      Export
    </button>
  )

  // Status options for dropdown
  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "pending", label: "Pending" },
  ]

  // Status styles for the dropdown
  const statusStyles = {
    active: {
      borderColor: 'border-[#2ABA3B]',
      textColor: 'text-[#2ABA3B]',
      dotColor: 'bg-[#2ABA3B]',
      showDot: true,
    },
    inactive: {
      borderColor: 'border-[#DBA016]',
      textColor: 'text-[#DBA016]',
      dotColor: 'bg-[#DBA016]',
      showDot: true,
    },
    pending: {
      borderColor: 'border-[#7A75FF]',
      textColor: 'text-[#7A75FF]',
      dotColor: 'bg-[#7A75FF]',
      showDot: true,
    },
    all: {
      borderColor: 'border-gray-400',
      textColor: 'text-gray-400',
      dotColor: 'bg-gray-400',
      showDot: true,
    }
  }

  // Sort by options for dropdown
  const sortByOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "a_to_z", label: "A to Z" },
  ]

  // Filter customers data based on search and filters
  const filteredCustomers = (customersData as Customer[]).filter((customer: Customer) => {
    // Search filter
    const searchLower = searchQuery.toLowerCase()
    const matchesSearch = searchQuery === "" || 
      customer.name?.toLowerCase().includes(searchLower) ||
      customer.email?.toLowerCase().includes(searchLower) ||
      customer.contact?.email?.toLowerCase().includes(searchLower)

    // Status filter
    const matchesStatus = statusFilter === "" || statusFilter === "all" || 
      customer.status?.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesStatus
  })

  // Sort customers data
  const sortedCustomers = [...filteredCustomers].sort((a: Customer, b: Customer) => {
    const dateA = a.createdDate || a.date || a.startDate || "1970-01-01"
    const dateB = b.createdDate || b.date || b.startDate || "1970-01-01"
    const nameA = a.name || ""
    const nameB = b.name || ""

    switch (sortByFilter) {
      case "newest":
        return new Date(dateB).getTime() - new Date(dateA).getTime()
      case "oldest":
        return new Date(dateA).getTime() - new Date(dateB).getTime()
      case "a_to_z":
        return nameA.localeCompare(nameB)
      default:
        return 0
    }
  })

  // Pagination calculations
  const totalItems = sortedCustomers.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const hasNextPage = currentPage < totalPages
  const hasPrevPage = currentPage > 1

  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedData = sortedCustomers.slice(startIndex, endIndex)

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [statusFilter, sortByFilter, searchQuery])

  return (
    <div>
      <PageHeader 
        title='Customers' 
        subtitle='Send requests, track history, and configure automatic reminders' 
        rightComponent={rightComponent} 
        className='items-center' 
      />
      
      {/* Search and Filters Section */}
      <div className="mt-6 mb-4">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          {/* Search Input */}
          <div className="w-full lg:w-[400px] relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-3 py-2.5 border border-[#383A3F] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent hover:border-gray-400 transition-colors bg-[#1A1A1A] text-white text-sm"
            />
          </div>

          {/* Dropdowns */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="w-full sm:w-[180px]">
              <CustomDropdown
                options={statusOptions}
                value={statusFilter}
                onChange={setStatusFilter}
                variant="status"
                statusStyles={statusStyles}
                placeholder="All Status"
                className="px-3 py-2.5 text-sm"
              />
            </div>
            <div className="w-full sm:w-[180px]">
              <CustomDropdown
                options={sortByOptions}
                value={sortByFilter}
                onChange={setSortByFilter}
                variant="sortby"
                placeholder="Sort By"
                className="px-3 py-2.5 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="   overflow-hidden">
        <CustomTable 
          columns={CustomersColumns} 
          data={paginatedData}  
          headerStyles={{
            backgroundColor: '#202020',
          }}
          hasWrapperBorder={true}
          wrapperBorderColor='#272725'
          cellBorderColor='#272725'
        />

        {/* Pagination */}
       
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