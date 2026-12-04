import React, { useRef } from 'react';

export interface CodeInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
  label?: string;
}

export function CodeInput({
  length = 6,
  value,
  onChange,
  label = 'Verification code',
}: CodeInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, i) => value[i] || '');

  const handleChange = (idx: number, char: string) => {
    const clean = char.replace(/\D/g, '');
    if (!clean) {
      const next = digits.map((d, i) => (i === idx ? '' : d)).join('');
      onChange(next);
      return;
    }

    if (clean.length > 1) {
      const pasted = clean.slice(0, length);
      onChange(pasted);
      const focusIdx = Math.min(pasted.length, length - 1);
      refs.current[focusIdx]?.focus();
      return;
    }

    const nextDigits = [...digits];
    nextDigits[idx] = clean;
    onChange(nextDigits.join(''));
    if (idx < length - 1) {
      refs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[14px] font-semibold text-ink dark:text-ground">{label}</span>
      <div className="flex flex-wrap items-center gap-2">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={length}
            aria-label={`${label} digit ${idx + 1}`}
            value={digit}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className="w-12 h-14 border border-border rounded-input text-center text-[22px] font-semibold bg-surface text-ink focus:border-accent focus:outline-none focus:ring-[3px] focus:ring-accent/20 dark:bg-surface-dark dark:border-line-dark dark:text-ground"
          />
        ))}
      </div>
    </div>
  );
}

export default CodeInput;
