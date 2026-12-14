import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showText?: boolean;
  className?: string;
  linkToHome?: boolean;
}

/**
 * DialPulse Client-CRM Brand Emblem.
 * Mirrors the exact #00695C rounded square PhoneCall badge from Client-CRM Sidebar & AuthBrand.
 */
export function LogoIcon({
  size = 'md',
  variant = 'light',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const isDark = variant === 'dark';

  const boxSizes = {
    sm: 'w-7 h-7 rounded-[7px]',
    md: 'w-8 h-8 rounded-[8px]',
    lg: 'w-10 h-10 rounded-[10px]',
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none transition-transform duration-150 group-hover:scale-[1.03] ${
        isDark
          ? 'bg-[#004F46] text-[#80D5C4] ring-1 ring-[#80D5C4]/25'
          : 'bg-[#00695C] text-white'
      } ${boxSizes[size]} ${className}`}
      aria-hidden="true"
    >
      <PhoneCall className={`${iconSizes[size]} stroke-[2.1]`} />
    </span>
  );
}

/**
 * DialPulse Wordmark — Single-line clean typographic lockup aligned with Client-CRM.
 */
export function Logo({
  size = 'md',
  variant = 'light',
  showText = true,
  className = '',
  linkToHome = true,
}: LogoProps) {
  const isDark = variant === 'dark';

  const textSizes = {
    sm: 'text-[17px]',
    md: 'text-[19px]',
    lg: 'text-[23px]',
  };

  const content = (
    <span
      className={`inline-flex items-center gap-2.5 select-none group whitespace-nowrap shrink-0 ${className}`}
    >
      <LogoIcon size={size} variant={variant} />
      {showText && (
        <span className="font-display leading-none tracking-[-0.025em] whitespace-nowrap">
          <span
            className={`font-bold ${textSizes[size]} ${
              isDark ? 'text-[#F1F5F3]' : 'text-[#18211F]'
            }`}
          >
            Dial
          </span>
          <span
            className={`font-extrabold ${textSizes[size]} ${
              isDark ? 'text-[#80D5C4]' : 'text-[#00695C]'
            }`}
          >
            Pulse
          </span>
        </span>
      )}
    </span>
  );

  if (linkToHome) {
    return (
      <Link
        to="/"
        className="inline-flex items-center rounded-[8px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00695C]"
        aria-label="DialPulse Home"
      >
        {content}
      </Link>
    );
  }

  return content;
}
