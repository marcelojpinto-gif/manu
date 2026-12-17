import React from 'react';

export default function ManuLogo({ dark = false }) {
  const mainColor = dark ? '#FFFFFF' : '#090D16';

  return (
    <div className="flex items-center gap-2 select-none shrink-0" aria-label="Manu">
      {/* Símbolo minimalista em forma de Play / M estilizado */}
      <svg
        viewBox="0 0 36 36"
        className="h-7 w-7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="36" height="36" rx="10" fill="#DC2626" />
        <path
          d="M10 24V12L18 19L26 12V24"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wordmark */}
      <span
        className="text-xl font-extrabold tracking-tight leading-none"
        style={{ color: mainColor }}
      >
        manu<span className="text-red-600">.</span>
      </span>
    </div>
  );
}
