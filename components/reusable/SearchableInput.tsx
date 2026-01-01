import React, { useState, useRef, useEffect } from "react";
import DownArrowIcon from "../Icons/ClientDashboardIcon/Home/DownArrowIcon";

export interface SearchableItem {
  id: string;
  label: string;
  subLabel?: string;
  description?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  [key: string]: any;
}

interface SearchableInputProps {
  // Required props
  items: SearchableItem[];
  value: string;
  onValueChange: (value: string) => void;
  onItemSelect?: (item: SearchableItem) => void;
  
  // Optional props
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  maxResults?: number;
  maxVisibleItems?: number;
  searchKeys?: string[];
  renderItem?: (item: SearchableItem, isHighlighted: boolean) => React.ReactNode;
  noResultsMessage?: string;
  className?: string;
  inputClassName?: string;
  dropdownClassName?: string;
  showAvatar?: boolean;
}

const SearchableInput: React.FC<SearchableInputProps> = ({
  items,
  value,
  onValueChange,
  onItemSelect,
  label,
  placeholder = "Enter full name",
  disabled = false,
  maxResults = 5,
  maxVisibleItems = 3,
  searchKeys = ['label', 'email', 'phone'],
  renderItem,
  noResultsMessage = "No results found",
  className = "",
  inputClassName = "",
  dropdownClassName = "",
  showAvatar = true
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filteredItems, setFilteredItems] = useState<SearchableItem[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Filter items based on search input
  useEffect(() => {
    if (value.trim() === "") {
      setFilteredItems([]);
    } else {
      const searchTerm = value.toLowerCase();
      const filtered = items.filter(item =>
        searchKeys.some(key => 
          item[key]?.toString().toLowerCase().includes(searchTerm)
        )
      );
      setFilteredItems(filtered.slice(0, maxResults));
    }
    setHighlightedIndex(-1);
  }, [value, items, maxResults, searchKeys]);

  // Auto-open dropdown only when there are search results
  useEffect(() => {
    if (value.length > 0 && filteredItems.length > 0 && !disabled) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, [value, filteredItems.length, disabled]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || filteredItems.length === 0 || disabled) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setHighlightedIndex(prev => 
            prev < filteredItems.length - 1 ? prev + 1 : 0
          );
          break;

        case "ArrowUp":
          e.preventDefault();
          setHighlightedIndex(prev => 
            prev > 0 ? prev - 1 : filteredItems.length - 1
          );
          break;

        case "Enter":
          e.preventDefault();
          if (highlightedIndex >= 0 && highlightedIndex < filteredItems.length) {
            handleItemSelect(filteredItems[highlightedIndex]);
          }
          break;

        case "Escape":
          setIsOpen(false);
          setHighlightedIndex(-1);
          break;

        default:
          break;
      }
    };

    const inputElement = inputRef.current;
    if (inputElement) {
      inputElement.addEventListener("keydown", handleKeyDown);
      return () => inputElement.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, filteredItems, highlightedIndex, disabled]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('button');
      if (items[highlightedIndex]) {
        items[highlightedIndex].scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        });
      }
    }
  }, [highlightedIndex]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange(e.target.value);
  };

  const handleItemSelect = (item: SearchableItem) => {
    onValueChange(item.label);
    
    setTimeout(() => {
      setIsOpen(false);
      setHighlightedIndex(-1);
    }, 10);
    
    if (onItemSelect) {
      onItemSelect(item);
    }
  };

  const handleInputFocus = () => {
    if (value.length > 0 && filteredItems.length > 0 && !disabled) {
      setIsOpen(true);
    }
  };

  const handleDropdownToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!disabled) {
      setIsOpen(!isOpen);
      setHighlightedIndex(-1);
    }
  };

  const handleMouseEnter = (index: number) => {
    setHighlightedIndex(index);
  };

  const handleMouseLeave = () => {
    setHighlightedIndex(-1);
  };

  // Calculate dropdown height based on maxVisibleItems
  const getDropdownHeight = () => {
    const itemHeight = 72;
    const maxHeight = maxVisibleItems * itemHeight;
    return Math.min(maxHeight, filteredItems.length * itemHeight);
  };

  // Default avatar fallback
  const getAvatar = (item: SearchableItem) => {
    if (item.avatar) return item.avatar;
    
    const initials = item.label
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
    
    return (
      <div className="w-8 h-8 bg-[#FE5000] rounded-full flex items-center justify-center text-white text-xs font-medium">
        {initials}
      </div>
    );
  };

  // Default item renderer
  const defaultRenderItem = (item: SearchableItem, isHighlighted: boolean) => (
    <div className="flex items-start gap-3 text-left w-full">
      {showAvatar && (
        <div className="flex-shrink-0">
          {typeof item.avatar === 'string' ? (
            <img 
              src={item.avatar} 
              alt={item.label}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            getAvatar(item)
          )}
        </div>
      )}
      
      <div className="flex-1 min-w-0">
        <div className={`font-medium ${isHighlighted ? 'text-white' : 'text-[#C1C2C5]'}`}>
          {item.label}
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1">
          {item.email && (
            <div className={`text-sm flex items-center gap-1 ${
              isHighlighted ? 'text-white opacity-90' : 'text-[#909296]'
            }`}>
              {item.email}
            </div>
          )}
          
          {item.phone && (
            <div className={`text-sm flex items-center gap-1 ${
              isHighlighted ? 'text-white opacity-90' : 'text-[#909296]'
            }`}>
              {item.phone}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderItemContent = renderItem || defaultRenderItem;

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {label && (
        <label
          htmlFor="searchable-input"
          className="block text-[#C1C2C5] text-sm font-medium  "
        >
          {label}
        </label>
      )}
      
      {/* Input  */}
      <div className="relative z-40 mt-2">
        <input
          ref={inputRef}
          id="searchable-input"
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full bg-[#2D2D2D] border rounded-[8px] px-4 py-3 text-[#C1C2C5] placeholder-[#909296] focus:outline-none transition-all pr-12 ${inputClassName} ${
            disabled 
              ? 'opacity-50 cursor-not-allowed border-[#383A3F]' 
              : `border-[#383A3F] focus:border-[#FE5000] hover:border-[#FE5000] ${
                  isOpen ? "shadow-[-6px_8px_14px_0_rgba(0,0,0,0.36)]" : ""
                }`
          }`}
          autoComplete="off"
        />
        
        {/* DownArrowIcon Button - Right Side */}
        <button
          type="button"
          onClick={handleDropdownToggle}
          disabled={disabled}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer disabled:cursor-not-allowed"
        >
          <DownArrowIcon 
            className={`transition-all duration-200 ease-in-out ${
              isOpen ? 'rotate-180' : ''
            }`}
            strokeColor={isOpen ? "#FE5000" : "#AAAAB0"}
          />
        </button>
      </div>

      {/* Dropdown Menu   */}
      {isOpen && filteredItems.length > 0 && !disabled && (
        <div 
          ref={listRef}
          className={`absolute z-30 w-full -mt-2.5 top-full bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] overflow-hidden shadow-[-6px_8px_14px_0_rgba(0,0,0,0.36)] custom-scrollbar ${dropdownClassName}`}
          style={{ 
            height: filteredItems.length > maxVisibleItems ? `${getDropdownHeight()}px` : 'auto',
            overflowY: filteredItems.length > maxVisibleItems ? 'auto' : 'hidden'
          }}
        >
          <div className="pt-5  "> {/* Added top padding to push content down */}
            {filteredItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleItemSelect(item);
                }}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
                className={`w-full px-4 py-3 text-left transition-all cursor-pointer flex items-center gap-2 ${
                  index === highlightedIndex 
                    ? "bg-[#FE5000] text-white" 
                    : "text-[#C1C2C5] hover:bg-[#383A3F]"
                }`}
              >
                {renderItemContent(item, index === highlightedIndex)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* No Results Message - Also behind the input */}
      {isOpen && value.length > 0 && filteredItems.length === 0 && !disabled && (
        <div 
          className={`absolute z-30 w-full -mt-2.5 top-full bg-[#2D2D2D] border border-[#383A3F] rounded-[8px] overflow-hidden shadow-[-6px_8px_14px_0_rgba(0,0,0,0.36)] ${dropdownClassName}`}
        >
          <div className="pt-10 pb-6 px-4 text-center"> {/* Added top padding */}
            <div className="text-[#909296] text-sm">{noResultsMessage}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchableInput;