'use client';

import React from 'react';

interface SpotifyMonthDialProps {
  peakMonth: string;
  avatarText: string;
  bgColor?: string;
  size?: number;
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export const SpotifyMonthDial: React.FC<SpotifyMonthDialProps> = ({
  peakMonth,
  avatarText,
  size = 260,
}) => {
  const radius = size / 2;
  const dialRadius = radius - 36;

  return (
    <div className="relative flex items-center justify-center select-none" style={{ width: size, height: size }}>
      {/* Outer Wavy Psychedelic Aura (SVG Blob) */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-full h-full animate-spin-slow"
        style={{ filter: 'drop-shadow(3px 3px 0px #000000)' }}
      >
        <defs>
          <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE600" />
            <stop offset="35%" stopColor="#FF4757" />
            <stop offset="70%" stopColor="#5B5FC7" />
            <stop offset="100%" stopColor="#00D2A0" />
          </linearGradient>
        </defs>
        <path
          fill="url(#blobGrad)"
          stroke="#000000"
          strokeWidth="3.5"
          d="M45.7,-59.4C58.9,-51.7,69.1,-38.6,73.4,-23.8C77.7,-9,76.1,7.5,70.1,22.2C64.1,36.9,53.7,49.8,40.6,58.3C27.5,66.8,11.7,70.9,-3.9,76.3C-19.5,81.7,-34.9,88.4,-47.5,82.4C-60.1,76.4,-69.9,57.7,-74.6,40C-79.3,22.3,-78.9,5.6,-74.4,-9.4C-69.9,-24.4,-61.3,-37.7,-49.8,-46C-38.3,-54.3,-23.9,-57.6,-8.7,-59.4C6.5,-61.2,32.5,-67.1,45.7,-59.4Z"
          transform="translate(100 100)"
        />
      </svg>

      {/* Dial Wheel with Month Tick Marks */}
      <div
        className="absolute rounded-full border-[3px] border-black bg-white flex items-center justify-center shadow-[4px_4px_0px_0px_#000000]"
        style={{ width: dialRadius * 2, height: dialRadius * 2 }}
      >
        {/* Render Months around circular rim */}
        {MONTHS.map((m, idx) => {
          const angle = (idx / 12) * 360 - 90; // Start at top
          const rad = (angle * Math.PI) / 180;
          const dist = dialRadius - 16;
          const x = dist * Math.cos(rad);
          const y = dist * Math.sin(rad);
          const isPeak = m.toLowerCase() === peakMonth.slice(0, 3).toLowerCase();

          return (
            <div
              key={m}
              className={`absolute text-[9px] font-black tracking-tight transform -translate-x-1/2 -translate-y-1/2 ${
                isPeak ? 'text-[#FF4757] scale-125 underline' : 'text-black/70'
              }`}
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
              }}
            >
              {m}
            </div>
          );
        })}

        {/* Center Avatar Box with Neo-Brutalist Frame */}
        <div className="w-16 h-16 rounded-2xl bg-[#5B5FC7] border-[3px] border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center text-white font-black text-xl z-10">
          {avatarText}
        </div>
      </div>
    </div>
  );
};
