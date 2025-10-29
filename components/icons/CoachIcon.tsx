import React from 'react';

export const OracleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a5.25 5.25 0 015.25 5.25c0 3.866-3.134 7-7 7s-7-3.134-7-7a5.25 5.25 0 015.25-5.25z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75a2.25 2.25 0 01-2.25-2.25A2.25 2.25 0 0112 11.25a2.25 2.25 0 012.25 2.25A2.25 2.25 0 0112 15.75z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-1.5a.75.75 0 01.75-.75h6a.75.75 0 01.75.75V21" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18h12" />
  </svg>
);