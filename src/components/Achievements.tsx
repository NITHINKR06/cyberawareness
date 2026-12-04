import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { badges, achievements } from '../data/mockData';
import { userService } from '../services/backendApi';
import Stamp from './rewards/Stamp';
import BadgeCard, { BadgeTier } from './rewards/BadgeCard';
import { Card, ListRow, PageHeader, Tabs } from './ui';

interface LeaderboardUser {
  id?: string;
  _id?: string;
  username: string;
  totalPoints: number;
}

const FALLBACK_LEADERS: LeaderboardUser[] = [
  { id: '1', username: 'CyberNinja', totalPoints: 2450 },
  { id: '2', username: 'SecureUser', totalPoints: 2100 },
  { id: '3', username: 'SafetyFirst', totalPoints: 1850 },
  { id: '4', username: 'GuardianPro', totalPoints: 1600 },
  { id: '5', username: 'PhishHunter', totalPoints: 1400 },
  { id: '7', username: 'ShieldMaster', totalPoints: 1200 },
  { id: '8', username: 'CyberWatch', totalPoints: 1050 },
  { id: '9', username: 'DataDefender', totalPoints: 900 },
];

export default function Achievements() {
  const { user } = useAuth();
  const [period, setPeriod] = useState<'week' | 'all'>('week');
  const [leaders, setLeaders] = useState<LeaderboardUser[]>(FALLBACK_LEADERS);

  useEffect(() => {
    userService
      .getLeaderboard?.()
      ?.then((res: { leaderboard?: LeaderboardUser[] }) => {
        if (Array.isArray(res?.leaderboard) && res.leaderboard.length > 0) {
          setLeaders(res.leaderboard);
        }
      })
      .catch(() => {});
  }, []);

  if (!user) return null;

  const userPoints = user.totalPoints || 0;
  const userLevel = Math.floor(userPoints / 250) + 1;
  const completedModules = Math.floor(userPoints / 150);

  const stampItems = achievements.map((a, idx) => {
    const unlocked =
      a.requirementType === 'points'
        ? userPoints >= a.requirementValue
        : a.requirementType === 'modules'
          ? completedModules >= a.requirementValue
          : (user.currentStreak || 0) >= a.requirementValue;
    const tilts = [-8, 5, -3, 7, -6, 4];
    return {
      id: a.id,
      name: a.name,
      desc: a.description,
      code: a.requirementType === 'streak' ? `${a.requirementValue}D` : String(a.requirementValue),
      dateOrProgress: unlocked ? 'EARNED' : `0 / ${a.requirementValue}`,
      unlocked,
      tilt: tilts[idx % tilts.length],
    };
  });

  const collectedCount = stampItems.filter((s) => s.unlocked).length;

  const mergedLeaders = [...leaders];
  if (!mergedLeaders.some((l) => l.username === user.username)) {
    mergedLeaders.push({
      id: user.id,
      username: `You (${user.username})`,
      totalPoints: userPoints,
    });
  }
  mergedLeaders.sort((a, b) => b.totalPoints - a.totalPoints);

  const top3 = mergedLeaders.slice(0, 3);
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);
  const restRows = mergedLeaders.slice(3, 9);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Your stamp book"
        subline={`${collectedCount} of ${stampItems.length} stamps collected. Every stamp is something you actually did.`}
        actions={
          <span className="font-display text-[20px] font-bold text-ink dark:text-ground tabular-nums">
            {userPoints.toLocaleString()} pts · Level {userLevel}
          </span>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label="Stamps"
          className="lg:col-span-8 bg-butter rounded-4xl p-6 md:p-8 flex flex-col gap-7 dark:bg-butter-dark"
        >
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground m-0">
              Achievements
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-5">
              {stampItems.map((item) => (
                <div key={item.id} className="flex flex-col items-center gap-1.5 text-center">
                  <Stamp
                    code={item.code}
                    label={item.name}
                    dateOrProgress={item.dateOrProgress}
                    collected={item.unlocked}
                    tiltDeg={item.tilt}
                  />
                  <span className="text-[12px] text-[#6B4E12] dark:text-butter-ink-dark max-w-[150px] leading-[1.4]">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t-2 border-dashed border-[#E6C766] pt-6 flex flex-col gap-4">
            <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground m-0">
              Point badges
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {badges.map((badge) => {
                const unlocked = userPoints >= badge.requirementPoints;
                const tier = (badge.tier || 'BRONZE').toUpperCase() as BadgeTier;
                return (
                  <BadgeCard
                    key={badge.id}
                    tier={tier}
                    title={badge.name}
                    subtitle={
                      unlocked
                        ? `${badge.requirementPoints.toLocaleString()} points`
                        : `${(badge.requirementPoints - userPoints).toLocaleString()} to go`
                    }
                    unlocked={unlocked}
                  />
                );
              })}
            </div>
          </div>
        </section>

        <Card
          title="Leaderboard"
          className="lg:col-span-4 rounded-4xl"
          action={
            <Tabs
              variant="segmented"
              ariaLabel="Leaderboard period"
              value={period}
              onChange={(val) => setPeriod(val as 'week' | 'all')}
              items={[
                { id: 'week', label: 'Week' },
                { id: 'all', label: 'All time' },
              ]}
            />
          }
        >
          <div className="flex items-end gap-2 h-[190px] pt-4 pb-2">
            {podiumOrder.map((entry) => {
              const rank = mergedLeaders.indexOf(entry) + 1;
              const height = rank === 1 ? 'h-[140px]' : rank === 2 ? 'h-[110px]' : 'h-[84px]';
              const bg =
                rank === 1
                  ? 'bg-butter dark:bg-butter-dark'
                  : rank === 2
                    ? 'bg-sky dark:bg-sky-dark'
                    : 'bg-peach dark:bg-peach-dark';
              return (
                <div key={entry.username} className="flex-1 flex flex-col items-center gap-1.5">
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-[14px] ${bg}`}
                  >
                    {entry.username[0]?.toUpperCase()}
                  </span>
                  <span className="text-[12px] font-semibold text-ink dark:text-ground truncate max-w-full">
                    {entry.username}
                  </span>
                  <div
                    className={`w-full ${height} rounded-t-[14px] rounded-b-[4px] flex flex-col items-center justify-center gap-0.5 ${bg}`}
                  >
                    <span className="font-display text-[24px] font-bold">{rank}</span>
                    <span className="text-[12px] tabular-nums">
                      {entry.totalPoints.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col">
            {restRows.map((entry, idx) => {
              const rank = idx + 4;
              const isYou = entry.username.startsWith('You (') || entry.username === user.username;
              return (
                <ListRow
                  key={`${entry.username}-${rank}`}
                  highlight={isYou}
                  leading={
                    <span className="w-6 text-[13px] text-secondary dark:text-secondary-dark tabular-nums">
                      {rank}
                    </span>
                  }
                  title={entry.username}
                  trailing={entry.totalPoints.toLocaleString()}
                />
              );
            })}
          </div>
        </Card>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            t: 'Finish modules',
            d: 'Pass a module quiz to unlock module stamps.',
            pts: '+40 per lesson',
            to: '/app/modules',
            bg: 'bg-mint dark:bg-mint-dark',
          },
          {
            t: 'Check messages',
            d: 'Every check you run adds to your points.',
            pts: '+5 per check',
            to: '/app/analyzer',
            bg: 'bg-sky dark:bg-sky-dark',
          },
          {
            t: 'Keep a streak',
            d: 'Learn something on 7 days in a row.',
            pts: '+50 at 7 days',
            to: '/app/dashboard',
            bg: 'bg-surface dark:bg-surface-dark',
          },
          {
            t: 'Report scams',
            d: 'Verified reports protect others and count double.',
            pts: '+30 per report',
            to: '/app/report',
            bg: 'bg-rose dark:bg-rose-dark',
          },
        ].map((way) => (
          <Link
            key={way.t}
            to={way.to}
            className={`${way.bg} rounded-[22px] p-5 min-h-[150px] flex flex-col gap-2 text-ink dark:text-ground no-underline walrus-focus`}
          >
            <span className="font-display text-[18px] font-bold">{way.t}</span>
            <span className="text-[13px] leading-[1.5]">{way.d}</span>
            <span className="mt-auto text-[13px] font-semibold">{way.pts} →</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
