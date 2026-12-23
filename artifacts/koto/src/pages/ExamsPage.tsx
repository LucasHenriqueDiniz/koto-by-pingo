import { Link } from 'wouter';
import { countQuestions, mockExams } from '../data/mockExams';
import type { Section } from '../types/exams';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getExamAttempts } from '../services/progress/progress.local';
import { scoreAttempt } from '../services/exams/examRun';
import { ProgressBar } from '../components/ui/ProgressBar';
import { accuracyTone } from '../constants/tones';
import { useLocale, useStrings } from '../contexts/LocaleContext';

const ALL_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;
const SECTION_ICONS: Record<Section['type'], MaterialIconName> = {
  vocabulary: 'menu_book',
  grammar: 'rule',
  reading: 'article',
  listening: 'hearing',
};

export function ExamsPage() {
  const t = useStrings();
  const { locale } = useLocale();
  const hub = t.exams.hub;

  usePageSEO(hub.seoTitle, hub.seoDescription);

  const attempts = getExamAttempts();
  const sorted = [...attempts].sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''));

  const avgScore = attempts.length > 0
    ? Math.round(attempts.reduce((sum, a) => sum + scoreAttempt(a).percent, 0) / attempts.length)
    : 0;

  // One card per level that has an exam, easiest first. Levels without one are not shown.
  const examLevels = ALL_LEVELS.flatMap(level => mockExams.filter(exam => exam.level === level).slice(0, 1));
  const currentLevel = examLevels[0]?.level ?? 'N5';

  return (
    <div>
      <PageHeader
        title={hub.title}
        description={hub.description}
        crumbs={[{ label: t.common.nav.home, href: '/' }, { label: hub.title }]}
        art="/pingo-happy-360.webp"
      >
        <span className="pg-chip" data-tone="red">{t.exams.unofficial}</span>
        <span className="pg-chip">{hub.inspired}</span>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-hub">
        <div className="pg-hub-main">
          <section aria-labelledby="exams-choose">
            <h2 id="exams-choose" className="pg-section-title mb-4">{hub.chooseTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {examLevels.map(exam => {
                const recommended = exam.level === 'N5';
                const questionCount = countQuestions(exam);

                return (
                  <div
                    key={exam.id}
                    className={`pg-panel content-start ${recommended ? 'border-pg-sky-line shadow-[0_5px_0_var(--pg-sky-line)]' : ''}`}
                    data-testid={`exam-level-${exam.level}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[34px] font-black leading-none block text-pg-red">{exam.level}</span>
                        <span className="text-[14px] font-extrabold text-(--color-text-secondary)">{t.exams.levelNames[exam.level]}</span>
                      </div>
                      <span className="pg-icon-box" data-tone={recommended ? 'sky' : undefined}>
                        <MaterialIcon name="assignment" filled size={24} />
                      </span>
                    </div>

                    <ul className="grid gap-2">
                      {exam.sections.map(sec => (
                        <li key={sec.id} className="flex items-center justify-between gap-3 text-[14px]">
                          <span className="flex items-center gap-2 font-bold text-foreground">
                            <MaterialIcon name={SECTION_ICONS[sec.type]} size={18} className="text-pg-sky-ink" />
                            {sec.title[locale]}
                          </span>
                          <span className="font-bold text-(--color-text-secondary) tabular-nums">{sec.timeLimitMinutes ?? '—'}{hub.minutesUnit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-[14px] border-2 border-pg-line bg-pg-ice text-[13px] font-bold text-(--color-text-secondary)">
                      <MaterialIcon name="schedule" size={18} />
                      <span className="font-black text-foreground">{exam.estimatedMinutes}{hub.totalMinutesUnit}</span>
                      <span className="ml-auto">{questionCount}{t.exams.questionsUnit(questionCount)}</span>
                    </div>
                    <Link
                      href={`/simulados/${exam.slug}`}
                      className={`pg-btn pg-btn-block ${recommended ? 'pg-btn-primary' : 'pg-btn-sky'}`}
                    >
                      {hub.startNow}
                      <MaterialIcon name="arrow_forward" size={20} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>

          <AdSlot slot="banner" />

        {/* History */}
        {sorted.length > 0 && (
          <section aria-labelledby="exams-history" className="min-w-0">
            <h2 id="exams-history" className="pg-section-title mb-4">{hub.historyTitle}</h2>
            <div className="pg-card overflow-x-auto">
              <div className="min-w-[480px]">
              <div className="grid grid-cols-[1fr_1fr_1.4fr_64px] gap-2 px-5 py-3 border-b-2 border-pg-line bg-pg-ice pg-label text-[11px]">
                <span>{hub.historyColumns.exam}</span><span>{hub.historyColumns.date}</span><span>{hub.historyColumns.score}</span><span>{hub.historyColumns.correct}</span>
              </div>
              {sorted.slice(0, 8).map(a => {
                const exam = mockExams.find(e => e.id === a.examId);
                const date = a.completedAt ? new Date(a.completedAt).toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
                const { percent: score, basis } = scoreAttempt(a);
                return (
                  <div key={a.id} className="grid grid-cols-[1fr_1fr_1.4fr_64px] gap-2 px-5 py-3.5 border-b-2 border-pg-line last:border-b-0 items-center">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[16px] font-black text-pg-red">{exam?.level ?? '—'}</span>
                      <span className="text-[14px] font-bold text-foreground">{hub.historyExam}</span>
                    </div>
                    <span className="text-[14px] font-semibold text-(--color-text-secondary)">{date}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <ProgressBar value={score} tone={accuracyTone(score)} className="w-16" />
                        <span className="text-[14px] font-black text-foreground tabular-nums">{score}%</span>
                      </div>
                      <p className="mt-1 text-[12px] font-semibold leading-tight text-(--color-text-secondary)">{t.exams.results.scoreBasis[basis]}</p>
                    </div>
                    <span className="text-[14px] font-bold text-(--color-text-secondary) tabular-nums">{a.correctAnswers}/{a.totalQuestions}</span>
                  </div>
                );
              })}
              </div>
            </div>
          </section>
        )}

        <HubGuide guide={HUB_GUIDES.exams} />
        </div>

        <aside className="pg-hub-rail">
          <section className="pg-panel" aria-labelledby="exams-progress">
            <h2 id="exams-progress" className="pg-panel-title text-[17px]">
              <MaterialIcon name="bar_chart" size={24} className="text-pg-red" />
              {hub.heroTitle}
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <div className="pg-tile" data-tone="sky">
                <strong>{attempts.length}</strong>
                <span>{hub.examsTaken}</span>
              </div>
              <div className="pg-tile" data-tone="green">
                <strong>{avgScore}%</strong>
                <span>{hub.averageScore}</span>
              </div>
              <div className="pg-tile" data-tone="beak">
                <strong>{currentLevel}</strong>
                <span>{hub.currentLevel}</span>
              </div>
            </div>
            <p className="text-[14px] font-semibold text-(--color-text-secondary) leading-relaxed">{hub.heroText}</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
