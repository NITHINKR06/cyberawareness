import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { learningModules, quizzes } from '../data/mockData';
import { userService } from '../services/backendApi';
import { updateDoc, doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import RouteStop from './learn/RouteStop';
import QuizOption, { QuizOptionState } from './learn/QuizOption';
import { AnchorTile, BackLink, Button, Card, FilterChip, PageHeader, Progress } from './ui';

export default function LearningModules() {
  const { user, refreshUser } = useAuth();
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<string>('All');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [completedModuleIds, setCompletedModuleIds] = useState<Set<string>>(new Set());
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const loadCompletedModules = async () => {
      if (!user?.id) return;
      try {
        const userDoc = await getDoc(doc(db, 'users', user.id));
        if (userDoc.exists()) {
          const completed = userDoc.data().completedModules || [];
          setCompletedModuleIds(new Set(completed));
        }
      } catch (error) {
        console.error('Error loading completed modules:', error);
      }
    };
    loadCompletedModules();
  }, [user?.id]);

  const module = selectedModuleId
    ? learningModules.find((m) => m.id === selectedModuleId)
    : null;
  const moduleQuizzes = module
    ? quizzes.filter((q) => q.moduleId === module.id || q.moduleId === module.difficulty)
    : [];

  const handleSelectModule = (id: string) => {
    setSelectedModuleId(id);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setQuizCompleted(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswers[currentQuestion] !== undefined) return;
    const next = [...selectedAnswers];
    next[currentQuestion] = answerIndex;
    setSelectedAnswers(next);
  };

  const handleNextQuestion = async () => {
    if (currentQuestion < moduleQuizzes.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      return;
    }

    setQuizCompleted(true);
    const correctAnswers = selectedAnswers.filter(
      (a, i) => a === moduleQuizzes[i]?.correctAnswer
    ).length;

    if (user && module && !completedModuleIds.has(module.id)) {
      setIsUpdating(true);
      try {
        try {
          await userService.completeModule(module.id, correctAnswers, moduleQuizzes.length);
        } catch (backendError) {
          console.warn('Backend update failed:', backendError);
        }

        const totalPoints = moduleQuizzes.reduce((sum, q) => sum + q.points, 0);
        const userRef = doc(db, 'users', user.id);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          const currentPoints = userSnap.data().totalPoints || 0;
          const currentCompleted = userSnap.data().completedModules || [];
          await updateDoc(userRef, {
            totalPoints: currentPoints + totalPoints,
            completedModules: [...currentCompleted, module.id],
          });
        }
        setCompletedModuleIds((prev) => new Set([...prev, module.id]));
        await refreshUser();
      } catch (error) {
        console.error('Error completing module:', error);
      } finally {
        setIsUpdating(false);
      }
    }
  };

  if (module) {
    const activeQuiz = moduleQuizzes[currentQuestion];
    const picked = selectedAnswers[currentQuestion];
    const hasAnswered = picked !== undefined;
    const isCorrect = activeQuiz ? picked === activeQuiz.correctAnswer : false;

    return (
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <nav aria-label="Lessons in this module" className="lg:col-span-3 flex flex-col gap-1">
            <div className="mb-3">
              <BackLink to="/app/modules" label="Your route" />
            </div>
            <button
              type="button"
              onClick={() => setSelectedModuleId(null)}
              className="text-left text-[13px] font-semibold uppercase tracking-[0.06em] text-mint-ink mb-2 dark:text-mint-ink-dark"
            >
              {module.title}
            </button>
            {learningModules.map((m, idx) => {
              const done = completedModuleIds.has(m.id);
              const cur = m.id === module.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectModule(m.id)}
                  className={`flex items-center gap-3 min-h-[44px] px-3 rounded-row text-left text-[14px] transition-colors ${
                    cur
                      ? 'bg-surface font-semibold text-ink dark:bg-surface-dark dark:text-ground'
                      : 'text-secondary hover:bg-surface/60 dark:text-secondary-dark'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ${
                      done
                        ? 'bg-mint-ink text-surface'
                        : cur
                          ? 'bg-walrus-green text-surface'
                          : 'bg-surface text-secondary dark:bg-surface-dark'
                    }`}
                  >
                    {done ? '✓' : idx + 1}
                  </span>
                  <span className="truncate">{m.title}</span>
                </button>
              );
            })}
          </nav>

          <article className="lg:col-span-9 flex flex-col gap-4">
            <section className="bg-surface rounded-3xl p-6 md:p-8 flex flex-col gap-5 dark:bg-surface-dark">
              <span className="text-[13px] text-secondary dark:text-secondary-dark">
                {module.difficulty} · {module.duration || '6 min read'}
              </span>
              <h1 className="font-display text-[32px] md:text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-ground m-0">
                {module.title}
              </h1>
              <p className="text-[16px] leading-[1.6] text-ink dark:text-ground m-0">
                {module.description}
              </p>
              <div className="bg-mint rounded-2xl p-4 text-[15px] text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark">
                <b className="font-semibold">Rule to remember:</b> Never share an OTP, PIN, or
                screen-share code to “receive” money or verify an account.
              </div>
            </section>

            {moduleQuizzes.length > 0 && (
              <section className="bg-surface rounded-3xl p-6 md:p-8 flex flex-col gap-4 dark:bg-surface-dark">
                {quizCompleted ? (
                  <div className="flex flex-col gap-3 items-start">
                    <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-mint-ink dark:text-mint-ink-dark">
                      MODULE COMPLETE
                    </span>
                    <h2 className="font-display text-[26px] font-bold text-ink dark:text-ground m-0">
                      Nice work — stop finished!
                    </h2>
                    <Button onClick={() => setSelectedModuleId(null)}>Back to route</Button>
                  </div>
                ) : (
                  activeQuiz && (
                    <>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-mint-ink dark:text-mint-ink-dark">
                          QUICK QUIZ · {currentQuestion + 1} OF {moduleQuizzes.length}
                        </span>
                        <Progress
                          variant="segments"
                          segmentsTotal={moduleQuizzes.length}
                          segmentsDone={currentQuestion + (hasAnswered ? 1 : 0)}
                        />
                      </div>

                      <h2 className="font-display text-[24px] md:text-[26px] font-bold leading-[1.2] text-ink dark:text-ground m-0">
                        {activeQuiz.question}
                      </h2>

                      <div role="radiogroup" className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {activeQuiz.options.map((opt, idx) => {
                          let state: QuizOptionState = 'default';
                          if (hasAnswered) {
                            if (idx === activeQuiz.correctAnswer) state = 'correct';
                            else if (idx === picked) state = 'wrong';
                          } else if (picked === idx) {
                            state = 'selected';
                          }
                          return (
                            <QuizOption
                              key={idx}
                              letter={'ABCD'[idx] || String(idx + 1)}
                              text={opt}
                              state={state}
                              disabled={hasAnswered}
                              onClick={() => handleAnswerSelect(idx)}
                            />
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <div
                          className={`p-4 rounded-2xl text-[15px] leading-[1.5] ${
                            isCorrect
                              ? 'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark'
                              : 'bg-rose text-rose-ink dark:bg-rose-dark dark:text-rose-ink-dark'
                          }`}
                        >
                          <b className="font-semibold">
                            {isCorrect ? 'Correct.' : 'Not quite.'}
                          </b>{' '}
                          {activeQuiz.explanation ||
                            'Any request asking for your PIN or OTP is a scam attempt.'}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <span className="text-[14px] text-secondary dark:text-secondary-dark">
                          Finish all {moduleQuizzes.length} for{' '}
                          <b className="text-ink dark:text-ground">
                            +{moduleQuizzes.reduce((s, q) => s + q.points, 0)} pts
                          </b>
                        </span>
                        <Button
                          disabled={!hasAnswered || isUpdating}
                          onClick={handleNextQuestion}
                        >
                          {currentQuestion < moduleQuizzes.length - 1
                            ? 'Next question'
                            : isUpdating
                              ? 'Saving…'
                              : 'Finish module'}
                        </Button>
                      </div>
                    </>
                  )
                )}
              </section>
            )}
          </article>
        </div>
      </div>
    );
  }

  const filteredModules = learningModules.filter((m) => {
    if (levelFilter === 'All') return true;
    return m.difficulty.toLowerCase() === levelFilter.toLowerCase();
  });

  const firstUnfinishedIdx = filteredModules.findIndex((m) => !completedModuleIds.has(m.id));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Your learning route"
        subline={`${learningModules.length} stops, from first scam basics to safe shopping. Each stop ends with a short quiz.`}
        actions={
          <div role="group" aria-label="Filter by level" className="flex flex-wrap gap-1.5">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
              <FilterChip
                key={lvl}
                selected={levelFilter === lvl}
                onClick={() => setLevelFilter(lvl)}
              >
                {lvl}
              </FilterChip>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <ol className="lg:col-span-8 relative list-none p-0 m-0 flex flex-col gap-4">
          <span
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-5 bottom-5 border-l-[3px] border-dashed border-[#9ED9B6] -translate-x-px"
          />
          {filteredModules.map((mod, idx) => {
            const done = completedModuleIds.has(mod.id);
            const isCurrent = idx === (firstUnfinishedIdx === -1 ? 0 : firstUnfinishedIdx);
            return (
              <li key={mod.id}>
                <RouteStop
                  index={idx + 1}
                  title={mod.title}
                  subtitle={mod.description}
                  meta={`${mod.difficulty} · ${mod.duration || '6 min'}`}
                  progress={done ? 100 : isCurrent ? 60 : 0}
                  status={done ? 'done' : isCurrent ? 'current' : 'upcoming'}
                  side={idx % 2 === 0 ? 'left' : 'right'}
                  onClick={() => handleSelectModule(mod.id)}
                />
              </li>
            );
          })}
        </ol>

        <aside className="lg:col-span-4 flex flex-col gap-4">
          <AnchorTile
            kicker="THIS WEEK"
            value={`${Math.min(3, completedModuleIds.size)} of 3`}
            footnote="lessons toward your weekly goal"
          >
            <Progress
              variant="segments"
              segmentsTotal={3}
              segmentsDone={Math.min(3, completedModuleIds.size)}
            />
          </AnchorTile>

          <Card title="Works offline">
            <p className="text-[14px] text-secondary dark:text-secondary-dark leading-[1.5] m-0">
              Install WALRUS on your phone and finished modules stay readable without data.
            </p>
            <div className="pt-2">
              <Button variant="secondary" size="sm">
                Install app
              </Button>
            </div>
          </Card>

          <section className="bg-mint rounded-3xl p-6 flex flex-col gap-2 dark:bg-mint-dark">
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-mint-ink dark:text-mint-ink-dark">
              TIP OF THE DAY
            </span>
            <p className="text-[15px] leading-[1.5] text-ink dark:text-ground m-0">
              You never need to enter your UPI PIN to <b className="font-semibold">receive</b>{' '}
              money. A PIN request means money is leaving.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
