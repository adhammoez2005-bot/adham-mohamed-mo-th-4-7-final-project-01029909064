import React from 'react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* SVG representing the Route FreshCart Logo (cart with red handle) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-8 h-8"
      >
        <circle cx="9" cy="21" r="1.5"></circle>
        <circle cx="20" cy="21" r="1.5"></circle>
        {/* Red Handle */}
        <path d="M1 1h4" stroke="#ef4444" strokeWidth="2.5"></path>
        <path d="M5 1l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" stroke="#000"></path>
      </svg>
      <span className="text-2xl font-bold flex">
        <span className="text-gray-900 dark:text-gray-900">Fresh</span>
        <span className="text-[#22c55e] ml-1">Cart</span>
      </span>
    </div>
  );
}
