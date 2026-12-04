import React from 'react';

export type QuizOptionState = 'default' | 'selected' | 'correct' | 'wrong';

export interface QuizOptionProps {
  letter: string;
  text: string;
  state?: QuizOptionState;
  onClick?: () => void;
  disabled?: boolean;
}

export function QuizOption({
  letter,
  text,
  state = 'default',
  onClick,
  disabled = false,
}: QuizOptionProps) {
  const stateClasses: Record<QuizOptionState, string> = {
    default:
      'bg-ground border-2 border-transparent hover:border-ink dark:bg-surface-dark dark:hover:border-ground',
    selected: 'bg-surface border-2 border-ink dark:bg-surface-dark dark:border-ground',
    correct:
      'bg-mint border-2 border-mint-ink text-mint-ink dark:bg-mint-dark dark:border-mint-ink-dark dark:text-mint-ink-dark',
    wrong:
      'bg-rose border-2 border-rose-ink text-rose-ink dark:bg-rose-dark dark:border-rose-ink-dark dark:text-rose-ink-dark',
  };

  return (
    <button
      type="button"
      role="radio"
      aria-checked={state === 'selected' || state === 'correct' || state === 'wrong'}
      disabled={disabled}
      onClick={onClick}
      className={`w-full min-h-[56px] px-4 py-2.5 rounded-2xl flex items-center gap-3 text-left text-[15px] transition-colors walrus-focus ${
        stateClasses[state]
      } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
    >
      <span className="w-7 h-7 shrink-0 rounded-full bg-surface text-ink flex items-center justify-center text-[13px] font-semibold dark:bg-ground">
        {letter}
      </span>
      <span className="font-medium leading-snug">{text}</span>
    </button>
  );
}

export default QuizOption;
