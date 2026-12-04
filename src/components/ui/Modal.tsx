import React, { useEffect, useId } from 'react';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  actions: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  actions,
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(20,22,26,0.45)] flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-[440px] bg-surface rounded-4xl p-7 flex flex-col gap-3.5 shadow-overlay dark:bg-surface-dark"
      >
        <h3
          id={titleId}
          className="font-display text-[26px] font-bold tracking-[-0.03em] text-ink dark:text-ground m-0"
        >
          {title}
        </h3>
        {description && (
          <p className="text-[15px] text-secondary dark:text-secondary-dark leading-[1.5] m-0">
            {description}
          </p>
        )}
        {children}
        <div className="flex flex-wrap justify-end gap-2 pt-1.5">{actions}</div>
      </div>
    </div>
  );
}

export default Modal;
