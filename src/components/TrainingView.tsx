import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Dumbbell,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import {
  Category,
  ConfidenceRating,
  DifficultyLevel,
  ExamPart,
  Question,
  SolvedQuestionRecord,
  UserProgress,
} from '../types';
import {
  CATEGORY_LABELS,
  TRAINING_LEVEL_TITLES,
} from '../utils/formatters';
import { MathBlock, MathText } from './MathText';
import { QuestionDiagram } from './QuestionDiagram';

interface TrainingViewProps {
  user: UserProgress;
  initialCategory: Category | 'all';
  initialTopicId?: string | 'all';
  initialQuestionId: string | null;
  onClearInitialQuestion: () => void;
  onSaveAttempt: (
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId: string
  ) => void;
  onOpenTopic: (topicId: string) => void;
}

type DifficultyFilter = 'ascending' | DifficultyLevel;

export const TrainingView: React.FC<TrainingViewProps> = ({
  user,
  initialCategory,
  initialTopicId = 'all',
  initialQuestionId,
  onClearInitialQuestion,
  onSaveAttempt,
  onOpenTopic,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>(initialCategory);
  const [topicFilter, setTopicFilter] = useState<string | 'all'>(initialTopicId);
  const [examPartFilter, setExamPartFilter] = useState<ExamPart | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('ascending');
  const [onlyIqbFilter, setOnlyIqbFilter] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Per-question interaction state
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [freeTextInput, setFreeTextInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [revealedSolution, setRevealedSolution] = useState(false);
  const [evaluatedCorrect, setEvaluatedCorrect] = useState<boolean | null>(null);
  const [selectedConfidence, setSelectedConfidence] = useState<ConfidenceRating | null>(null);

  useEffect(() => {
    setCategoryFilter(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setTopicFilter(initialTopicId);
    setCurrentIndex(0);
    resetQuestionUiState();
  }, [initialTopicId]);

  const availableTopicsForFilter = useMemo(() => {
    if (categoryFilter === 'all') return TOPICS;
    return TOPICS.filter((t) => t.category === categoryFilter);
  }, [categoryFilter]);

  const filteredQuestions = useMemo(() => {
    const categoryOrder: Record<Category, number> = {
      analysis: 1,
      geometrie: 2,
      stochastik: 3,
    };

    return QUESTIONS.filter((q) => {
      if (categoryFilter !== 'all' && q.category !== categoryFilter) return false;
      if (topicFilter !== 'all' && q.relatedTopicId !== topicFilter) return false;
      if (examPartFilter !== 'all' && q.examPart !== examPartFilter) return false;
      if (difficultyFilter !== 'ascending' && q.difficulty !== difficultyFilter) return false;
      if (onlyIqbFilter && !q.source) return false;
      return true;
    }).sort((a, b) => {
      if (difficultyFilter === 'ascending') {
        if (a.difficulty !== b.difficulty) return a.difficulty - b.difficulty;
        return categoryOrder[a.category] - categoryOrder[b.category];
      }
      return categoryOrder[a.category] - categoryOrder[b.category];
    });
  }, [categoryFilter, topicFilter, examPartFilter, difficultyFilter, onlyIqbFilter]);

  // Handle deep-link to a specific question (e.g. from Command+K)
  useEffect(() => {
    if (!initialQuestionId) return;
    const categoryOrder: Record<Category, number> = {
      analysis: 1,
      geometrie: 2,
      stochastik: 3,
    };
    setCategoryFilter('all');
    setTopicFilter('all');
    setExamPartFilter('all');
    setDifficultyFilter('ascending');
    setOnlyIqbFilter(false);
    const idx = [...QUESTIONS]
      .sort((a, b) => {
        if (a.difficulty !== b.difficulty) return a.difficulty - b.difficulty;
        return categoryOrder[a.category] - categoryOrder[b.category];
      })
      .findIndex((q) => q.id === initialQuestionId);
    if (idx >= 0) {
      setCurrentIndex(idx);
      resetQuestionUiState();
    }
    onClearInitialQuestion();
  }, [initialQuestionId, onClearInitialQuestion]);

  useEffect(() => {
    if (currentIndex >= filteredQuestions.length) {
      setCurrentIndex(0);
    }
  }, [filteredQuestions.length, currentIndex]);

  function resetQuestionUiState() {
    setSelectedOptionId(null);
    setFreeTextInput('');
    setShowHint(false);
    setRevealedSolution(false);
    setEvaluatedCorrect(null);
    setSelectedConfidence(null);
  }

  const activeQuestion: Question | undefined = filteredQuestions[currentIndex];
  const relatedTopic = activeQuestion
    ? TOPICS.find((t) => t.id === activeQuestion.relatedTopicId)
    : undefined;

  const handleCheckMc = () => {
    if (!activeQuestion || !selectedOptionId) return;
    const isCorrect = selectedOptionId === activeQuestion.correctOptionId;
    setEvaluatedCorrect(isCorrect);
    setRevealedSolution(true);
  };

  const handleCompareFreeText = () => {
    setRevealedSolution(true);
  };

  const handleSelfAssessFreeText = (isCorrect: boolean) => {
    setEvaluatedCorrect(isCorrect);
  };

  const handleRateConfidence = (confidence: ConfidenceRating) => {
    if (!activeQuestion || evaluatedCorrect === null) return;
    setSelectedConfidence(confidence);
    onSaveAttempt(
      activeQuestion.id,
      {
        correct: evaluatedCorrect,
        confidence,
        difficulty: activeQuestion.difficulty,
        timestamp: Date.now(),
      },
      activeQuestion.relatedTopicId
    );
  };

  const handleNextQuestion = () => {
    if (filteredQuestions.length === 0) return;
    const nextIdx = (currentIndex + 1) % filteredQuestions.length;
    setCurrentIndex(nextIdx);
    resetQuestionUiState();
  };

  // Stufen-Empfehlung ermitteln
  const adaptiveSuggestion = useMemo(() => {
    if (!activeQuestion || evaluatedCorrect === null || !selectedConfidence) return null;

    if (evaluatedCorrect && selectedConfidence === 'leicht') {
      const targetLevel = Math.min(3, activeQuestion.difficulty + 1) as DifficultyLevel;
      const higherQuestion =
        QUESTIONS.find(
          (q) =>
            q.category === activeQuestion.category &&
            q.difficulty === targetLevel &&
            q.id !== activeQuestion.id
        ) ??
        QUESTIONS.find((q) => q.difficulty === targetLevel && q.id !== activeQuestion.id);

      if (higherQuestion && activeQuestion.difficulty < 3) {
        return {
          mode: 'level-up' as const,
          text: `Stark gelöst! Du beherrschst Level ${activeQuestion.difficulty} sicher. Nächster Schritt: Level ${targetLevel}.`,
          targetQuestion: higherQuestion,
        };
      }
      return {
        mode: 'mastered' as const,
        text: 'Exzellent auf höchstem LK-Endniveau gelöst.',
        targetQuestion: null,
      };
    }

    if (!evaluatedCorrect || selectedConfidence === 'schwer') {
      const sameOrLower =
        QUESTIONS.find(
          (q) =>
            q.category === activeQuestion.category &&
            q.difficulty <= activeQuestion.difficulty &&
            q.id !== activeQuestion.id
        ) ?? null;

      return {
        mode: 'reinforce' as const,
        text: 'Empfehlung: Wiederhole zunächst die Theorie oder festige eine Aufgabe auf diesem Grundniveau.',
        targetQuestion: sameOrLower,
      };
    }

    return null;
  }, [activeQuestion, evaluatedCorrect, selectedConfidence]);

  const jumpToQuestion = (question: Question) => {
    const idx = filteredQuestions.findIndex((q) => q.id === question.id);
    if (idx >= 0) {
      setCurrentIndex(idx);
      resetQuestionUiState();
    } else {
      setCategoryFilter('all');
      setTopicFilter('all');
      setExamPartFilter('all');
      setDifficultyFilter('ascending');
      setOnlyIqbFilter(false);
      const allSorted = [...QUESTIONS].sort((a, b) => a.difficulty - b.difficulty);
      const fallbackIdx = allSorted.findIndex((q) => q.id === question.id);
      setCurrentIndex(fallbackIdx >= 0 ? fallbackIdx : 0);
      resetQuestionUiState();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="pb-5 border-b border-[#222327]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#5E6AD2] mb-1.5">
          <Dumbbell className="w-3.5 h-3.5" />
          <span>Trainingscenter · Teil A & Teil B</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F7F8F8]">
          Abitur-Aufgabentraining
        </h1>
        <p className="text-sm text-[#8A8F98] mt-1">
          Stufen-Training vom Leichten zum Schweren mit vollständigen Lösungswegen.
        </p>
      </header>

      {/* Filter-Leiste oben */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Kategorie */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121316] border border-[#222327] overflow-x-auto">
          {(
            [
              { id: 'all', label: 'Alle' },
              { id: 'analysis', label: 'Analysis' },
              { id: 'geometrie', label: 'Geometrie' },
              { id: 'stochastik', label: 'Stochastik' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setCategoryFilter(tab.id);
                setTopicFilter('all');
                setCurrentIndex(0);
                resetQuestionUiState();
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                  : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Teilthema-Filter */}
        <select
          aria-label="Teilthema filtern"
          value={topicFilter}
          onChange={(e) => {
            setTopicFilter(e.target.value);
            setCurrentIndex(0);
            resetQuestionUiState();
          }}
          className="px-3 py-2 rounded-lg bg-[#121316] border border-[#222327] text-xs font-medium text-[#F7F8F8] focus:outline-none focus:border-[#5E6AD2] max-w-[260px] cursor-pointer"
        >
          <option value="all">Alle {availableTopicsForFilter.length} Teilthemen</option>
          {availableTopicsForFilter.map((t) => (
            <option key={t.id} value={t.id}>
              {t.code}: {t.title}
            </option>
          ))}
        </select>

        {/* Prüfungsmodus */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121316] border border-[#222327] overflow-x-auto">
          {(
            [
              { id: 'all', label: 'Alle Modi' },
              { id: 'teil-a', label: 'Teil A (Hilfsmittelfrei)' },
              { id: 'teil-b', label: 'Teil B (Mit Hilfsmitteln)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setExamPartFilter(tab.id);
                setCurrentIndex(0);
                resetQuestionUiState();
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                examPartFilter === tab.id
                  ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                  : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Schwierigkeit */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121316] border border-[#222327] overflow-x-auto">
          {(
            [
              { id: 'ascending', label: 'Aufsteigend (1 → 3)' },
              { id: 1, label: 'Level 1 (Leicht)' },
              { id: 2, label: 'Level 2 (Mittel)' },
              { id: 3, label: 'Level 3 (Schwer)' },
            ] as const
          ).map((tab) => (
            <button
              key={String(tab.id)}
              type="button"
              onClick={() => {
                setDifficultyFilter(tab.id);
                setCurrentIndex(0);
                resetQuestionUiState();
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                difficultyFilter === tab.id
                  ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                  : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {/* IQB Pool 2026 Toggle */}
        <button
          type="button"
          onClick={() => {
            setOnlyIqbFilter((prev) => !prev);
            setCurrentIndex(0);
            resetQuestionUiState();
          }}
          className={`px-3 py-2 rounded-lg text-xs font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            onlyIqbFilter
              ? 'bg-[#5E6AD2] border-[#5E6AD2] text-[#F7F8F8]'
              : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
          }`}
        >
          IQB Pool 2026 ({QUESTIONS.filter((q) => Boolean(q.source)).length})
        </button>
      </div>

      {/* Aufgaben-Interface */}
      {!activeQuestion ? (
        <div className="bg-[#121316] border border-[#222327] rounded-xl p-8 text-center space-y-3">
          <p className="text-sm font-medium text-[#F7F8F8]">
            Keine Aufgaben für diese Filterauswahl gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setTopicFilter('all');
              setExamPartFilter('all');
              setDifficultyFilter('ascending');
              setOnlyIqbFilter(false);
              setCurrentIndex(0);
              resetQuestionUiState();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Filter zurücksetzen</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Kompakte Aufgaben-Navigation */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {filteredQuestions.map((q, idx) => {
              const saved = user.solvedQuestions[q.id];
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    resetQuestionUiState();
                  }}
                  title={q.title}
                  className={`px-2.5 py-1.5 rounded-md font-mono text-xs border transition-colors shrink-0 tabular-nums cursor-pointer ${
                    isCurrent
                      ? 'bg-[#5E6AD2] border-[#5E6AD2] text-[#F7F8F8]'
                      : saved?.correct
                      ? 'bg-[#26B562]/10 border-[#26B562]/30 text-[#26B562] hover:bg-[#26B562]/20'
                      : saved && !saved.correct
                      ? 'bg-[#EB5757]/10 border-[#EB5757]/30 text-[#EB5757] hover:bg-[#EB5757]/20'
                      : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>

          {/* Aktive Aufgabe Card */}
          <div className="bg-[#121316] border border-[#222327] rounded-xl p-5 sm:p-6 space-y-5">
            {/* Aufgaben-Metadaten */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#222327]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8F98]">
                <span className="font-mono text-[#F7F8F8] font-medium tabular-nums">
                  Aufgabe {currentIndex + 1} / {filteredQuestions.length}
                </span>
                {relatedTopic && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[#5E6AD2]">{relatedTopic.code}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="text-[#5E6AD2] font-medium">
                  {CATEGORY_LABELS[activeQuestion.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeQuestion.examPart === 'teil-a' ? 'Hilfsmittelfrei' : 'GTR/Tafelwerk'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{TRAINING_LEVEL_TITLES[activeQuestion.difficulty]}</span>
              </div>

              {user.solvedQuestions[activeQuestion.id] && (
                <div className="text-xs font-mono">
                  {user.solvedQuestions[activeQuestion.id].correct ? (
                    <span className="text-[#26B562]">Zuletzt richtig</span>
                  ) : (
                    <span className="text-[#EB5757]">Wiederholung empfohlen</span>
                  )}
                </div>
              )}
            </div>

            {/* Aufgabenstellung */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-semibold text-[#F7F8F8]">
                  {activeQuestion.title}
                </h2>
                {activeQuestion.source && (
                  <span className="font-mono text-[10px] text-[#5E6AD2] bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 px-2 py-0.5 rounded">
                    {activeQuestion.source}
                  </span>
                )}
              </div>
              <div className="text-sm text-[#F7F8F8]/95 leading-relaxed whitespace-pre-line bg-[#08090A] border border-[#222327] rounded-lg p-4">
                <MathText text={activeQuestion.prompt} />
              </div>
              {activeQuestion.diagram && <QuestionDiagram diagram={activeQuestion.diagram} />}

              <div>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#8A8F98] hover:text-[#F7F8F8] transition-colors cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-[#F2C94C]" />
                  <span>{showHint ? 'Hinweis ausblenden' : 'Tipp anzeigen'}</span>
                </button>
                {showHint && (
                  <div className="mt-2 p-3 rounded-lg bg-[#F2C94C]/10 border border-[#F2C94C]/25 text-xs text-[#F7F8F8]/90">
                    <MathText text={activeQuestion.hint} />
                  </div>
                )}
              </div>
            </div>

            {/* Antwort-Bereich: Multiple-Choice oder Freitext */}
            {activeQuestion.type === 'multiple-choice' && activeQuestion.options ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-2.5">
                  {activeQuestion.options.map((opt) => {
                    const isSelected = selectedOptionId === opt.id;
                    const isCorrectOpt = opt.id === activeQuestion.correctOptionId;

                    let optionStyle =
                      'bg-[#08090A] border-[#222327] text-[#F7F8F8] hover:bg-[#1A1C21]';

                    if (revealedSolution) {
                      if (isCorrectOpt) {
                        optionStyle = 'bg-[#26B562]/15 border-[#26B562]/50 text-[#F7F8F8]';
                      } else if (isSelected && !isCorrectOpt) {
                        optionStyle = 'bg-[#EB5757]/15 border-[#EB5757]/50 text-[#F7F8F8]';
                      } else {
                        optionStyle = 'bg-[#08090A] border-[#222327] text-[#8A8F98] opacity-70';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-[#5E6AD2]/15 border-[#5E6AD2] text-[#F7F8F8]';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={revealedSolution}
                        onClick={() => setSelectedOptionId(opt.id)}
                        className={`w-full px-4 py-3 rounded-lg border text-left text-sm flex items-center justify-between gap-3 transition-colors ${optionStyle} ${
                          revealedSolution ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs uppercase text-[#8A8F98] shrink-0">
                            {opt.id})
                          </span>
                          <span className="leading-relaxed">
                            <MathText text={opt.label} />
                          </span>
                        </div>
                        {revealedSolution && isCorrectOpt && (
                          <CheckCircle2 className="w-4 h-4 text-[#26B562] shrink-0" />
                        )}
                        {revealedSolution && isSelected && !isCorrectOpt && (
                          <XCircle className="w-4 h-4 text-[#EB5757] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {!revealedSolution && (
                  <button
                    type="button"
                    disabled={!selectedOptionId}
                    onClick={handleCheckMc}
                    className="px-4 py-2.5 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
                  >
                    Antwort prüfen
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <label
                  htmlFor="free-text-answer"
                  className="block text-xs font-medium text-[#8A8F98]"
                >
                  Dein Rechenweg / Ergebnis (Notizfeld)
                </label>
                <textarea
                  id="free-text-answer"
                  rows={4}
                  value={freeTextInput}
                  onChange={(e) => setFreeTextInput(e.target.value)}
                  placeholder="Schreibe hier deine Zwischenschritte oder dein Endergebnis auf, bevor du mit der Musterlösung vergleichst..."
                  className="w-full bg-[#08090A] border border-[#222327] focus:border-[#5E6AD2] focus:outline-none rounded-lg p-3.5 text-sm text-[#F7F8F8] placeholder:text-[#4A4C52]"
                />

                {!revealedSolution && (
                  <button
                    type="button"
                    onClick={handleCompareFreeText}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
                  >
                    <span>Musterlösung vergleichen</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Lösungsbereich nach Aufdecken */}
            {revealedSolution && (
              <div className="pt-4 border-t border-[#222327] space-y-5">
                {/* Sofortiges Feedback (MC) oder Selbstbewertung (Freitext) */}
                {activeQuestion.type === 'multiple-choice' && evaluatedCorrect !== null ? (
                  <div
                    className={`p-3.5 rounded-lg border flex items-center gap-2.5 text-xs font-medium ${
                      evaluatedCorrect
                        ? 'bg-[#26B562]/10 border-[#26B562]/30 text-[#26B562]'
                        : 'bg-[#EB5757]/10 border-[#EB5757]/30 text-[#EB5757]'
                    }`}
                  >
                    {evaluatedCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Richtig gelöst! Sehr sauberes Ergebnis.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 shrink-0" />
                        <span>Noch nicht ganz richtig. Geh den Lösungsweg Schritt für Schritt durch.</span>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-[#08090A] border border-[#222327] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#F7F8F8]">
                      <HelpCircle className="w-4 h-4 text-[#5E6AD2] shrink-0" />
                      <span>Wie stimmig war dein Rechenweg mit der Musterlösung?</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelfAssessFreeText(true)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          evaluatedCorrect === true
                            ? 'bg-[#26B562]/20 border-[#26B562] text-[#26B562]'
                            : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
                        }`}
                      >
                        Richtig gelöst
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelfAssessFreeText(false)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          evaluatedCorrect === false
                            ? 'bg-[#EB5757]/20 border-[#EB5757] text-[#EB5757]'
                            : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
                        }`}
                      >
                        Noch unsicher / Falsch
                      </button>
                    </div>
                  </div>
                )}

                {/* Vollständiger Lösungsweg */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#8A8F98]">
                    Vollständiger Lösungsweg
                  </h3>
                  {activeQuestion.solutionSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-[#08090A] border border-[#222327] space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#5E6AD2] font-semibold">
                          0{idx + 1}.
                        </span>
                        <span className="text-xs font-semibold text-[#F7F8F8]">{step.title}</span>
                      </div>
                      <p className="text-xs text-[#8A8F98] leading-relaxed">
                        <MathText text={step.explanation} />
                      </p>
                      {step.math && <MathBlock latex={step.math} />}
                    </div>
                  ))}
                  <div className="p-3.5 rounded-lg bg-[#1A1C21] border border-[#222327] text-xs text-[#F7F8F8] whitespace-pre-line">
                    <span className="font-semibold text-[#5E6AD2] mr-2">Endergebnis:</span>
                    <MathText text={activeQuestion.finalAnswer} />
                  </div>
                </div>

                {/* Konfidenz-Abfrage */}
                {evaluatedCorrect !== null && (
                  <div className="p-4 rounded-lg bg-[#08090A] border border-[#222327] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-medium text-[#F7F8F8]">
                          Wie schwer fiel dir diese Aufgabe?
                        </div>
                        <div className="text-[11px] text-[#8A8F98]">
                          Speichert deinen Lernstand und steuert die nächste Stufen-Empfehlung.
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {(
                          [
                            { id: 'leicht', label: 'Leicht', active: 'bg-[#26B562]/20 border-[#26B562] text-[#26B562]' },
                            { id: 'mittel', label: 'Mittel', active: 'bg-[#F2C94C]/20 border-[#F2C94C] text-[#F2C94C]' },
                            { id: 'schwer', label: 'Schwer', active: 'bg-[#EB5757]/20 border-[#EB5757] text-[#EB5757]' },
                          ] as const
                        ).map((rating) => (
                          <button
                            key={rating.id}
                            type="button"
                            onClick={() => handleRateConfidence(rating.id)}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                              selectedConfidence === rating.id
                                ? rating.active
                                : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
                            }`}
                          >
                            {rating.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Adaptive Stufen-Empfehlung */}
                    {adaptiveSuggestion && (
                      <div className="pt-3 border-t border-[#222327] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-[#8A8F98]">{adaptiveSuggestion.text}</p>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {adaptiveSuggestion.mode === 'reinforce' && relatedTopic && (
                            <button
                              type="button"
                              onClick={() => onOpenTopic(relatedTopic.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#121316] hover:bg-[#1A1C21] border border-[#222327] text-xs font-medium text-[#F7F8F8] cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-[#5E6AD2]" />
                              <span>Theorie: {relatedTopic.code}</span>
                            </button>
                          )}
                          {adaptiveSuggestion.targetQuestion && (
                            <button
                              type="button"
                              onClick={() => jumpToQuestion(adaptiveSuggestion.targetQuestion!)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#5E6AD2]/15 hover:bg-[#5E6AD2]/25 border border-[#5E6AD2]/40 text-xs font-medium text-[#F7F8F8] cursor-pointer"
                            >
                              <span>
                                Zu Level {adaptiveSuggestion.targetQuestion.difficulty} wechseln
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Footer Action */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  {relatedTopic ? (
                    <button
                      type="button"
                      onClick={() => onOpenTopic(relatedTopic.id)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#8A8F98] hover:text-[#F7F8F8] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#5E6AD2]" />
                      <span>Passendes Theorie-Kapitel: {relatedTopic.title}</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-xs font-medium text-[#F7F8F8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Nächste Aufgabe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
