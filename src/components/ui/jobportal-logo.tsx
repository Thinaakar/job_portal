import React from 'react';
import { Heart } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function JobPortalLogo({ size = 'md', variant = 'dark' }: LogoProps) {
  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 24,
  };

  const textSizes = {
    sm: 'text-sm font-black tracking-wide uppercase',
    md: 'text-lg font-black tracking-wide uppercase',
    lg: 'text-2xl font-black tracking-wide uppercase',
  };

  const containerSizes = {
    sm: 'h-7 w-7 rounded-lg',
    md: 'h-9 w-9 rounded-xl',
    lg: 'h-11 w-11 rounded-xl',
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center justify-center bg-gradient-to-tr from-sky-500 to-sky-400 text-white shadow-md shadow-sky-500/25 ${containerSizes[size]}`}>
        <Heart className="fill-white" size={iconSizes[size]} />
      </div>
      <span
        className={`${textSizes[size]} ${
          variant === 'light' ? 'text-white' : 'text-slate-900 dark:text-white'
        }`}
      >
        WORK<span className="text-sky-500">HUNT</span>
      </span>
    </div>
  );
}
