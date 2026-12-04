import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options?: SelectOption[];
  error?: string;
  onLilacPanel?: boolean;
}

export function Select({
  label,
  options,
  error,
  onLilacPanel = false,
  id,
  className = '',
  children,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label
        htmlFor={selectId}
        className="text-[14px] font-semibold text-ink dark:text-ground"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error) || undefined}
          className={`w-full h-[52px] pl-3.5 pr-10 rounded-input text-[15px] appearance-none bg-surface text-ink focus:outline-none focus:ring-[3px] focus:ring-accent/20 dark:bg-surface-dark dark:text-ground ${
            onLilacPanel
              ? 'border-0'
              : error
                ? 'border border-[#C0262D]'
                : 'border border-border dark:border-line-dark focus:border-accent'
          } ${className}`}
          {...rest}
        >
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <ChevronDown
          className="w-[18px] h-[18px] text-secondary pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>
      {error && <span className="text-[12px] text-[#C0262D]">{error}</span>}
    </div>
  );
}

export default Select;
