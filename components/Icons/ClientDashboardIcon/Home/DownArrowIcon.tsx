import React from 'react'

interface DownArrowIconProps {
  width?: number | string;
  height?: number | string;
  strokeColor?: string;
  strokeWidth?: number | string;
  className?: string;
}

export default function DownArrowIcon({
  width = 20,
  height = 20,
  strokeColor = "#AAAAB0",
  strokeWidth = 1.66667,
  className = ""
}: DownArrowIconProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={width} 
      height={height} 
      viewBox="0 0 20 20" 
      fill="none"
      className={className}
    >
      <path 
        d="M5 7.5L9.41074 11.9107C9.73618 12.2362 10.2638 12.2362 10.5893 11.9107L15 7.5" 
        stroke={strokeColor} 
        strokeWidth={strokeWidth} 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  )
}