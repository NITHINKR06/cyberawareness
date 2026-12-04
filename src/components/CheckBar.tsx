import React, { useId, useState } from 'react';
import { Camera } from 'lucide-react';

export interface CheckBarProps {
  size?: 'default' | 'hero' | 'compact';
  value?: string;
  onChange?: (val: string) => void;
  onSubmit: (val: string) => void;
  onUploadClick?: () => void;
  placeholder?: string;
  buttonLabel?: string;
  samples?: Array<{ label: string; value: string }>;
}

export function CheckBar({
  size = 'default',
  value: controlledValue,
  onChange,
  onSubmit,
  onUploadClick,
  placeholder,
  buttonLabel,
  samples,
}: CheckBarProps) {
  const [internalValue, setInternalValue] = useState('');
  const inputId = useId();
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const setValue = (next: string) => {
    if (onChange) onChange(next);
    else setInternalValue(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value.trim());
  };

  const defaultPlaceholder =
    size === 'compact'
      ? 'Paste anything to check…'
      : 'Paste a message, link or phone number — we’ll tell you if it’s a scam';

  return (
    <div className="flex flex-col gap-3 w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex items-center gap-2 bg-surface rounded-full dark:bg-surface-dark ${
          size === 'hero'
            ? 'h-[76px] p-2.5 pl-7 shadow-float'
            : size === 'compact'
              ? 'h-14 pl-[18px] pr-[7px] border border-line dark:border-line-dark'
              : 'h-16 p-2 pl-6 border border-border dark:border-line-dark'
        }`}
      >
        <label htmlFor={inputId} className="sr-only">
          Paste a message, link or phone number to check
        </label>
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder || defaultPlaceholder}
          className={`flex-1 min-w-0 bg-transparent border-0 text-ink placeholder:text-secondary focus:outline-none dark:text-ground dark:placeholder:text-secondary-dark ${
            size === 'hero' ? 'text-[17px]' : size === 'compact' ? 'text-[15px]' : 'text-[16px]'
          }`}
        />

        {onUploadClick && size !== 'compact' && (
          <button
            type="button"
            onClick={onUploadClick}
            aria-label="Upload a screenshot"
            className="w-12 h-12 rounded-full bg-ground text-ink flex items-center justify-center shrink-0 hover:bg-border/60 transition-colors dark:bg-line-dark dark:text-ground walrus-focus"
          >
            <Camera className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}

        <button
          type="submit"
          className={`rounded-full bg-ink text-surface font-semibold shrink-0 hover:bg-[#2E3238] active:scale-[0.97] transition-all dark:bg-ground dark:text-ink walrus-focus ${
            size === 'hero'
              ? 'h-14 px-7 text-[16px]'
              : size === 'compact'
                ? 'h-10 px-[18px] text-[14px]'
                : 'h-12 px-6 text-[15px]'
          }`}
        >
          {buttonLabel || (size === 'compact' ? 'Check' : 'Check it')}
        </button>
      </form>

      {samples && samples.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 px-1">
          <span className="text-[12px] text-secondary dark:text-secondary-dark">Try one:</span>
          {samples.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => setValue(sample.value)}
              className="h-8 px-2.5 rounded-full border border-border text-[12px] font-semibold text-ink hover:bg-surface transition-colors dark:border-line-dark dark:text-ground dark:hover:bg-surface-dark walrus-focus"
            >
              {sample.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CheckBar;
