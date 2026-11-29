import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface GertinButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'light' | 'dark' | 'soft';
  icon?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  download?: boolean;
}

export function GertinButton({
  children,
  to,
  href,
  onClick,
  variant = 'dark',
  icon,
  className = '',
  type = 'button',
  ariaLabel,
  download,
}: GertinButtonProps) {
  const styles = {
    light: {
      main: 'bg-white text-[#211B2C] hover:bg-[#F7F4FC] shadow-sm',
      cap: 'bg-white text-[#211B2C] group-hover:bg-[#F7F4FC] shadow-sm',
    },
    dark: {
      main: 'bg-[#171222] text-white hover:bg-[#2A213C]',
      cap: 'bg-[#171222] text-white group-hover:bg-[#2A213C]',
    },
    soft: {
      main: 'bg-[#F3F0F9] text-[#211B2C] hover:bg-[#E5DAFA]/70 border border-[#211B2C]/10',
      cap: 'bg-[#F3F0F9] text-[#211B2C] group-hover:bg-[#E5DAFA]/70 border border-[#211B2C]/10',
    },
  }[variant];

  const inner = (
    <span className={`group inline-flex items-stretch gap-1.5 ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${styles.main}`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`inline-flex w-10 items-center justify-center rounded-lg transition-all duration-200 group-hover:translate-x-0.5 ${styles.cap}`}
      >
        {icon ?? <ArrowRight className="h-4 w-4" />}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link
        to={to}
        aria-label={ariaLabel}
        className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] focus-visible:ring-offset-2 rounded-lg"
      >
        {inner}
      </Link>
    );
  }

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        download={download}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] focus-visible:ring-offset-2 rounded-lg"
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-flex cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] focus-visible:ring-offset-2 rounded-lg"
    >
      {inner}
    </button>
  );
}
