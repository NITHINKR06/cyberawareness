import { ArrowRight, BookOpen, ChevronDown, Clock, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function GuestAnalyzerDemo() {
  const { t } = useTranslation();

  return (
    <section className="mb-6 overflow-hidden rounded-2xl bg-slate-950 text-white ring-1 ring-white/10 sm:mb-8">
      <div className="grid items-start gap-6 bg-gradient-to-br from-teal-950 via-slate-950 to-slate-900 p-4 sm:p-8 lg:grid-cols-[1fr_1fr] lg:p-10">
        <div className="min-w-0">
          <h1 className="max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t('guestDemo.title')}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            {t('guestDemo.description')}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
            <Link to="/modules" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-sm font-semibold hover:bg-white/10">
              <BookOpen className="size-4 shrink-0 text-teal-300" aria-hidden="true" />
              {t('guestDemo.lessons')}
            </Link>
            <Link to="/timemachine" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-sm font-semibold hover:bg-white/10">
              <Clock className="size-4 shrink-0 text-teal-300" aria-hidden="true" />
              {t('guestDemo.scenario')}
            </Link>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-white/15 bg-slate-900 p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-teal-200">
            <MessageSquare className="size-4 shrink-0" aria-hidden="true" />
            {t('guestDemo.sampleTitle')}
          </h2>
          <blockquote className="mt-3 border-l-2 border-teal-400/50 pl-3 text-sm leading-relaxed text-slate-100">
            {t('guestDemo.sampleMessage')}
          </blockquote>

          <details className="group mt-4">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg bg-teal-300 px-3 py-2 text-sm font-bold text-teal-950 hover:bg-teal-200 [&::-webkit-details-marker]:hidden">
              {t('guestDemo.trySample')}
              <ChevronDown className="size-4 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="mt-4 border-t border-white/15 pt-4 text-sm">
              <h3 className="font-semibold text-amber-200">{t('guestDemo.verdict')}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-200">
                <li>{t('guestDemo.flagDeadline')}</li>
                <li>{t('guestDemo.flagPayment')}</li>
              </ul>
              <p className="mt-3 flex items-start gap-2 text-teal-200">
                <ArrowRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t('guestDemo.nextStep')}
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
