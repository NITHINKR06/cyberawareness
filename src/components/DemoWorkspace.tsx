import { ArrowRight, BookOpen, Clock, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function DemoWorkspace() {
  const { t } = useTranslation();
  const metrics = [
    { label: t('demoWorkspace.points', 'Points'), value: 150 },
    { label: t('demoWorkspace.lessons', 'Lessons completed'), value: 2 },
    { label: t('demoWorkspace.scenarios', 'Scenarios played'), value: 1 },
  ];
  const activities = [
    { label: t('nav.scamAnalyzer'), path: '/analyzer', icon: Search },
    { label: t('modules.title'), path: '/modules', icon: BookOpen },
    { label: t('nav.timeMachine'), path: '/timemachine', icon: Clock },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-2xl bg-gradient-to-br from-teal-950 to-slate-900 p-5 text-white sm:p-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t('demoWorkspace.title', 'Demo workspace')}
        </h1>
        <p className="mt-2 max-w-lg text-sm text-teal-100 sm:text-base">
          {t('demoWorkspace.description', 'Explore a sample account. Activities are open to guests and do not update these sample totals.')}
        </p>
        <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
          {metrics.map(({ label, value }) => (
            <div key={label} className="rounded-lg border border-white/20 p-2.5 sm:p-4">
              <dt className="text-xs text-teal-100 sm:text-sm">{label}</dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="demo-activities">
        <h2 id="demo-activities" className="mb-3 text-lg font-bold">
          {t('demoWorkspace.explore', 'Try an activity')}
        </h2>
        <ul className="grid gap-2 sm:grid-cols-3">
          {activities.map(({ label, path, icon: Icon }) => (
            <li key={path}>
              <Link to={path} className="flex h-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 font-semibold hover:border-teal-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500">
                <Icon className="size-5 shrink-0 text-teal-600 dark:text-teal-300" aria-hidden="true" />
                {label}
                <ArrowRight className="ml-auto size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
