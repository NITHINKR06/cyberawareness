import React, { useId } from 'react';

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  help?: string;
  compact?: boolean;
}

export function TextField({
  label,
  error,
  help,
  compact = false,
  disabled = false,
  id,
  className = '',
  ...rest
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const messageId = `${inputId}-msg`;
  const hasMessage = Boolean(error || help);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label
        htmlFor={inputId}
        className="text-[14px] font-semibold text-ink dark:text-ground"
      >
        {label}
      </label>
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={hasMessage ? messageId : undefined}
        className={`w-full box-border px-4 rounded-input text-[16px] transition-shadow focus:outline-none ${
          compact ? 'h-12' : 'h-[52px]'
        } ${
          disabled
            ? 'bg-ground border border-line text-secondary cursor-not-allowed dark:bg-surface-dark dark:border-line-dark dark:text-secondary-dark'
            : error
              ? 'bg-surface border border-[#C0262D] text-ink focus:ring-2 focus:ring-[#C0262D]/20 dark:bg-surface-dark dark:text-ground'
              : 'bg-surface border border-border text-ink focus:border-accent focus:ring-[3px] focus:ring-accent/20 dark:bg-surface-dark dark:border-line-dark dark:text-ground dark:focus:border-accent-dark'
        } ${className}`}
        {...rest}
      />
      {error ? (
        <span id={messageId} className="text-[12px] text-[#C0262D]">
          {error}
        </span>
      ) : help ? (
        <span id={messageId} className="text-[12px] text-secondary dark:text-secondary-dark">
          {help}
        </span>
      ) : null}
    </div>
  );
}

export default TextField;
