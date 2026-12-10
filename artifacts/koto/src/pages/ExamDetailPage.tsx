import { useEffect, useState, useRef } from 'react';
import { Link, useParams } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { countQuestions, getExamBySlug } from '../data/mockExams';
import { saveExamAttempt } from '../services/progress/progress.local';
import { useRegisterActiveSession, CONFIRM_LEAVE_SESSION_MESSAGE } from '../contexts/ActiveSessionContext';
import type { Exam, Question, Section } from '../types/exams';

type ViewState = 'intro' | 'exam' | 'results';
type ExamMode = 'simulado' | 'treino';

/** One answer per question, keyed by section and question so the pair stays unambiguous. */
type Answers = Record<string, string>;

function answerKey(section: Section, question: Question): string {
  return `${section.id}/${question.id}`;
}

/** A word or two shows large; a sentence or a reading passage shows as text. */
function isLongJapaneseText(text: string): boolean {
  return text.length > 10;
}

function optionText(question: Question, optionId: string | undefined): string | undefined {
  return question.options.find(option => option.id === optionId)?.text;
}

function ExamIntro({ exam, onStart }: { exam: Exam; onStart: (mode: ExamMode) => void }) {
  const totalQuestions = countQuestions(exam);

  return (
    <div>
      <PageHeader title={exam.title} description={`Nível ${exam.level} · não oficial, inspirado no JLPT`} />

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <section className="bg-card border border-border rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-primary text-primary-foreground text-[11px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wide">Não oficial</span>
            <span className="bg-accent text-primary text-[11px] font-semibold px-2.5 py-1 rounded-full">Inspirado no JLPT {exam.level}</span>
          </div>
          <p className="text-sm text-foreground leading-relaxed">{exam.description}</p>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-background border border-border rounded-xl py-3">
              <div className="font-heading text-2xl font-extrabold text-foreground">{totalQuestions}</div>
              <div className="text-[11px] text-[--color-text-secondary] uppercase tracking-wider">questões</div>
            </div>
            <div className="bg-background border border-border rounded-xl py-3">
              <div className="font-heading text-2xl font-extrabold text-foreground">{exam.sections.length}</div>
              <div className="text-[11px] text-[--color-text-secondary] uppercase tracking-wider">seções</div>
            </div>
            <div className="bg-background border border-border rounded-xl py-3">
              <div className="font-heading text-2xl font-extrabold text-foreground">{exam.estimatedMinutes}</div>
              <div className="text-[11px] text-[--color-text-secondary] uppercase tracking-wider">minutos</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onStart('simulado')}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
              data-testid="exam-start-timed"
            >
              <MaterialIcon name="timer" size={18} />
              Simulado cronometrado
            </button>
            <button
              onClick={() => onStart('treino')}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-border bg-background text-sm font-bold hover:border-primary hover:text-primary transition-colors"
              data-testid="exam-start-practice"
            >
              <MaterialIcon name="school" size={18} />
              Treino livre, sem tempo
            </button>
          </div>
        </section>

        <section className="bg-card border border-border rounded-2xl p-6 sm:p-7">
          <h2 className="font-heading text-lg font-bold text-foreground mb-3">O que cai</h2>
          <ul className="divide-y divide-border">
            {exam.sections.map(section => (
              <li key={section.id} className="flex items-center justify-between py-2.5 text-sm">
                <span className="font-semibold text-foreground">{section.title}</span>
                <span className="text-[--color-text-secondary]">
                  {section.questions.length} questões{section.timeLimitMinutes ? ` · cerca de ${section.timeLimitMinutes} min` : ''}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-card border border-border rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-heading text-lg font-bold text-foreground">Como funciona</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground leading-relaxed marker:text-primary">
            <li>No simulado cronometrado, um relógio corre durante a prova e a barra no topo mostra quanto falta do tempo sugerido. Ele não encerra a prova: serve para você medir o próprio ritmo.</li>
            <li>No treino livre não há relógio. Use para estudar com calma, lendo cada explicação.</li>
            <li>Depois de escolher uma alternativa, a resposta certa e a explicação aparecem na hora. Você pode voltar às questões anteriores e trocar de seção pelas abas.</li>
            <li>No fim, o resultado mostra o acerto por seção e revê cada questão, com a sua resposta, a correta e o porquê.</li>
            <li>O resultado fica salvo neste navegador e aparece no histórico da página de simulados.</li>
          </ul>
          <p className="text-xs text-[--color-text-secondary] leading-relaxed">
            Estas questões foram escritas para o Koto e não reproduzem provas reais. O JLPT é aplicado pela Japan Foundation e
            pelo JEES e tem uma seção de compreensão auditiva, que este mini simulado não tem; o Koto não tem vínculo com essas
            instituições.
          </p>
        </section>

        <AdSlot slot="banner" />
      </div>
    </div>
  );
}

export function ExamDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const exam = slug ? getExamBySlug(slug) : undefined;

  const [view, setView] = useState<ViewState>('intro');
  useRegisterActiveSession(view === 'exam');
  const [examMode, setExamMode] = useState<ExamMode>('simulado');
  const [sectionIdx, setSectionIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const timerInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  usePageSEO(exam ? `${exam.title} inspirado no JLPT` : 'Simulado não encontrado', exam?.description, { notFound: !exam });

  // A different exam in the URL starts over at its intro.
  useEffect(() => {
    setView('intro');
    setIsTimerActive(false);
  }, [slug]);

  useEffect(() => {
    if (!isTimerActive) return;

    timerInterval.current = setInterval(() => {
      setTimerSeconds(prev => prev + 1);
    }, 1000);

    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, [isTimerActive]);

  if (!exam) {
    return (
      <div>
        <PageHeader title="Simulado não encontrado" description="Este simulado não existe ou foi removido." />
        <div className="max-w-md mx-auto px-4 py-16 text-center space-y-5">
          <MaterialIcon name="search_off" size={48} className="text-muted-foreground mx-auto" />
          <p className="text-sm text-[--color-text-secondary]">
            Verifique o link ou volte para escolher outro simulado.
          </p>
          <Link
            href="/simulados"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
          >
            <MaterialIcon name="arrow_back" size={18} />
            Ver simulados
          </Link>
        </div>
      </div>
    );
  }

  const startExam = (mode: ExamMode) => {
    setExamMode(mode);
    setSectionIdx(0);
    setQuestionIdx(0);
    setAnswers({});
    setTimerSeconds(0);
    setIsTimerActive(mode === 'simulado');
    setView('exam');
  };

  const abandonExam = () => {
    if (confirm(CONFIRM_LEAVE_SESSION_MESSAGE)) {
      setIsTimerActive(false);
      setView('intro');
    }
  };

  const finishExam = () => {
    setIsTimerActive(false);

    const answered = exam.sections.flatMap(section =>
      section.questions
        .filter(question => answers[answerKey(section, question)])
        .map(question => {
          const selectedOptionId = answers[answerKey(section, question)];
          return { questionId: question.id, selectedOptionId, isCorrect: selectedOptionId === question.correctOptionId };
        }),
    );

    // An attempt with no answer has no score; saving it would show NaN% in the history.
    if (answered.length > 0) {
      saveExamAttempt({
        examId: exam.id,
        examSlug: exam.slug,
        startedAt: new Date(Date.now() - timerSeconds * 1000).toISOString(),
        completedAt: new Date().toISOString(),
        totalQuestions: answered.length,
        correctAnswers: answered.filter(answer => answer.isCorrect).length,
        answers: answered,
      });
    }

    setView('results');
  };

  if (view === 'intro') {
    return <ExamIntro exam={exam} onStart={startExam} />;
  }

  if (view === 'exam') {
    const section = exam.sections[sectionIdx];
    const question = section?.questions[questionIdx];
    if (!section || !question) return null;

    // The right answer shows as soon as one is picked, so the first pick is final.
    const handleAnswer = (optionId: string) => {
      const key = answerKey(section, question);
      setAnswers(prev => (prev[key] ? prev : { ...prev, [key]: optionId }));
    };

    const goNextQuestion = () => {
      if (questionIdx < section.questions.length - 1) {
        setQuestionIdx(questionIdx + 1);
      } else if (sectionIdx < exam.sections.length - 1) {
        setSectionIdx(sectionIdx + 1);
        setQuestionIdx(0);
      } else {
        finishExam();
      }
    };

    const goPrevQuestion = () => {
      if (questionIdx > 0) {
        setQuestionIdx(questionIdx - 1);
      } else if (sectionIdx > 0) {
        setSectionIdx(sectionIdx - 1);
        setQuestionIdx(exam.sections[sectionIdx - 1].questions.length - 1);
      }
    };

    const selectedAnswer = answers[answerKey(section, question)];
    const isAnswered = !!selectedAnswer;
    const totalQuestions = countQuestions(exam);
    const answeredQuestions = Object.keys(answers).length;
    const timeFormatted = `${Math.floor(timerSeconds / 60)}:${(timerSeconds % 60).toString().padStart(2, '0')}`;
    const estimatedTotal = exam.estimatedMinutes * 60;
    const timerPct = Math.max(0, Math.min(100, ((estimatedTotal - timerSeconds) / estimatedTotal) * 100));

    return (
      <div>
        <PageHeader title={`Simulado · ${exam.level}`} description={exam.title}>
          {examMode === 'simulado' && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-primary border border-primary/30 text-sm font-bold">
              <MaterialIcon name="schedule" size={16} />
              {timeFormatted}
            </div>
          )}
          <button
            onClick={abandonExam}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors text-sm font-bold"
          >
            <MaterialIcon name="close" size={18} />
            Abandonar
          </button>
        </PageHeader>

        <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
          {/* Timer bar */}
          {examMode === 'simulado' && (
            <div className="h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: '100%' }}
                animate={{ width: `${timerPct}%` }}
                transition={{ type: 'tween', duration: 1 }}
              />
            </div>
          )}

          {examMode === 'treino' && (
            <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 text-sm font-bold">
              <MaterialIcon name="school" filled size={18} />
              Treino livre — sem limite de tempo
            </div>
          )}

          {/* Section tabs */}
          <div className="flex gap-2 flex-wrap">
            {exam.sections.map((sec, idx) => {
              const isDone = sec.questions.every(q => answers[answerKey(sec, q)]);

              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    setSectionIdx(idx);
                    setQuestionIdx(0);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    sectionIdx === idx
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border hover:border-primary'
                  }`}
                >
                  <MaterialIcon name="assignment" size={16} />
                  {sec.title}
                  {isDone && <MaterialIcon name="check_circle" filled size={14} className="text-emerald-600" />}
                </button>
              );
            })}
          </div>

          {/* Question card */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            {/* Section header */}
            <div className="bg-foreground text-background px-7 py-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <MaterialIcon name="help_outline" filled size={20} />
              </div>
              <div>
                <div className="font-heading text-base font-bold">{section.title}</div>
                <div className="text-xs opacity-60 mt-0.5">{section.questions.length} questões nesta seção</div>
              </div>
              <div className="ml-auto text-xs opacity-70 font-semibold">
                Questão {questionIdx + 1} de {section.questions.length}
              </div>
            </div>

            {/* Question content */}
            <div className="px-7 py-8 space-y-6">
              <div>
                <div className="text-xs font-bold text-[--color-text-secondary] uppercase tracking-wider mb-2">Questão</div>
                <p className="text-base font-semibold leading-relaxed">{question.prompt}</p>
              </div>

              {question.japaneseText && (
                <div className={`p-4 bg-background border border-border rounded-lg ${isLongJapaneseText(question.japaneseText) ? '' : 'text-center'}`}>
                  <div
                    className={`font-japanese font-bold ${isLongJapaneseText(question.japaneseText) ? 'text-lg leading-loose' : 'text-5xl'}`}
                    lang="ja"
                  >
                    {question.japaneseText}
                  </div>
                </div>
              )}

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((opt, idx) => {
                  const isSelected = selectedAnswer === opt.id;
                  const isCorrect = opt.id === question.correctOptionId;
                  const isWrong = isSelected && !isCorrect;

                  return (
                    <motion.button
                      key={opt.id}
                      onClick={() => handleAnswer(opt.id)}
                      disabled={isAnswered}
                      className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all text-left disabled:cursor-default ${
                        isSelected
                          ? isCorrect
                            ? 'border-emerald-500 bg-emerald-50'
                            : 'border-red-500 bg-red-50'
                          : isAnswered
                            ? 'border-border bg-background'
                            : 'border-border bg-background hover:border-primary'
                      }`}
                      layout
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${
                          isSelected
                            ? isCorrect
                              ? 'bg-emerald-500 text-white'
                              : 'bg-red-500 text-white'
                            : 'bg-muted text-[--color-text-secondary]'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="font-japanese flex-1 font-semibold">{opt.text}</span>
                      <AnimatePresence>
                        {isAnswered && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                          >
                            {isCorrect ? (
                              <MaterialIcon name="check_circle" filled size={20} className="text-emerald-600" />
                            ) : isWrong ? (
                              <MaterialIcon name="cancel" filled size={20} className="text-red-600" />
                            ) : null}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>

              {isAnswered && question.explanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-accent/20 border border-primary/30 rounded-lg p-4"
                >
                  <div className="text-xs font-bold text-primary uppercase mb-2">Explicação</div>
                  <p className="text-sm text-foreground leading-relaxed">{question.explanation}</p>
                </motion.div>
              )}
            </div>

            {/* Navigation */}
            <div className="border-t border-border px-7 py-4 flex items-center justify-between gap-4 bg-background">
              <button
                onClick={goPrevQuestion}
                disabled={questionIdx === 0 && sectionIdx === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm font-bold"
              >
                <MaterialIcon name="arrow_back" size={16} />
                Anterior
              </button>

              {/* Progress dots */}
              <div className="flex gap-1 flex-wrap justify-center flex-1 max-w-sm">
                {section.questions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => setQuestionIdx(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      idx === questionIdx
                        ? 'bg-primary w-8 rounded-full'
                        : answers[answerKey(section, q)]
                          ? 'bg-emerald-500'
                          : 'bg-border'
                    }`}
                    title={`Questão ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goNextQuestion}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity text-sm font-bold"
              >
                {questionIdx === section.questions.length - 1 && sectionIdx === exam.sections.length - 1
                  ? 'Finalizar'
                  : 'Próximo'}
                <MaterialIcon name="arrow_forward" size={16} />
              </button>
            </div>
          </div>

          {/* Progress summary */}
          <div className="text-xs text-[--color-text-secondary] text-center font-semibold">
            {answeredQuestions} de {totalQuestions} questões respondidas
          </div>
        </div>
      </div>
    );
  }

  // Results
  const totalQuestions = countQuestions(exam);
  const sectionResults = exam.sections.map(section => {
    const answered = section.questions.filter(q => answers[answerKey(section, q)]);
    const correct = answered.filter(q => answers[answerKey(section, q)] === q.correctOptionId).length;
    return {
      name: section.title,
      answered: answered.length,
      correct,
      score: answered.length > 0 ? Math.round((correct / answered.length) * 100) : 0,
    };
  });
  const answeredTotal = sectionResults.reduce((sum, result) => sum + result.answered, 0);
  const correctTotal = sectionResults.reduce((sum, result) => sum + result.correct, 0);
  const accuracy = answeredTotal > 0 ? Math.round((correctTotal / answeredTotal) * 100) : 0;

  return (
    <div>
      <PageHeader title="Resultado · Simulado" description={exam.title} />
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-7">
        {/* Score hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-foreground text-background rounded-2xl p-8 text-center space-y-6"
        >
          <div>
            <div className="text-xs font-bold opacity-50 uppercase tracking-widest mb-2">Resultado · {exam.level} · não oficial</div>
            <div className="font-heading text-6xl font-bold text-primary mb-2">{accuracy}%</div>
            <div className="text-lg font-bold">
              {accuracy >= 80 ? '✨ Excelente!' : accuracy >= 60 ? '👍 Bom!' : '💪 Continue praticando'}
            </div>
          </div>
          <div className="flex justify-center gap-8 pt-4 border-t border-border">
            <div className="text-center">
              <div className="font-heading text-2xl font-bold">{correctTotal}</div>
              <div className="text-xs opacity-60 mt-1">Corretas</div>
            </div>
            <div className="w-px bg-border" />
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-red-500">{answeredTotal - correctTotal}</div>
              <div className="text-xs opacity-60 mt-1">Incorretas</div>
            </div>
            <div className="w-px bg-border" />
            <div className="text-center">
              <div className="font-heading text-2xl font-bold opacity-40">{totalQuestions - answeredTotal}</div>
              <div className="text-xs opacity-60 mt-1">Puladas</div>
            </div>
          </div>
        </motion.div>

        {/* Section breakdown */}
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <h3 className="font-heading text-lg font-bold">Desempenho por seção</h3>
          {sectionResults.map((result, idx) => (
            <div key={result.name} className="space-y-2">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span>{result.name}</span>
                <span className="text-primary">{result.score}%</span>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${result.score}%` }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => startExam(examMode)}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:opacity-90 transition-opacity"
          >
            <MaterialIcon name="replay" size={20} />
            Refazer simulado
          </button>
          <Link
            href="/simulados"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border rounded-lg font-bold hover:border-primary transition-colors"
          >
            <MaterialIcon name="home" size={20} />
            Voltar
          </Link>
        </div>

        {/* Every question, with the answer given, the right one and why */}
        <section className="bg-card border border-border rounded-2xl p-6 space-y-5" data-testid="exam-review">
          <h3 className="font-heading text-lg font-bold">Revisão das questões</h3>
          {exam.sections.map(section => (
            <div key={section.id} className="space-y-4">
              <h4 className="text-xs font-bold text-[--color-text-secondary] uppercase tracking-wider">{section.title}</h4>
              <ol className="space-y-4">
                {section.questions.map(question => {
                  const given = answers[answerKey(section, question)];
                  const isCorrect = given === question.correctOptionId;
                  const status = !given ? 'skipped' : isCorrect ? 'correct' : 'wrong';
                  return (
                    <li key={question.id} className="border border-border rounded-xl p-4 space-y-2">
                      <div className="flex items-start gap-2">
                        <MaterialIcon
                          name={status === 'correct' ? 'check_circle' : status === 'wrong' ? 'cancel' : 'radio_button_unchecked'}
                          filled={status !== 'skipped'}
                          size={18}
                          className={`flex-shrink-0 mt-0.5 ${status === 'correct' ? 'text-emerald-600' : status === 'wrong' ? 'text-red-600' : 'text-muted-foreground'}`}
                        />
                        <p className="text-sm font-semibold text-foreground">{question.prompt}</p>
                      </div>
                      {question.japaneseText && (
                        <p className="font-japanese text-sm text-foreground bg-background rounded-lg px-3 py-2" lang="ja">{question.japaneseText}</p>
                      )}
                      <p className="text-sm text-[--color-text-secondary]">
                        Sua resposta: <span className="font-japanese font-semibold text-foreground">{optionText(question, given) ?? 'não respondida'}</span>
                        {!isCorrect && (
                          <>
                            {' · '}Correta: <span className="font-japanese font-semibold text-emerald-700">{optionText(question, question.correctOptionId)}</span>
                          </>
                        )}
                      </p>
                      {question.explanation && (
                        <p className="text-sm text-foreground leading-relaxed">{question.explanation}</p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </section>

        <AdSlot slot="banner" />
      </div>
    </div>
  );
}
