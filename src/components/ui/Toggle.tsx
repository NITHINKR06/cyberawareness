import React from 'react';

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: ToggleProps) {
  const switchEl = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`w-[52px] h-[30px] p-1 rounded-full inline-flex items-center shrink-0 transition-colors walrus-focus ${
        checked ? 'bg-walrus-green justify-end' : 'bg-[#C9CDD4] dark:bg-line-dark justify-start'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span className="w-[22px] h-[22px] rounded-full bg-surface shadow-sm" />
    </button>
  );

  if (!description) {
    return switchEl;
  }

  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-t border-line dark:border-line-dark">
      <div className="flex flex-col gap-0.5">
        <span className="text-[15px] font-semibold text-ink dark:text-ground">{label}</span>
        <span className="text-[13px] text-secondary dark:text-secondary-dark">{description}</span>
      </div>
      {switchEl}
    </div>
  );
}

export default Toggle;
