import { Link } from 'wouter';
import { countQuestions, mockExams } from '../data/mockExams';
import type { Section } from '../types/exams';
import type { PathLevelId } from '../types/path';
import { Head, NumberNotes, PageTop, PlaceBadge, Sheet, Surface, Tag } from '../components/kit';
import { PLACES } from '../components/path/places';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getExamAttempts } from '../services/progress/progress.local';
import { scoreAttempt } from '../services/exams/examRun';
import { ProgressBar } from '../components/ui/ProgressBar';
import { accuracyTone } from '../constants/tones';
import { useLocale, useStrings } from '../contexts/LocaleContext';

const ALL_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;
export const SECTION_ICONS: Record<Section['type'], MaterialIconName> = {
  vocabulary: 'menu_book',
  grammar: 'rule',
  reading: 'article',
  listening: 'hearing',
};

/** The mock exams, a ruled line per level: what is in it, how long it takes and the way in. */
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

  // One line per level that has an exam, easiest first. Levels without one are not shown.
  const examLevels = ALL_LEVELS.flatMap(level => mockExams.filter(exam => exam.level === level).slice(0, 1));
  const currentLevel = examLevels[0]?.level ?? 'N5';

  return (
    <div className="k-page">
      <PageTop
        title={hub.title}
        lead={hub.description}
        crumbs={[{ label: t.common.nav.home, href: '/' }, { label: hub.title }]}
        pose="writing"
      >
        <Tag tone="red">{t.exams.unofficial}</Tag>
        <Tag tone="paper">{hub.inspired}</Tag>
      </PageTop>

      <Surface on="wood" labelledBy="exams-choose">
        <Head id="exams-choose" title={hub.chooseTitle} />
        <ul className="k-exams">
          {examLevels.map(exam => {
            const questionCount = countQuestions(exam);
            return (
              <Sheet as="li" key={exam.id} className="nb-exam" data-testid={`exam-level-${exam.level}`}>
                <div className="nb-exam-level">
                  <PlaceBadge place={PLACES[exam.level.toLowerCase() as PathLevelId].art}>{exam.level}</PlaceBadge>
                  <span className="text-(--color-text-secondary)">{t.exams.levelNames[exam.level]}</span>
                </div>
                <ul className="nb-exam-sections">
                  {exam.sections.map(section => (
                    <li key={section.id}>
                      <MaterialIcon name={SECTION_ICONS[section.type]} size={20} />
                      <span>{section.title[locale]}</span>
                      <span className="text-(--color-text-secondary) tabular-nums whitespace-nowrap">{section.timeLimitMinutes ?? '—'}{hub.minutesUnit}</span>
                    </li>
                  ))}
                </ul>
                <p className="nb-exam-total">
                  <strong>{exam.estimatedMinutes}{hub.totalMinutesUnit}</strong>
                  <span className="text-(--color-text-secondary)">{questionCount}{t.exams.questionsUnit(questionCount)}</span>
                </p>
                <Link href={`/simulados/${exam.slug}`} className={`pg-btn ${exam.level === currentLevel ? 'pg-btn-primary' : ''}`} aria-label={`${hub.startNow}: ${exam.title[locale]}`}>
                  {hub.startNow}
                  <MaterialIcon name="arrow_forward" size={20} />
                </Link>
              </Sheet>
            );
          })}
        </ul>
      </Surface>

      <Surface on="cloth" labelledBy="exams-progress">
        <Head id="exams-progress" title={hub.heroTitle}>{hub.heroText}</Head>
        <NumberNotes
          items={[
            { value: attempts.length, label: hub.examsTaken },
            { value: `${avgScore}%`, label: hub.averageScore },
            { value: currentLevel, label: hub.currentLevel },
          ]}
        />

        {sorted.length > 0 && (
          <Sheet as="section" aria-labelledby="exams-history" className="grid grid-cols-[minmax(0,1fr)] gap-4">
            <h2 id="exams-history" className="pg-section-title">{hub.historyTitle}</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left">
                <thead>
                  <tr className="border-y border-pg-line-2 font-hand text-pg-red-ink">
                    {[hub.historyColumns.exam, hub.historyColumns.date, hub.historyColumns.score, hub.historyColumns.correct].map(column => (
                      <th key={column} scope="col" className="py-2.5 pr-4 font-medium">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sorted.slice(0, 8).map(a => {
                    const exam = mockExams.find(e => e.id === a.examId);
                    const date = a.completedAt ? new Date(a.completedAt).toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
                    const { percent: score, basis } = scoreAttempt(a);
                    return (
                      <tr key={a.id} className="border-b border-pg-line-2">
                        <td className="py-3 pr-4 whitespace-nowrap"><strong className="font-hand text-[22px] text-pg-red-ink">{exam?.level ?? '—'}</strong> {hub.historyExam}</td>
                        <td className="py-3 pr-4 text-(--color-text-secondary) whitespace-nowrap">{date}</td>
                        <td className="py-3 pr-4">
                          <span className="flex items-center gap-2.5">
                            <ProgressBar value={score} tone={accuracyTone(score)} className="w-24 lg:w-40" />
                            <strong className="tabular-nums">{score}%</strong>
                          </span>
                          <span className="block mt-0.5 text-[15px] leading-tight text-(--color-text-secondary)">{t.exams.results.scoreBasis[basis]}</span>
                        </td>
                        <td className="py-3 tabular-nums">{a.correctAnswers}/{a.totalQuestions}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Sheet>
        )}
      </Surface>

      <Surface on="wood" last>
        {locale === 'pt-BR' && <Sheet className="k-guide"><HubGuide guide={HUB_GUIDES.exams} /></Sheet>}
        <EndOfPageAd />
      </Surface>
    </div>
  );
}
