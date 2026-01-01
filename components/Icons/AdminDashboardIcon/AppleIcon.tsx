import React from "react";

interface IconProps {
  className?: string;
  size?: number | string;
}

export default function AppleIcon({ className, size = 24 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
<g clip-path="url(#clip0_0_16407)">
<path d="M16.498 0C15.2185 0.0885 13.723 0.9075 12.8515 1.974C12.0565 2.9415 11.4025 4.3785 11.6575 5.775C13.0555 5.8185 14.5 4.98 15.337 3.8955C16.12 2.886 16.7125 1.458 16.498 0Z" fill="currentColor"/>
<path d="M21.5553 8.05167C20.3268 6.51118 18.6003 5.61719 16.9698 5.61719C14.8174 5.61719 13.9069 6.64768 12.4114 6.64768C10.8694 6.64768 9.69789 5.62019 7.8364 5.62019C6.00791 5.62019 4.06092 6.73768 2.82643 8.64867C1.09094 11.3397 1.38794 16.3991 4.20042 20.7086C5.20692 22.2506 6.55091 23.9846 8.3089 23.9996C9.87339 24.0146 10.3144 22.9961 12.4339 22.9856C14.5534 22.9736 14.9554 24.0131 16.5169 23.9966C18.2763 23.9831 19.6938 22.0616 20.7003 20.5196C21.4218 19.4141 21.6903 18.8576 22.2498 17.6096C18.1803 16.0601 17.5278 10.2732 21.5553 8.05167Z" fill="currentColor"/>
</g>
<defs>
<clipPath id="clip0_0_16407">
<rect width="24" height="24" fill="currentColor"/>
</clipPath>
</defs>
</svg>
  );
}