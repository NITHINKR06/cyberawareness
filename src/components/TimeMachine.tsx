import { useState } from 'react';
import EraCard from './timeMachine/EraCard';
import InteractiveStoryline from './timeMachine/InteractiveStoryline';
import { Button, Chip, PageHeader, StepTracker } from './ui';

interface EraScenario {
  title: string;
  meta: string;
  method: string;
  headline: string;
  steps: Array<{ caption: string; label: string }>;
  flags: string[];
  prevent: string[];
}

interface EraData {
  year: '2015' | '2025' | '2035';
  name: string;
  description: string;
  tintBg: string;
  scenarios: EraScenario[];
}

const ERAS: EraData[] = [
  {
    year: '2015',
    name: 'Classic scams',
    description: 'Email lotteries, fake bank notices and simple social engineering.',
    tintBg: 'bg-butter dark:bg-butter-dark',
    scenarios: [
      {
        title: 'Fake bank notification',
        meta: 'Email · password theft',
        method: 'Fake bank notification email',
        headline: 'An email that looked like your bank asked you to “verify” your account',
        steps: [
          { caption: 'Day 1', label: 'Mass email sent' },
          { caption: 'Day 1', label: 'Link to look-alike site' },
          { caption: 'Day 2', label: 'Password entered' },
          { caption: 'Day 3', label: 'Account emptied' },
        ],
        flags: ['Generic greeting', 'Spelling mistakes', 'Urgent deadline', 'Odd sender address'],
        prevent: ['Type the bank URL yourself', 'Never click email links', 'Turn on SMS alerts'],
      },
      {
        title: 'Lottery winner call',
        meta: 'Phone · processing fee',
        method: 'Advance fee fraud',
        headline: 'A caller promised a cash prize if you paid a small “tax” first',
        steps: [
          { caption: 'Day 1', label: 'Congratulations call' },
          { caption: 'Day 1', label: 'Fee requested' },
          { caption: 'Day 2', label: 'More charges added' },
          { caption: 'Day 3', label: 'Number disconnected' },
        ],
        flags: ['You never entered', 'Upfront fee required', 'Secrecy requested'],
        prevent: ['Real prizes never charge fees', 'Hang up and block'],
      },
    ],
  },
  {
    year: '2025',
    name: 'Modern threats',
    description: 'AI-written messages, deepfake calls and very personal attacks.',
    tintBg: 'bg-peach dark:bg-peach-dark',
    scenarios: [
      {
        title: 'AI video call from “your boss”',
        meta: 'Deepfake · urgent transfer',
        method: 'AI-generated video call impersonation',
        headline: 'A video call from someone who looked and sounded exactly like your manager',
        steps: [
          { caption: 'Week 1', label: 'Social media studied' },
          { caption: 'Week 2', label: 'Persona created' },
          { caption: 'Week 3', label: 'Voice and face cloned' },
          { caption: 'Day 0', label: 'Urgent call made' },
        ],
        flags: [
          'Perfect grammar and personal details',
          'Realistic cloned voice',
          'Pressure to act alone',
          'Payment to a new account',
        ],
        prevent: [
          'Call back on a known number',
          'Agree a family code word',
          'Slow down any urgent payment',
        ],
      },
      {
        title: 'Digital arrest call',
        meta: 'Video · fake police',
        method: 'Fake authority intimidation',
        headline: 'Scammers in fake uniforms kept victims on video claiming a parcel had drugs',
        steps: [
          { caption: 'Hour 1', label: 'Courier claim call' },
          { caption: 'Hour 2', label: 'Video “interrogation”' },
          { caption: 'Hour 3', label: 'Bail transfer demanded' },
          { caption: 'Day 1', label: 'Funds laundered' },
        ],
        flags: ['Police never investigate on WhatsApp', 'Demand to stay on video', 'Urgent transfer'],
        prevent: ['Disconnect immediately', 'Call 1930 to verify'],
      },
    ],
  },
  {
    year: '2035',
    name: 'Future frauds',
    description: 'Quantum-cracked encryption and AI agents talking to AI agents.',
    tintBg: 'bg-lilac dark:bg-lilac-dark',
    scenarios: [
      {
        title: 'Harvest now, decrypt later',
        meta: 'Old data unlocked',
        method: 'Quantum algorithm exploitation',
        headline: 'Messages you encrypted years ago are opened and used to impersonate you',
        steps: [
          { caption: '2026', label: 'Encrypted data stolen' },
          { caption: '2033', label: 'Quantum key break' },
          { caption: '2035', label: 'Private chats read' },
          { caption: '2035', label: 'Tailored scam sent' },
        ],
        flags: ['Scammer knows old private details', 'Your AI agent acting oddly', 'Synthetic identity'],
        prevent: ['Post-quantum encryption', 'Limits on what AI agents may pay', 'Digital identity protection'],
      },
    ],
  },
];

