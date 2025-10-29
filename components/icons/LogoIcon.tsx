import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 3H12.5C16.6421 3 20 6.35786 20 10.5C20 14.6421 16.6421 18 12.5 18H8V21H5V3H8ZM8 6V15H12.5C14.9853 15 17 12.9853 17 10.5C17 8.01472 14.9853 6 12.5 6H8Z"
        />
    </svg>
    );