import React from "react";

const CloseIcon = ({ className }: { className?: string }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
            <path d="M20 17.44V6.56C20 5.14615 18.8539 4 17.44 4H6.56C5.14615 4 4 5.14615 4 6.56V17.44C4 18.8539 5.14615 20 6.56 20H17.44C18.8539 20 20 18.8539 20 17.44Z" stroke="#A5A5AB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 8L8 16" stroke="#A5A5AB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 9L12 12L15 15" stroke="#A5A5AB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

export default CloseIcon;