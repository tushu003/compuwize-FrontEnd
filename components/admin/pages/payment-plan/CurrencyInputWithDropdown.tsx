"use client";
import React, { useState, useRef, useEffect } from "react";
import CurrencyInput from "react-currency-input-field";
import countryData from "@/data/countryData.json";
import { Search } from "lucide-react";

interface CountryData {
  name: string;
  code: string;
  flag: string;
  currency: {
    code: string;
    name: string;
    symbol: string;
  };
  dialling_code: string;
  isoCode?: string;
}

interface CurrencyInputWithDropdownProps {
  value?: string;
  onChange?: (value: string, currencyCode: string, currencySymbol: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  defaultCurrency?: string;
}

export default function CurrencyInputWithDropdown({
  value = "",
  onChange,
  placeholder = "0.00",
  className = "",
  disabled = false,
  defaultCurrency = "US",
}: CurrencyInputWithDropdownProps) {
  const countries = countryData as CountryData[];
  
  const [selectedCountry, setSelectedCountry] = useState(() => {
    let found = countries.find(c => c.code === defaultCurrency);
    if (!found) {
      found = countries.find(c => c.currency.code === defaultCurrency);
    }
    if (!found) {
      found = countries.find(c => c.currency.code === "USD") || 
              countries.find(c => c.currency.code === "EUR") ||
              countries[0];
    }
    return found!;
  });
  
  const [inputValue, setInputValue] = useState(value);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Smart search function with null checks
  const getFilteredAndSortedCountries = () => {
    if (!searchTerm.trim()) {
      return countries;
    }

    const term = searchTerm.toLowerCase().trim();
    const results = [];

    for (const country of countries) {
      const exactMatches = [
        country.name?.toLowerCase() || "",
        country.code?.toLowerCase() || "",
        country.currency?.code?.toLowerCase() || "",
        country.currency?.name?.toLowerCase() || "",
        country.currency?.symbol?.toLowerCase() || "",
      ];

      const hasExactMatch = exactMatches.some(item => item && item === term);
      const startsWithMatches = exactMatches.some(item => item && item.startsWith(term));
      const containsMatches = exactMatches.some(item => item && item.includes(term));

      if (hasExactMatch) {
        results.push({ country, score: 3 });
      } else if (startsWithMatches) {
        results.push({ country, score: 2 });
      } else if (containsMatches) {
        results.push({ country, score: 1 });
      }
    }

    return results
      .sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }
        return a.country.name.localeCompare(b.country.name);
      })
      .map(item => item.country);
  };

  const filteredCountries = getFilteredAndSortedCountries();

  // Reset highlighted index when filtered countries change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isDropdownOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [isDropdownOpen]);

  const handleCurrencySelect = (country: CountryData) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
    setSearchTerm("");
    setHighlightedIndex(0);
    
    if (onChange) {
      onChange(inputValue, country.currency.code, country.currency.symbol);
    }
  };

  const handleInputChange = (value: string | undefined) => {
    const newValue = value || "";
    setInputValue(newValue);
    
    if (onChange) {
      onChange(newValue, selectedCountry.currency.code, selectedCountry.currency.symbol);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDropdownOpen(!isDropdownOpen);
      setSearchTerm("");
      setHighlightedIndex(0);
    }
  };

  const renderFlag = (flag: string) => {
    if (flag.startsWith('http')) {
      return '🏳️';
    }
    return flag;
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsDropdownOpen(false);
      setSearchTerm("");
      setHighlightedIndex(0);
    }
    if (e.key === 'Enter' && filteredCountries.length > 0) {
      e.preventDefault();
      handleCurrencySelect(filteredCountries[highlightedIndex]);
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex(prev => 
        prev < filteredCountries.length - 1 ? prev + 1 : prev
      );
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex(prev => prev > 0 ? prev - 1 : 0);
    }
  };

  // Function to highlight search term in text
  const highlightText = (text: string) => {
    if (!searchTerm.trim() || !text) return text;
    
    const term = searchTerm.toLowerCase();
    const lowerText = text.toLowerCase();
    const index = lowerText.indexOf(term);
    
    if (index === -1) return text;
    
    return (
      <>
        {text.substring(0, index)}
        <span className="bg-[#FE5000]/20 text-[#FE5000] font-medium">
          {text.substring(index, index + term.length)}
        </span>
        {text.substring(index + term.length)}
      </>
    );
  };

  // Generate truly unique key for each country - FIXED
  const getUniqueKey = (country: CountryData, index: number) => {
    // Combine multiple fields to ensure uniqueness
    return `${country.code}-${country.currency.code}-${country.name}-${index}`;
  };

  // Scroll highlighted item into view
  useEffect(() => {
    if (isDropdownOpen && listRef.current) {
      const highlightedElement = listRef.current.children[highlightedIndex] as HTMLElement;
      if (highlightedElement) {
        highlightedElement.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth'
        });
      }
    }
  }, [highlightedIndex, isDropdownOpen]);

  return (
    <div 
      className={`flex border border-[#383A3F] rounded-lg overflow-hidden bg-[#1A1A1A] relative p-1 ${className}`}
      ref={dropdownRef}
      style={{ zIndex: 1000 }}
    >
      {/* Currency Dropdown */}
      <div className="relative  bg-[#2D2D2D] rounded-[4px] border border-[#383A3F]" style={{ zIndex: 1001 }}>
        <button
          ref={buttonRef}
          type="button"
          onClick={handleButtonClick}
          disabled={disabled}
          className="flex items-center gap-2 px-3 py-2.5 min-w-[120px] cursor-pointer hover:bg-[#2D2D2D] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="text-lg">{renderFlag(selectedCountry.flag)}</span>
          <span className="text-sm text-[#C1C2C5] font-medium">
            {selectedCountry.currency.code}
          </span>
          <svg
            className={`w-4 h-4 text-[#909296] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isDropdownOpen && (
          <div 
            className="absolute top-full left-0 mt-1 w-[350px] bg-[#2D2D2D] rounded-lg shadow-lg border border-[#383A3F]"
            style={{ 
              zIndex: 9999,
              position: 'fixed',
              top: buttonRef.current ? 
                buttonRef.current.getBoundingClientRect().bottom + window.scrollY + 5 : 
                'auto',
              left: buttonRef.current ? 
                buttonRef.current.getBoundingClientRect().left + window.scrollX : 
                'auto',
              maxHeight: '400px',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Search Header */}
            <div className="p-3 border-b border-[#383A3F] bg-[#2D2D2D] sticky top-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#909296] w-4 h-4" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search exact name or code..."
                  className="w-full pl-10 pr-3 py-2.5 bg-[#1A1A1A] text-white text-sm rounded border border-[#383A3F] focus:outline-none focus:ring-2 focus:ring-[#FE5000] focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
            
            {/* Country List */}
            <div ref={listRef} className="py-2 overflow-y-auto flex-1">
              {filteredCountries.length > 0 ? (
                filteredCountries.map((country, index) => {
                  const term = searchTerm.toLowerCase().trim();
                  const isExactMatch = 
                    country.name?.toLowerCase() === term ||
                    country.code?.toLowerCase() === term ||
                    country.currency?.code?.toLowerCase() === term ||
                    country.currency?.name?.toLowerCase() === term;
                  
                  const startsWithMatch = 
                    country.name?.toLowerCase().startsWith(term) ||
                    country.code?.toLowerCase().startsWith(term) ||
                    country.currency?.code?.toLowerCase().startsWith(term) ||
                    country.currency?.name?.toLowerCase().startsWith(term);

                  const isHighlighted = highlightedIndex === index;

                  return (
                    <button
                      key={getUniqueKey(country, index)}
                      type="button"
                      onClick={() => handleCurrencySelect(country)}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-[#383A3F] cursor-pointer ${
                        selectedCountry.code === country.code && 
                        selectedCountry.currency.code === country.currency.code ? 'bg-[#383A3F]' : ''
                      } ${
                        isHighlighted ? 'bg-[#383A3F]' : ''
                      } ${
                        isExactMatch ? 'border-l-2 border-[#FE5000]' : ''
                      }`}
                    >
                      <span className="text-lg">{renderFlag(country.flag)}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-white font-medium truncate">
                          {highlightText(country.currency.code)} ({country.currency.symbol || '$'})
                          {isExactMatch && (
                            <span className="ml-2 text-xs px-1.5 py-0.5 bg-[#FE5000]/20 text-[#FE5000] rounded">
                              Exact
                            </span>
                          )}
                          {!isExactMatch && startsWithMatch && (
                            <span className="ml-2 text-xs px-1.5 py-0.5 bg-[#2ABA3B]/20 text-[#2ABA3B] rounded">
                              Starts with
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#909296] flex justify-between truncate">
                          <span className="truncate">{highlightText(country.name)}</span>
                          <span className="text-[#C1C2C5] ml-2 truncate">
                            {highlightText(country.currency.name)}
                          </span>
                        </div>
                      </div>
                      {selectedCountry.code === country.code && 
                       selectedCountry.currency.code === country.currency.code && (
                        <div className="w-2 h-2 rounded-full bg-[#FE5000] flex-shrink-0"></div>
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="px-3 py-8 text-center">
                  <div className="text-[#909296] mb-2">
                    <Search className="w-6 h-6 mx-auto mb-2" />
                    <p className="text-sm">No currencies found for "{searchTerm}"</p>
                  </div>
                  <p className="text-xs text-[#909296]">
                    Try searching by exact name, code, or symbol
                  </p>
                </div>
              )}
            </div>
            
            {/* Footer with match info */}
            <div className="px-3 py-2 border-t border-[#383A3F] bg-[#2D2D2D] sticky bottom-0">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#909296]">
                  {filteredCountries.length} {filteredCountries.length === 1 ? 'result' : 'results'}
                </p>
                <div className="flex items-center gap-2">
                  {searchTerm && (
                    <>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-[#FE5000]"></div>
                        <span className="text-xs text-[#909296]">Exact match</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-[#2ABA3B]"></div>
                        <span className="text-xs text-[#909296]">Starts with</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Currency Input Field */}
      <div className="flex-1 relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#909296] text-sm">
          {selectedCountry.currency.symbol || '$'}
        </div>
        
        <CurrencyInput
          id="currency-input"
          name="currency-input"
          placeholder={placeholder}
          defaultValue={value}
          decimalsLimit={2}
          decimalScale={2}
          allowNegativeValue={false}
          disableGroupSeparators={false}
          onValueChange={handleInputChange}
          disabled={disabled}
          className="w-full h-full pl-5 mx-2 pr-3 py-2.5 bg-transparent text-white text-sm  "
          style={{
            border: 'none',
            outline: 'none',
          }}
        />
      </div>
    </div>
  );
}