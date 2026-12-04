import React from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'tint' | 'destructive' | 'text';
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type ButtonTint = 'mint' | 'sky' | 'lilac' | 'peach' | 'rose' | 'butter';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  tint?: ButtonTint;
  as?: 'button' | 'a' | 'link';
  href?: string;
  to?: string;
  children: React.ReactNode;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  lg: 'h-14 px-7 text-[16px]',
  md: 'h-12 px-6 text-[15px]',
  sm: 'h-10 px-[18px] text-[14px]',
  xs: 'h-9 px-3.5 text-[13px]',
};

const TINT_CLASSES: Record<ButtonTint, string> = {
  mint: 'bg-mint text-mint-ink hover:bg-[#C3EBD3] active:bg-[#ADE3C3] dark:bg-mint-dark dark:text-mint-ink-dark',
  sky: 'bg-sky text-sky-ink hover:bg-[#C6D6FF] active:bg-[#B2C7FF] dark:bg-sky-dark dark:text-sky-ink-dark',
  lilac: 'bg-lilac text-lilac-ink hover:bg-[#D5CBFF] active:bg-[#C4B7FF] dark:bg-lilac-dark dark:text-lilac-ink-dark',
  peach: 'bg-peach text-peach-ink hover:bg-[#FFD1B5] active:bg-[#FFC099] dark:bg-peach-dark dark:text-peach-ink-dark',
  rose: 'bg-rose text-rose-ink hover:bg-[#FCC9D0] active:bg-[#F9B3BE] dark:bg-rose-dark dark:text-rose-ink-dark',
  butter: 'bg-butter text-butter-ink hover:bg-[#FFE699] active:bg-[#FFDC73] dark:bg-butter-dark dark:text-butter-ink-dark',
};

export function Button({
  variant = 'primary',
  size = 'md',
  tint = 'mint',
  as = 'button',
  href,
  to,
  disabled = false,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  let variantClass = '';
  if (variant === 'primary') {
    variantClass =
      'bg-ink text-surface font-semibold hover:bg-[#2E3238] active:bg-black active:scale-[0.97] dark:bg-ground dark:text-ink dark:hover:bg-white';
  } else if (variant === 'secondary') {
    variantClass =
      'bg-surface text-ink border border-border font-medium hover:bg-ground active:bg-[#E4E6EA] active:scale-[0.97] dark:bg-surface-dark dark:text-ground dark:border-line-dark dark:hover:bg-line-dark';
  } else if (variant === 'tint') {
    variantClass = `${TINT_CLASSES[tint]} font-semibold active:scale-[0.97]`;
  } else if (variant === 'destructive') {
    variantClass =
      'bg-rose text-rose-ink font-semibold hover:bg-[#FCC9D0] active:bg-[#F9B3BE] active:scale-[0.97] dark:bg-rose-dark dark:text-rose-ink-dark';
  } else if (variant === 'text') {
    variantClass =
      'bg-transparent text-ink font-semibold !px-2 underline underline-offset-[3px] hover:text-accent active:text-sky-ink active:scale-[0.97] dark:text-ground dark:hover:text-accent-dark';
  }

  const classes = `inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap transition-all walrus-focus ${
    SIZE_CLASSES[size]
  } ${variantClass} ${
    disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
  } ${className}`;

  if (as === 'link' && to) {
    return (
      <Link to={to} aria-disabled={disabled || undefined} className={`no-underline ${classes}`}>
        {children}
      </Link>
    );
  }

  if (as === 'a' && href) {
    return (
      <a href={href} aria-disabled={disabled || undefined} className={`no-underline ${classes}`}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={rest.type || 'button'}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
