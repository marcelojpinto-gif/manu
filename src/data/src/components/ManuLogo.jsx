import React from 'react';

export default function ManuLogo({ dark = false }) {
  const mainColor = dark ? '#FFFFFF' : '#090D16';

  return (
    <svg
      viewBox="0 0 176 48"
      className="h-7 w-auto select-none shrink-0"
      aria-label="Voxa"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 10.5C11 10.5 16.5 15.5 22.5 25.5L32.5 10.5H24.5L21 16.2C17.2 11.5 11.5 10.5 3 10.5Z"
        fill="#DC2626"
      />
      <path
        d="M10.5 18.5L22.5 40.5L40 10.5H32.2L22.5 27.5L16.5 18.5H10.5Z"
        fill={mainColor}
      />
      <circle cx="61" cy="26" r="12.5" stroke={mainColor} strokeWidth="6.5" />
      <path
        d="M84 13.5L108 38.5M108 13.5L84 38.5"
        stroke={mainColor}
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <circle cx="131" cy="26" r="12.5" stroke={mainColor} strokeWidth="6.5" />
      <path d="M143.5 13.5V38.5" stroke={mainColor} strokeWidth="6.5" />
    </svg>
  );
}
