import React from 'react'

interface CustomRangeProps {
  current?: number;
  total?: number;
  showLabel?: boolean;
  labelPrefix?: string;
  width?: string;
  height?: string;
  className?: string;
}

const CustomRange: React.FC<CustomRangeProps> = ({
  current = 3,
  total = 5,
  showLabel = true,
  labelPrefix = "Remaining Requests",
  width = "w-[293px]",
  height = "h-[10px]",
  className = ""
}) => {
  // Calculate the percentage for the filled portion
  const percentage = Math.min((current / total) * 100, 100);
  
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {/* Range Bar Container */}
      <div className={`rounded-full overflow-hidden ${width} ${height} bg-[#262626]`}>
        {/* Filled Portion */}
        <div 
          className={`h-full rounded-full transition-all duration-300 bg-[#FE5000]`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {/* Label Section */}
      {showLabel && (
        <div className={`flex justify-between items-center ${width}`}>
          <span className="text-white text-sm font-medium">
            {labelPrefix} ({current}/{total})
          </span>
          <span className="text-[#FE5000] text-sm font-medium">
            {percentage.toFixed(0)}%
          </span>
        </div>
      )}
    </div>
  );
};

export default CustomRange;