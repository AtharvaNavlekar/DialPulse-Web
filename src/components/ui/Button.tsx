import * as React from 'react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'primary' | 'secondary' | 'elevated' | 'outlined' | 'outline' | 'text' | 'ghost' | 'tonal';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
  href?: string;
  external?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'filled', size = 'md', href, external, asChild: _asChild, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center rounded-[8px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00695C] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden group cursor-pointer active:scale-[0.98]';

    const normalized =
      variant === 'primary'
        ? 'filled'
        : variant === 'outline'
        ? 'outlined'
        : variant === 'ghost'
        ? 'text'
        : variant;

    const variants: Record<string, string> = {
      filled: 'bg-[#00695C] text-white hover:bg-[#005449] shadow-2xs',
      secondary: 'bg-[#F1F5F3] text-[#18211F] border border-[#D8E0DD] hover:bg-[#E5ECE9]',
      elevated: 'bg-white text-[#00695C] border border-[#D8E0DD] shadow-xs hover:bg-[#F7F9F8]',
      tonal: 'bg-[#CCE8E1] text-[#00201B] hover:bg-[#B8DFD6]',
      outlined: 'border border-[#D8E0DD] bg-white text-[#18211F] hover:bg-[#F7F9F8] hover:border-[#00695C]/50',
      text: 'bg-transparent text-[#00695C] hover:bg-[#D9F2EC]/50 px-3',
    };

    const sizes = {
      sm: 'min-h-[40px] h-10 px-4 text-sm gap-1.5',
      md: 'min-h-[44px] h-11 px-5 text-sm gap-2',
      lg: 'min-h-[44px] h-12 px-6 text-[15px] gap-2',
    };

    const classes = cn(baseStyles, variants[normalized] || variants.filled, sizes[size], className);

    const StateLayer = () => (
      <span
        className="absolute inset-0 bg-current opacity-0 group-hover:opacity-[0.05] group-active:opacity-[0.1] transition-opacity pointer-events-none"
        aria-hidden="true"
      />
    );

    if (href) {
      if (external) {
        return (
          <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
            <StateLayer />
            <span className="relative z-10 inline-flex items-center gap-2">{props.children}</span>
          </a>
        );
      }
      return (
        <Link to={href} className={classes}>
          <StateLayer />
          <span className="relative z-10 inline-flex items-center gap-2">{props.children}</span>
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        <StateLayer />
        <span className="relative z-10 inline-flex items-center gap-2">{props.children}</span>
      </button>
    );
  }
);

Button.displayName = 'Button';
