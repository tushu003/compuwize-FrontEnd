import React from 'react'

interface StarRatingProps {
  rating: number
  maxStars?: number
  starSize?: number
  className?: string
}

export default function StarRating({ 
  rating, 
  maxStars = 5, 
  starSize = 11,
  className = "" 
}: StarRatingProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {Array.from({ length: maxStars }, (_, index) => {
        const starPosition = index + 1
        const decimalPart = rating % 1
        const integerPart = Math.floor(rating)
        
        let fillPercentage = 0
        
        if (starPosition <= integerPart) {
          // Full star for integer positions
          fillPercentage = 100
        } else if (starPosition === integerPart + 1) {
          // Next star after integer - check decimal part
          if (decimalPart > 0.5) {
            // More than .5 → full star
            fillPercentage = 100
          } else if (decimalPart > 0) {
            // Between .1 to .5 → half star
            fillPercentage = 50
          }
        }
        
        return (
          <div key={index} className="relative">
            {/* Empty star background */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width={starSize} 
              height={starSize} 
              viewBox="0 0 11 11" 
              fill="none"
            >
              <path 
                d="M10.5466 4.22634L8.21068 6.50334L8.76231 9.71935C8.77413 9.78831 8.76641 9.8592 8.74004 9.92401C8.71367 9.98882 8.6697 10.045 8.61309 10.0861C8.55648 10.1272 8.48949 10.1517 8.41971 10.1567C8.34992 10.1617 8.28012 10.1472 8.21818 10.1146L5.32994 8.59622L2.44206 10.1142C2.38013 10.1468 2.31033 10.1614 2.24054 10.1563C2.17075 10.1513 2.10377 10.1268 2.04716 10.0857C1.99055 10.0446 1.94657 9.98844 1.9202 9.92363C1.89383 9.85883 1.88612 9.78793 1.89794 9.71897L2.44956 6.50297L0.11331 4.22634C0.0631644 4.17749 0.0276969 4.11557 0.0109226 4.0476C-0.00585167 3.97962 -0.00326284 3.90831 0.0183961 3.84174C0.040055 3.77516 0.0799189 3.71598 0.133475 3.67089C0.187032 3.62579 0.252142 3.59659 0.321435 3.58659L3.54981 3.11784L4.99356 0.192094C5.11994 -0.0640313 5.53994 -0.0640313 5.66631 0.192094L7.11006 3.11784L10.3384 3.58659C10.4076 3.59686 10.4725 3.6262 10.5259 3.67132C10.5792 3.71645 10.619 3.77556 10.6406 3.84203C10.6622 3.90849 10.6649 3.97967 10.6482 4.04756C10.6316 4.11545 10.5964 4.17737 10.5466 4.22634Z" 
                fill="#C1C2C5"
              />
            </svg>
            
            {/* Filled star overlay */}
            {fillPercentage > 0 && (
              <div 
                className="absolute top-0 left-0 overflow-hidden" 
                style={{ width: `${fillPercentage}%` }}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width={starSize} 
                  height={starSize} 
                  viewBox="0 0 11 11" 
                  fill="none"
                >
                  <path 
                    d="M10.5466 4.22634L8.21068 6.50334L8.76231 9.71935C8.77413 9.78831 8.76641 9.8592 8.74004 9.92401C8.71367 9.98882 8.6697 10.045 8.61309 10.0861C8.55648 10.1272 8.48949 10.1517 8.41971 10.1567C8.34992 10.1617 8.28012 10.1472 8.21818 10.1146L5.32994 8.59622L2.44206 10.1142C2.38013 10.1468 2.31033 10.1614 2.24054 10.1563C2.17075 10.1513 2.10377 10.1268 2.04716 10.0857C1.99055 10.0446 1.94657 9.98844 1.9202 9.92363C1.89383 9.85883 1.88612 9.78793 1.89794 9.71897L2.44956 6.50297L0.11331 4.22634C0.0631644 4.17749 0.0276969 4.11557 0.0109226 4.0476C-0.00585167 3.97962 -0.00326284 3.90831 0.0183961 3.84174C0.040055 3.77516 0.0799189 3.71598 0.133475 3.67089C0.187032 3.62579 0.252142 3.59659 0.321435 3.58659L3.54981 3.11784L4.99356 0.192094C5.11994 -0.0640313 5.53994 -0.0640313 5.66631 0.192094L7.11006 3.11784L10.3384 3.58659C10.4076 3.59686 10.4725 3.6262 10.5259 3.67132C10.5792 3.71645 10.619 3.77556 10.6406 3.84203C10.6622 3.90849 10.6649 3.97967 10.6482 4.04756C10.6316 4.11545 10.5964 4.17737 10.5466 4.22634Z" 
                    fill="#FBBD00"
                  />
                </svg>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}