import React from "react";

const DropdownIcon = ({ className }: { className?: string }) => {
    return ( 
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className={className}>
            <path d="M15 7.5L10 12.5L5 7.5" stroke="currenColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

export default DropdownIcon;