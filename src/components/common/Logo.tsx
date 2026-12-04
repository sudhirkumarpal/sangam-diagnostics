import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  variant?: 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

export function Logo({
  variant = 'dark',
  size = 'md',
  className = '',
}: LogoProps) {
  const isWhite = variant === 'white';

  // Original aspect ratio is 700 / 220 ~= 3.18
  const sizeMap = {
    sm: { width: 165, height: 52, maxH: 'max-h-[48px]' },
    md: { width: 228, height: 72, maxH: 'max-h-[58px] sm:max-h-[72px]' },
    lg: { width: 270, height: 85, maxH: 'max-h-[72px] sm:max-h-[84px]' },
    xl: { width: 320, height: 100, maxH: 'max-h-[96px]' },
  };

  const { width, height, maxH } = sizeMap[size];

  return (
    <Link
      href="/"
      className={`inline-flex items-center flex-shrink-0 group focus:outline-none transition-transform hover:opacity-95 ${className}`}
    >
      <div
        className={`relative inline-flex items-center justify-center transition-all ${
          isWhite
            ? 'bg-white px-3.5 py-2 rounded-xl shadow-md border border-white/40'
            : 'p-0.5'
        }`}
      >
        <Image
          src="/images/sangam-logo.jpg"
          alt="Sangam Diagnostics — Accuracy | Clarity | Reliable Results"
          width={width}
          height={height}
          priority
          className={`h-auto w-auto object-contain ${maxH} drop-shadow-sm`}
          style={{ width: `${width}px`, height: 'auto' }}
        />
      </div>
    </Link>
  );
}
