import React, { useId } from "react";

export function BrandLogo({ compact = false, onDark = false }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `railPrepLogoGrad_${uid}`;
  const sparkId = `railPrepSpark_${uid}`;

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 select-none min-w-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="44"
        height="44"
        viewBox="0 0 44 44"
        className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="55%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={sparkId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="40" height="40" rx="11" fill={`url(#${gradId})`} />
        <path
          d="M11 29 L18.5 14.5 L23.5 22 L29 12.5 L34 29"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="31.5" cy="12" r="3" fill={`url(#${sparkId})`} />
        <path d="M11 33.5 H34" stroke="#BFDBFE" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-tight min-w-0">
          <span
            className={`text-sm sm:text-base font-extrabold tracking-tight truncate ${
              onDark ? "text-white" : "text-[#0F2744] dark:text-white"
            }`}
          >
            Exam
            <span className={onDark ? "text-purple-300" : "text-purple-600 dark:text-purple-400"}>
              Practice
            </span>
          </span>
          <span
            className={`hidden sm:block text-[10px] font-semibold uppercase tracking-wider ${
              onDark ? "text-blue-200" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            RRB &amp; Govt Exam Prep
          </span>
        </span>
      )}
    </span>
  );
}
