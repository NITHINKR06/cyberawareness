import React from 'react';

export interface PostCardProps {
  author: string;
  timeAgo: string;
  place?: string;
  topic?: string;
  verified?: boolean;
  title: string;
  excerpt: string;
  votes: number;
  voted?: boolean;
  commentCount: number;
  onVote?: () => void;
  onCommentClick?: () => void;
  onShareClick?: () => void;
  onFlagClick?: () => void;
  children?: React.ReactNode;
}

export function PostCard({
  author,
  timeAgo,
  place,
  topic,
  verified = false,
  title,
  excerpt,
  votes,
  voted = false,
  commentCount,
  onVote,
  onCommentClick,
  onShareClick,
  onFlagClick,
  children,
}: PostCardProps) {
  const initial = (author?.[0] || 'U').toUpperCase();

  return (
    <article className="bg-surface rounded-3xl p-5 md:p-6 flex gap-4 dark:bg-surface-dark">
      <div className="flex flex-col items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={onVote}
          aria-label={voted ? 'Remove upvote' : 'Upvote post'}
          aria-pressed={voted}
          className={`w-11 h-9 rounded-row flex items-center justify-center text-[14px] transition-colors walrus-focus ${
            voted
              ? 'bg-ink text-surface dark:bg-ground dark:text-ink'
              : 'bg-peach text-peach-ink hover:bg-[#FFD1B5] dark:bg-peach-dark dark:text-peach-ink-dark'
          }`}
        >
          ▲
        </button>
        <b className="font-display text-[18px] font-bold text-ink dark:text-ground tabular-nums">
          {votes}
        </b>
      </div>

      <div className="flex-1 min-w-0 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-secondary dark:text-secondary-dark">
          <span className="w-7 h-7 rounded-full bg-peach text-peach-ink flex items-center justify-center font-semibold text-[12px] dark:bg-peach-dark dark:text-peach-ink-dark">
            {initial}
          </span>
          <b className="text-ink dark:text-ground font-semibold">{author}</b>
          <span>· {timeAgo}</span>
          {place && <span>· {place}</span>}
          {topic && (
            <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-ground text-ink dark:bg-line-dark dark:text-ground">
              {topic}
            </span>
          )}
          {verified && (
            <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark">
              ✓ Verified by moderators
            </span>
          )}
        </div>

        <h3 className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink dark:text-ground m-0">
          {title}
        </h3>

        <p className="text-[15px] leading-[1.55] text-[#2E3238] dark:text-secondary-dark m-0">
          {excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onCommentClick}
            className="h-9 px-3 rounded-full bg-ground text-[13px] font-semibold text-ink hover:bg-border/60 dark:bg-line-dark dark:text-ground walrus-focus"
          >
            {commentCount} comments
          </button>
          {onShareClick && (
            <button
              type="button"
              onClick={onShareClick}
              className="h-9 px-3 rounded-full bg-ground text-[13px] font-semibold text-ink hover:bg-border/60 dark:bg-line-dark dark:text-ground walrus-focus"
            >
              Share
            </button>
          )}
          {onFlagClick && (
            <button
              type="button"
              onClick={onFlagClick}
              className="h-9 px-2 text-[13px] font-semibold text-secondary hover:text-ink underline underline-offset-[3px] dark:text-secondary-dark walrus-focus"
            >
              Flag post
            </button>
          )}
        </div>

        {children && (
          <div className="mt-2 p-3.5 rounded-2xl bg-ground dark:bg-ground-dark">
            {children}
          </div>
        )}
      </div>
    </article>
  );
}

export default PostCard;
