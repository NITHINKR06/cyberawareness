import React, { useRef } from 'react';

export interface TabItem {
  id: string;
  label: string;
  count?: number | string;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: 'pills' | 'segmented' | 'counted';
  onSurface?: boolean;
  ariaLabel?: string;
}

export function Tabs({
  items,
  value,
  onChange,
  variant = 'pills',
  onSurface = false,
  ariaLabel = 'Tabs',
}: TabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % items.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + items.length) % items.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = items.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      onChange(items[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  if (variant === 'segmented') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex items-center bg-ground dark:bg-surface-dark rounded-full p-1"
      >
        {items.map((item, idx) => {
          const selected = item.id === value;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              role="tab"
              type="button"
              tabIndex={selected ? 0 : -1}
              aria-selected={selected}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`h-9 px-4 rounded-full text-[14px] transition-colors whitespace-nowrap walrus-focus ${
                selected
                  ? 'bg-ink text-surface font-semibold dark:bg-ground dark:text-ink'
                  : 'text-ink/80 hover:text-ink font-medium dark:text-secondary-dark dark:hover:text-ground'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'counted') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar"
      >
        {items.map((item, idx) => {
          const selected = item.id === value;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              role="tab"
              type="button"
              tabIndex={selected ? 0 : -1}
              aria-selected={selected}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`h-[38px] px-3.5 rounded-full inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap transition-colors walrus-focus ${
                selected
                  ? 'bg-ink text-surface font-semibold dark:bg-ground dark:text-ink'
                  : 'bg-ground text-ink hover:bg-border/50 font-medium dark:bg-surface-dark dark:text-ground dark:hover:bg-line-dark'
              }`}
            >
              <span>{item.label}</span>
              {item.count !== undefined && (
                <b className="font-semibold tabular-nums">{item.count}</b>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full"
    >
      {items.map((item, idx) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            role="tab"
            type="button"
            tabIndex={selected ? 0 : -1}
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`h-9 px-3.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors walrus-focus ${
              selected
                ? 'bg-ink text-surface dark:bg-ground dark:text-ink'
                : onSurface
                  ? 'bg-ground text-ink hover:bg-border/50 dark:bg-surface-dark dark:text-ground'
                  : 'bg-surface text-ink hover:bg-line dark:bg-surface-dark dark:text-ground'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
