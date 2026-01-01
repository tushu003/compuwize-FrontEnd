import React, { useState, useRef, useEffect } from "react";
import DownArrowIcon from "../Icons/ClientDashboardIcon/Home/DownArrowIcon";
import TikMark from "../Icons/ClientDashboardIcon/TikMark";

interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

type DropdownVariant = "default" | "status" | "sortby" | "split";

interface StatusStyleConfig {
  borderColor?: string;
  textColor?: string;
  dotColor?: string;
  showDot?: boolean;
  customClass?: string;
}

type StatusStyles = Record<string, StatusStyleConfig>;

interface CustomDropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  iconClassName?: string;
  menuZIndex?: string;
  parentZIndex?: string;
  disabled?: boolean;
  variant?: DropdownVariant;
  statusStyles?: StatusStyles;
  defaultStatusStyle?: StatusStyleConfig;
  showTickMark?: boolean;
  maxHeight?: string | number;
  className?: string;
}

// Status badge component - ONLY shows badge when statusStyles is provided
const StatusBadge = ({ 
  label,
  statusStyles,
  defaultStatusStyle
}: { 
  label: string;
  statusStyles?: StatusStyles;
  defaultStatusStyle?: StatusStyleConfig;
}) => {
  // If no statusStyles are provided, return plain text
  if (!statusStyles || Object.keys(statusStyles).length === 0) {
    return <span className="text-[#C1C2C5]">{label}</span>;
  }

  const lowerLabel = label.toLowerCase().trim();
  
  // Find matching status key
  let statusKey = lowerLabel;
  if (lowerLabel === 'active') statusKey = 'active';
  if (lowerLabel === 'inactive') statusKey = 'inactive';
  if (lowerLabel === 'default') statusKey = 'default';
  if (lowerLabel.includes('sent')) statusKey = 'sent';
  if (lowerLabel.includes('pending')) statusKey = 'pending';
  if (lowerLabel.includes('reviewed')) statusKey = 'reviewed';
  if (lowerLabel.includes('reminded')) statusKey = 'reminded';
  
  // Get style for this status, or use default
  const style = statusStyles[statusKey] || defaultStatusStyle;
  
  // If no style found for this status, return plain text
  if (!style) {
    return <span className="text-[#C1C2C5]">{label}</span>;
  }

  // Use customClass if provided
  if (style.customClass) {
    return (
      <div className={`${style.customClass}`}>
        {style.showDot && <span className={`w-1.5 h-1.5 rounded-full ${style.dotColor || 'bg-current'}`}></span>}
        {label}
      </div>
    );
  }

  // Apply style with fallbacks
  const borderColor = style.borderColor || 'border-gray-400';
  const textColor = style.textColor || 'text-gray-400';
  const dotColor = style.dotColor || 'bg-gray-400';
  const showDot = style.showDot !== false;

  return (
    <div className={`border ${borderColor} ${textColor} px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-2`}>
      {showDot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      )}
      {label}
    </div>
  );
};

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  iconClassName = "w-4 h-4", 
  menuZIndex = "z-10",
  parentZIndex = "z-20",
  disabled = false,
  variant = "default",
  statusStyles,
  defaultStatusStyle,
  showTickMark = true,
  maxHeight,
  className = 'px-4 py-3'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOptionClick = (optionValue: string) => {
    if (disabled) return;
    onChange(optionValue);
    setIsOpen(false);
  };

  const handleToggleDropdown = () => {
    if (disabled) return;
    setIsOpen(!isOpen);
  };

  const renderIcon = (IconComponent?: React.ComponentType<{ className?: string }>) => {
    if (!IconComponent) return null;
    return <IconComponent className={iconClassName} />;
  };

  // Render selected option based on variant
  const renderSelectedOption = () => {
    if (!selectedOption) {
      return <span className="text-[#C1C2C5]">{placeholder}</span>;
    }

    switch(variant) {
      case "status":
        return (
          <StatusBadge 
            label={selectedOption.label}
            statusStyles={statusStyles}
            defaultStatusStyle={defaultStatusStyle}
          />
        );
      case "sortby":
        return <span className="text-[#C1C2C5]">{selectedOption.label}</span>;
      case "split":
        return <span className="text-[#C1C2C5]">{selectedOption.label}</span>;
      default:
        return (
          <span className="text-[#C1C2C5]">
            {selectedOption.label}
          </span>
        );
    }
  };

  // Render dropdown option based on variant
  const renderDropdownOption = (option: DropdownOption) => {
    const isSelected = option.value === value;
    
    switch(variant) {
      case "status":
        return (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              {showTickMark && (
                <>
                  {isSelected ? (
                    <TikMark/>
                  ) : (
                    <div className="w-6"></div>
                  )}
                </>
              )}
              <StatusBadge 
                label={option.label}
                statusStyles={statusStyles}
                defaultStatusStyle={defaultStatusStyle}
              />
            </div>
          </div>
        );
        
      case "sortby":
      case "split":
        return (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              {showTickMark && isSelected && (
                <TikMark/>
              )}
              {showTickMark && !isSelected && (
                <div className="w-4"></div>
              )}
              <span className={isSelected ? "text-white text-nowrap" : "text-[#C1C2C5] "}>
                {option.label}
              </span>
            </div>
          </div>
        );
        
      default:
        return (
          <div className="flex items-center gap-2">
            {option.icon && (
              <div className="p-2.5 bg-[#383A3F] rounded-full">
                {renderIcon(option.icon)}
              </div>
            )}
            <span>{option.label}</span>
          </div>
        );
    }
  };

  const getMenuStyle = () => {
    const baseStyle = "absolute w-full top-11 left-0 bg-[#2D2D2D] border border-[#383A3F] rounded-b-[12px] border-t-0 overflow-hidden py-3 px-1";
    
    if (maxHeight) {
      return `${baseStyle} overflow-y-auto custom-scrollbar ${menuZIndex}`;
    }
    
    return `${baseStyle} ${menuZIndex}`;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={handleToggleDropdown}
        disabled={disabled}
        className={`${parentZIndex} ${className} relative w-full bg-[#2D2D2D] border rounded-[8px] text-[#C1C2C5] focus:outline-none transition-all flex items-center justify-between ${
          disabled 
            ? "cursor-not-allowed opacity-60 border-[#383A3F]" 
            : "cursor-pointer border-[#383A3F] hover:border-[#FE5000]"
        } ${
          isOpen && !disabled
            ? "shadow-[-6px_8px_14px_0_rgba(0,0,0,0.36)]"
            : ""
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          {variant === "default" && renderIcon(selectedOption?.icon)}
          {renderSelectedOption()}
        </div>
        <DownArrowIcon 
          className={`transition-all ease-in duration-150 ${
            isOpen ? 'rotate-180' : ''
          } ${
            disabled ? 'opacity-50' : ''
          }`} 
        />
      </button>

      {isOpen && !disabled && (
        <div 
          className={getMenuStyle()}
          style={maxHeight ? { maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight } : {}}
        >
          <div className="space-y-2">
            {options.map((option) => {
              const isSelected = option.value === value;
              
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleOptionClick(option.value)}
                  className={`w-full px-4 py-3 text-left transition-all rounded-[8px] flex items-center ${
                    variant === "default" 
                      ? option.value === value
                        ? "bg-[#FE5000] text-white"
                        : "text-[#C1C2C5] hover:bg-[#383A3F]"
                      : isSelected
                        ? "bg-[#1D1D1D] text-white"
                        : "text-[#C1C2C5] hover:bg-[#383A3F]"
                  } ${
                    disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                  }`}
                  disabled={disabled}
                >
                  {renderDropdownOption(option)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;