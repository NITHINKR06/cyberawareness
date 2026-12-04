import React, { useId } from 'react';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  help?: string;
  maxCount?: number;
  onLilacPanel?: boolean;
}

export function TextArea({
  label,
  error,
  help,
  maxCount,
  onLilacPanel = false,
  rows = 4,
  value,
  id,
  className = '',
  ...rest
}: TextAreaProps) {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label
        htmlFor={textareaId}
        className="text-[14px] font-semibold text-ink dark:text-ground"
      >
        {label}
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        value={value}
        maxLength={maxCount}
        aria-invalid={Boolean(error) || undefined}
        className={`w-full box-border px-4 py-3.5 rounded-input text-[15px] resize-y bg-surface text-ink focus:outline-none focus:ring-[3px] focus:ring-accent/20 dark:bg-surface-dark dark:text-ground ${
          onLilacPanel
            ? 'border-0'
            : error
              ? 'border border-[#C0262D]'
              : 'border border-border dark:border-line-dark focus:border-accent'
        } ${className}`}
        {...rest}
      />
      <div className="flex items-center justify-between gap-2">
        {error ? (
          <span className="text-[12px] text-[#C0262D]">{error}</span>
        ) : help ? (
          <span className="text-[12px] text-secondary dark:text-secondary-dark">{help}</span>
        ) : (
          <span />
        )}
        {maxCount !== undefined && (
          <span className="text-[12px] text-secondary dark:text-secondary-dark tabular-nums">
            {currentLength} / {maxCount}
          </span>
        )}
      </div>
    </div>
  );
}

export default TextArea;
