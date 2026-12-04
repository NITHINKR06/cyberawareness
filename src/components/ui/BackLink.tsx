import React from 'react';
import { Link } from 'react-router-dom';

export interface BackLinkProps {
  to: string;
  label: string;
}

export function BackLink({ to, label }: BackLinkProps) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink hover:text-accent transition-colors dark:text-ground dark:hover:text-accent-dark walrus-focus rounded-md w-fit"
    >
      <span aria-hidden="true">←</span>
      <span>{label}</span>
    </Link>
  );
}

export default BackLink;
