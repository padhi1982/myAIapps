import React from 'react';

export const LightBulbIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.375 6.375 0 00-6.375-6.375M12 12.75A6.375 6.375 0 0118.375 6.375M12 12.75v6.75a6.375 6.375 0 01-6.375-6.375M12 12.75h6.375a6.375 6.375 0 01-6.375 6.375M12 3.75V1.5m0 2.25a6.375 6.375 0 00-6.375 6.375m6.375-6.375a6.375 6.375 0 016.375 6.375m-6.375-6.375V1.5m0 9h.008v.008H12v-.008z" />
    </svg>
);