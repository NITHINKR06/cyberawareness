import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'outline' | 'filled' | 'vote';
  badge?: boolean;
  children: React.ReactNode;
}

export function IconButton({
  label,
  variant = 'outline',
  badge = false,
  className = '',
  children,
  ...rest
}: IconButtonProps) {
  const variantClasses =
    variant === 'filled'
      ? 'w-12 h-12 rounded-full bg-ground text-ink hover:bg-border/60 dark:bg-surface-dark dark:text-ground'
      : variant === 'vote'
        ? 'w-11 h-9 rounded-row bg-peach text-peach-ink hover:bg-[#FFD1B5] dark:bg-peach-dark dark:text-peach-ink-dark'
        : 'w-10 h-10 rounded-full border border-border bg-surface text-ink hover:bg-ground dark:bg-surface-dark dark:border-line-dark dark:text-ground';

  return (
    <button
      type={rest.type || 'button'}
      aria-label={label}
      title={label}
      className={`relative inline-flex items-center justify-center transition-colors walrus-focus ${variantClasses} ${className}`}
      {...rest}
    >
      {children}
      {badge && (
        <span className="absolute top-2 right-[9px] w-2 h-2 rounded-full bg-[#F2683C] border-2 border-surface dark:border-surface-dark" />
      )}
    </button>
  );
}

export default IconButton;
