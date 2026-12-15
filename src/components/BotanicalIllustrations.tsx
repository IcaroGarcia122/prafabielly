import React, { useState } from 'react';
import { FlowerNote } from '../types';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Memória em Flor',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#171E15] via-[#0F140E] to-[#1F281D] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <SunflowerIcon className="h-12 w-12 text-[#F2B705] mb-3" />
        <p className="font-serif text-base text-[#F6F2E9]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const SunflowerIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
      <ellipse
        key={angle}
        cx="32"
        cy="11"
        rx="4.2"
        ry="10"
        fill="#F2B705"
        stroke="#C98A00"
        strokeWidth="0.8"
        transform={`rotate(${angle} 32 32)`}
      />
    ))}
    {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((angle) => (
      <ellipse
        key={angle}
        cx="32"
        cy="13"
        rx="3.4"
        ry="8.5"
        fill="#FFD147"
        transform={`rotate(${angle} 32 32)`}
      />
    ))}
    <circle cx="32" cy="32" r="12" fill="#4A3219" />
    <circle cx="32" cy="32" r="9.5" fill="#634423" stroke="#3B2611" strokeWidth="1" />
    <circle cx="29" cy="29" r="1.1" fill="#D99B06" />
    <circle cx="35" cy="29" r="1.1" fill="#D99B06" />
    <circle cx="32" cy="34" r="1.1" fill="#D99B06" />
    <circle cx="28" cy="34" r="1" fill="#D99B06" />
    <circle cx="36" cy="34" r="1" fill="#D99B06" />
  </svg>
);

export const BotanicalFlowerArtwork: React.FC<{
  flowerId: FlowerNote['id'];
  className?: string;
}> = ({ flowerId, className = 'w-44 h-44' }) => {
  if (flowerId === 'girassol') {
    return (
      <svg viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
        <path
          d="M100 112 C98 150, 96 185, 100 212"
          stroke="#3E5C34"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M99 162 C78 154, 64 140, 62 128 C78 128, 92 142, 99 156 Z"
          fill="#4F7343"
        />
        <path
          d="M100 176 C122 168, 138 154, 142 140 C124 140, 108 154, 100 168 Z"
          fill="#5B804D"
        />
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={`outer-${i}`}
            cx="100"
            cy="36"
            rx="9.5"
            ry="28"
            fill="#E5A000"
            transform={`rotate(${i * 22.5} 100 84)`}
          />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={`inner-${i}`}
            cx="100"
            cy="42"
            rx="7.5"
            ry="23"
            fill="#F7C52B"
            transform={`rotate(${i * 22.5 + 11.25} 100 84)`}
          />
        ))}
        <circle cx="100" cy="84" r="27" fill="#3D2814" />
        <circle cx="100" cy="84" r="22" fill="#593B1F" />
        <circle cx="100" cy="84" r="14" stroke="#855A32" strokeWidth="1.5" strokeDasharray="3 4" />
        <circle cx="100" cy="84" r="7" fill="#2F1E0E" />
      </svg>
    );
  }

  if (flowerId === 'margarida') {
    return (
      <svg viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
        <path
          d="M100 105 C103 145, 98 180, 100 212"
          stroke="#4B6E3F"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M99 164 C80 156, 70 144, 68 134 C82 136, 93 146, 99 158 Z"
          fill="#5E8550"
        />
        {Array.from({ length: 14 }).map((_, i) => (
          <ellipse
            key={i}
            cx="100"
            cy="42"
            rx="8.5"
            ry="28"
            fill="#FFFFFF"
            stroke="#E5DEC9"
            strokeWidth="1.2"
            transform={`rotate(${i * (360 / 14)} 100 84)`}
          />
        ))}
        <circle cx="100" cy="84" r="18" fill="#F2B705" />
        <circle cx="100" cy="84" r="13" fill="#E09F00" stroke="#FFF4C2" strokeWidth="1.2" strokeDasharray="2 3" />
      </svg>
    );
  }

  if (flowerId === 'lavanda') {
    return (
      <svg viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
        <path d="M100 50 L100 212" stroke="#4D6B4A" strokeWidth="3" strokeLinecap="round" />
        <path d="M100 140 C86 112, 78 90, 74 68" stroke="#4D6B4A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M100 152 C114 124, 122 100, 126 78" stroke="#4D6B4A" strokeWidth="2.5" strokeLinecap="round" />
        {[46, 58, 70, 82, 94, 106].map((y, idx) => (
          <g key={y}>
            <ellipse
              cx={idx % 2 === 0 ? 94 : 106}
              cy={y}
              rx="6"
              ry="9"
              transform={`rotate(${idx % 2 === 0 ? -24 : 24} ${idx % 2 === 0 ? 94 : 106} ${y})`}
              fill="#7A6AA8"
            />
            <ellipse
              cx={idx % 2 === 0 ? 105 : 95}
              cy={y + 4}
              rx="5.5"
              ry="8"
              transform={`rotate(${idx % 2 === 0 ? 22 : -22} ${idx % 2 === 0 ? 105 : 95} ${y + 4})`}
              fill="#9484C2"
            />
          </g>
        ))}
        {[64, 76, 88, 100].map((y, idx) => (
          <ellipse
            key={`l-${y}`}
            cx={73 + idx * 4}
            cy={y}
            rx="5"
            ry="7.5"
            transform={`rotate(-28 ${73 + idx * 4} ${y})`}
            fill="#8878B6"
          />
        ))}
        {[74, 86, 98, 110].map((y, idx) => (
          <ellipse
            key={`r-${y}`}
            cx={127 - idx * 4}
            cy={y}
            rx="5"
            ry="7.5"
            transform={`rotate(28 ${127 - idx * 4} ${y})`}
            fill="#8878B6"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
      <path d="M100 212 C100 165, 96 130, 82 94" stroke="#4F7242" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 185 C106 146, 116 118, 130 82" stroke="#4F7242" strokeWidth="2.8" strokeLinecap="round" />
      {[
        { cx: 80, cy: 84, scale: 1 },
        { cx: 132, cy: 76, scale: 0.88 },
        { cx: 108, cy: 122, scale: 0.72 },
      ].map((bloom, idx) => (
        <g key={idx} transform={`translate(${bloom.cx}, ${bloom.cy}) scale(${bloom.scale})`}>
          {Array.from({ length: 10 }).map((_, p) => (
            <ellipse
              key={p}
              cx="0"
              cy="-20"
              rx="5.5"
              ry="13"
              fill="#FFFFFF"
              stroke="#E5DEC9"
              strokeWidth="1"
              transform={`rotate(${p * 36})`}
            />
          ))}
          <circle cx="0" cy="0" r="10.5" fill="#F2B705" />
          <circle cx="0" cy="0" r="6" fill="#D99B06" />
        </g>
      ))}
    </svg>
  );
};
