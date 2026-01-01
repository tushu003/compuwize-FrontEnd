import React from 'react'

interface SendIconProps {
  width?: number | string
  height?: number | string
  className?: string
  fill?: string  // Add fill prop
}

export default function SendIcon({ 
  width = 14, 
  height = 14, 
  className = "", 
  fill = "#FE5000"  // Default color
}: SendIconProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={width} 
      height={height} 
      viewBox="0 0 14 14" 
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_1_11489)">
        <path 
          fillRule="evenodd" 
          clipRule="evenodd" 
          d="M10.015 3.98501L5.39497 7.19268L0.562623 5.58168C0.225317 5.46902 -0.00192841 5.15255 1.23347e-05 4.79701C0.00197861 4.44147 0.231829 4.12694 0.570437 4.01821L12.9251 0.0395615C13.2188 -0.0548454 13.5411 0.022631 13.7593 0.240786C13.9774 0.45894 14.0549 0.781257 13.9605 1.07495L9.98181 13.4296C9.87308 13.7682 9.55855 13.998 9.20301 14C8.84747 14.0019 8.531 13.7747 8.41834 13.4374L6.79953 8.58163L10.015 3.98501Z" 
          fill={fill}  // Use dynamic fill
        />
      </g>
      <defs>
        <clipPath id="clip0_1_11489">
          <rect width="14" height="14" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  )
}