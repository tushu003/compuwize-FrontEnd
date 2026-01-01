import React from "react";

type Props = {
  width?: number | string;
  height?: number | string;
  fill?: string;
  className?: string;
  ariaLabel?: string;
};

const CurvedMark: React.FC<Props> = ({
  width = 16,
  height = 9,
  fill = "#FF4031",
  className,
  ariaLabel = "curved mark",
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 16 9"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={ariaLabel}
  >
    <path
      d="M9.13055 0C5.13893 0 1.68163 2.24616 0 5.51955L3.39408 8.1027C4.20383 5.72784 6.46496 3.96603 9.13042 3.96603C10.6366 3.96603 11.9856 4.47499 13.0505 5.46936L15.9665 2.61135C14.1955 0.99318 11.8866 0 9.13055 0Z"
      fill={fill}
    />
  </svg>
);

export default React.memo(CurvedMark);
