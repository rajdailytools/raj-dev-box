import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const iconBox =
    size === 'sm' ? 'w-8 h-8 rounded-lg' : size === 'lg' ? 'w-11 h-11 rounded-2xl' : 'w-9 h-9 rounded-xl';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[21px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <span
        className={`${iconBox} bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#06B6D4] flex items-center justify-center shadow-md shadow-violet-600/20 shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[70%] h-[70%]"
        >
          {/* Left code bracket */}
          <path
            d="M11 9.5L4.5 16L11 22.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right code bracket */}
          <path
            d="M21 9.5L27.5 16L21 22.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Terminal slash + lightning bolt center */}
          <path
            d="M17.8 7.5L13.2 16.2H16.9L14.2 24.5L19.4 15.2H15.8L17.8 7.5Z"
            fill="#A5F3FC"
          />
        </svg>
      </span>
      <span className={`${textSize} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#1E1B4B] dark:text-white">Raj</span>
        <span className="text-[#7C3AED] dark:text-[#A78BFA]">DevBox</span>
      </span>
    </span>
  );
}