export default function TimeMachine() {
  const [eraIdx, setEraIdx] = useState(1);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [playingStory, setPlayingStory] = useState(false);

  const era = ERAS[eraIdx];
  const scenario = era.scenarios[scenarioIdx] || era.scenarios[0];

  if (playingStory) {
    return (
      <div className="flex flex-col gap-5">
        <div>
          <Button variant="secondary" size="sm" onClick={() => setPlayingStory(false)}>
            ← Back to {era.year}
          </Button>
        </div>
        <InteractiveStoryline
          scenario={{
            id: scenarioIdx + 1,
            name: scenario.title,
            year: Number(era.year),
            description: scenario.headline,
          }}
          onComplete={() => setPlayingStory(false)}
          onBack={() => setPlayingStory(false)}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Time Machine"
        subline="See how the same tricks changed shape over twenty years — and where they’re heading."
      />

      <div role="tablist" aria-label="Era" className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {ERAS.map((item, idx) => (
          <EraCard
            key={item.year}
            year={item.year}
            title={item.name}
            description={item.description}
            selected={idx === eraIdx}
            onSelect={() => {
              setEraIdx(idx);
              setScenarioIdx(0);
            }}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <section className="lg:col-span-4 flex flex-col gap-2.5">
          <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground m-0 mb-1">
            Scenarios from {era.year}
          </h2>
          {era.scenarios.map((item, idx) => {
            const active = idx === scenarioIdx;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setScenarioIdx(idx)}
                className={`text-left flex flex-col gap-1 px-5 py-[18px] rounded-card-sm border-2 transition-colors walrus-focus ${
                  active
                    ? `${era.tintBg} border-ink dark:border-ground`
                    : 'bg-surface border-transparent hover:bg-surface/80 dark:bg-surface-dark'
                }`}
              >
                <span className="text-[15px] font-semibold text-ink dark:text-ground">
                  {item.title}
                </span>
                <span className="text-[13px] text-secondary dark:text-secondary-dark">
                  {item.meta}
                </span>
              </button>
            );
          })}
        </section>

        <section className="lg:col-span-8 bg-surface rounded-4xl p-6 md:p-8 flex flex-col gap-6 dark:bg-surface-dark">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1.5 max-w-[560px]">
              <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-secondary dark:text-secondary-dark">
                HOW IT WORKED · {scenario.method}
              </span>
              <h3 className="font-display text-[26px] md:text-[30px] font-bold leading-[1.1] text-ink dark:text-ground m-0">
                {scenario.headline}
              </h3>
            </div>
            <Button size="sm" onClick={() => setPlayingStory(true)}>
              Play the story
            </Button>
          </div>

          <StepTracker variant="bars" steps={scenario.steps} currentStep={4} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2.5">
              <h4 className="font-display text-[18px] font-bold text-ink dark:text-ground m-0">
                Red flags
              </h4>
              <div className="flex flex-wrap gap-2">
                {scenario.flags.map((flag) => (
                  <Chip key={flag} tone="scam">
                    {flag}
                  </Chip>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <h4 className="font-display text-[18px] font-bold text-ink dark:text-ground m-0">
                What protects you
              </h4>
              <div className="flex flex-wrap gap-2">
                {scenario.prevent.map((item) => (
                  <Chip key={item} tone="safe">
                    {item}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
