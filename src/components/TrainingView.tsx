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
  const [questionDirection, setQuestionDirection] = useState<'left' | 'right'>('right');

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
    setQuestionDirection('right');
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
    setQuestionDirection('right');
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
      <header className="pb-5 border-b border-[#E2D9C8]">
        <div className="flex items-center gap-2 text-xs text-[#B85021] font-semibold mb-1.5">
          <Dumbbell className="w-3.5 h-3.5" />
          <span>Trainingscenter · Teil A & Teil B</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241E18]">
          Abitur-Aufgabentraining
        </h1>
        <p className="text-sm text-[#5B5146] mt-1">
          Stufen-Training vom Leichten zum Schweren mit vollständigen Lösungswegen und originalen IQB-Aufgaben.
        </p>
      </header>

      {/* Filter-Leiste oben */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Kategorie */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8] overflow-x-auto">
          {(
            [
              { id: 'all', label: 'Alle Gebiete' },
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
                  ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                  : 'text-[#5B5146] hover:text-[#241E18]'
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
          className="px-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] text-xs font-medium text-[#241E18] focus:outline-none focus:border-[#B85021] max-w-[260px] cursor-pointer"
        >
          <option value="all">Alle {availableTopicsForFilter.length} Teilthemen</option>
          {availableTopicsForFilter.map((t) => (
            <option key={t.id} value={t.id}>
              {t.code}: {t.title}
            </option>
          ))}
        </select>

        {/* Prüfungsmodus */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8] overflow-x-auto">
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
                  ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                  : 'text-[#5B5146] hover:text-[#241E18]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Schwierigkeit */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8] overflow-x-auto">
          {(
            [
              { id: 'ascending', label: 'Aufsteigend (1 → 3)' },
              { id: 1, label: 'Level 1' },
              { id: 2, label: 'Level 2' },
              { id: 3, label: 'Level 3' },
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
                  ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                  : 'text-[#5B5146] hover:text-[#241E18]'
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
          className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            onlyIqbFilter
              ? 'bg-[#B85021] border-[#B85021] text-[#FFFDF8]'
              : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18] hover:bg-[#F3EDE2]'
          }`}
        >
          IQB Pool 2026 ({QUESTIONS.filter((q) => Boolean(q.source)).length})
        </button>
      </div>

      {/* Aufgaben-Interface */}
      {!activeQuestion ? (
        <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-8 text-center space-y-3">
          <p className="text-sm font-medium text-[#241E18]">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] cursor-pointer"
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
                    setQuestionDirection(idx >= currentIndex ? 'right' : 'left');
                    setCurrentIndex(idx);
                    resetQuestionUiState();
                  }}
                  title={q.title}
                  className={`px-2.5 py-1.5 rounded-md text-xs border transition-colors shrink-0 tabular-nums cursor-pointer ${
                    isCurrent
                      ? 'bg-[#B85021] border-[#B85021] text-[#FFFDF8] font-semibold'
                      : saved?.correct
                      ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#1E5B3D] hover:bg-[#DFEFE5]'
                      : saved && !saved.correct
                      ? 'bg-[#FDF0EE] border-[#F2C0BA] text-[#962B1F] hover:bg-[#FADCD8]'
                      : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18] hover:bg-[#F3EDE2]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>

          {/* Aktive Aufgabe Card */}
          <div className="overflow-hidden">
            <div
              key={activeQuestion.id}
              className={`bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5 ${
                questionDirection === 'right' ? 'animate-slide-right' : 'animate-slide-left'
              }`}
            >
              {/* Aufgaben-Metadaten */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2D9C8]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#837769]">
                  <span className="text-[#241E18] font-semibold tabular-nums">
                    Aufgabe {currentIndex + 1} / {filteredQuestions.length}
                  </span>
                  {relatedTopic && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#B85021]">
                        {relatedTopic.code}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#5B5146]">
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
                  <div className="text-xs font-medium">
                    {user.solvedQuestions[activeQuestion.id].correct ? (
                      <span className="text-[#26734D]">Zuletzt richtig</span>
                    ) : (
                      <span className="text-[#B93829]">Wiederholung empfohlen</span>
                    )}
                  </div>
                )}
              </div>

              {/* Aufgabenstellung */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h2 className="text-base sm:text-lg font-semibold text-[#241E18]">
                    {activeQuestion.title}
                  </h2>
                  {activeQuestion.source && (
                    <span className="text-[11px] font-medium text-[#B85021]">
                      · {activeQuestion.source}
                    </span>
                  )}
                </div>
              <div className="text-sm text-[#241E18] leading-relaxed whitespace-pre-line bg-[#F3EDE2] border border-[#E2D9C8] rounded-lg p-4">
                <MathText text={activeQuestion.prompt} />
              </div>
              {activeQuestion.diagram && <QuestionDiagram diagram={activeQuestion.diagram} />}

              <div>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#837769] hover:text-[#241E18] transition-colors cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-[#B4690E]" />
                  <span>{showHint ? 'Hinweis ausblenden' : 'Tipp anzeigen'}</span>
                </button>
                {showHint && (
                  <div className="mt-2 p-3 rounded-lg bg-[#FDF5E6] border border-[#F2D69B] text-xs text-[#6B4414] animate-slide-down">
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
                      'bg-[#F3EDE2] border-[#E2D9C8] text-[#241E18] hover:bg-[#EFE8DA]';

                    if (revealedSolution) {
                      if (isCorrectOpt) {
                        optionStyle = 'bg-[#EEF7F1] border-[#26734D] text-[#241E18]';
                      } else if (isSelected && !isCorrectOpt) {
                        optionStyle = 'bg-[#FDF0EE] border-[#B93829] text-[#241E18]';
                      } else {
                        optionStyle = 'bg-[#F3EDE2] border-[#E2D9C8] text-[#A79B8D] opacity-75';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-[#FDF1E9] border-[#B85021] text-[#241E18]';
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
                          <span className="text-xs font-semibold uppercase text-[#837769] shrink-0">
                            {opt.id})
                          </span>
                          <span className="leading-relaxed">
                            <MathText text={opt.label} />
                          </span>
                        </div>
                        {revealedSolution && isCorrectOpt && (
                          <CheckCircle2 className="w-4 h-4 text-[#26734D] shrink-0" />
                        )}
                        {revealedSolution && isSelected && !isCorrectOpt && (
                          <XCircle className="w-4 h-4 text-[#B93829] shrink-0" />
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
                    className="px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer"
                  >
                    Antwort prüfen
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <label
                  htmlFor="free-text-answer"
                  className="block text-xs font-medium text-[#5B5146]"
                >
                  Dein Rechenweg / Ergebnis (Notizfeld)
                </label>
                <textarea
                  id="free-text-answer"
                  rows={4}
                  value={freeTextInput}
                  onChange={(e) => setFreeTextInput(e.target.value)}
                  placeholder="Schreibe hier deine Zwischenschritte oder dein Endergebnis auf, bevor du mit der Musterlösung vergleichst..."
                  className="w-full bg-[#F3EDE2] border border-[#E2D9C8] focus:bg-[#FFFDF8] focus:border-[#B85021] focus:outline-none rounded-lg p-3.5 text-sm text-[#241E18] placeholder:text-[#A79B8D]"
                />

                {!revealedSolution && (
                  <button
                    type="button"
                    onClick={handleCompareFreeText}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer"
                  >
                    <span>Musterlösung vergleichen</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Lösungsbereich nach Aufdecken */}
            {revealedSolution && (
              <div className="pt-4 border-t border-[#E2D9C8] space-y-5 animate-slide-up">
                {activeQuestion.type === 'multiple-choice' && evaluatedCorrect !== null ? (
                  <div
                    className={`p-3.5 rounded-lg border flex items-center gap-2.5 text-xs font-medium ${
                      evaluatedCorrect
                        ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#1E5B3D]'
                        : 'bg-[#FDF0EE] border-[#F2C0BA] text-[#962B1F]'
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
                        <span>
                          Noch nicht ganz richtig. Geh den Lösungsweg Schritt für Schritt durch.
                        </span>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#241E18]">
                      <HelpCircle className="w-4 h-4 text-[#B85021] shrink-0" />
                      <span>Wie stimmig war dein Rechenweg mit der Musterlösung?</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelfAssessFreeText(true)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          evaluatedCorrect === true
                            ? 'bg-[#EEF7F1] border-[#26734D] text-[#1E5B3D]'
                            : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                        }`}
                      >
                        Richtig gelöst
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelfAssessFreeText(false)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                          evaluatedCorrect === false
                            ? 'bg-[#FDF0EE] border-[#B93829] text-[#962B1F]'
                            : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                        }`}
                      >
                        Noch unsicher / Falsch
                      </button>
                    </div>
                  </div>
                )}

                {/* Vollständiger Lösungsweg */}
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#837769]">
                    Vollständiger Lösungsweg
                  </h3>
                  {activeQuestion.solutionSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] space-y-2 animate-stagger"
                      style={{ '--stagger-delay': `${Math.min(idx * 45, 220)}ms` } as React.CSSProperties}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#B85021] font-semibold tabular-nums">
                          {idx + 1}.
                        </span>
                        <span className="text-xs font-semibold text-[#241E18]">{step.title}</span>
                      </div>
                      <p className="text-xs text-[#5B5146] leading-relaxed">
                        <MathText text={step.explanation} />
                      </p>
                      {step.math && <MathBlock latex={step.math} />}
                    </div>
                  ))}
                  <div className="p-3.5 rounded-lg bg-[#FDF1E9] border border-[#F0C9B5] text-xs text-[#241E18] whitespace-pre-line">
                    <span className="font-semibold text-[#B85021] mr-2">Endergebnis:</span>
                    <MathText text={activeQuestion.finalAnswer} />
                  </div>
                </div>

                {/* Konfidenz-Abfrage */}
                {evaluatedCorrect !== null && (
                  <div className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-[#241E18]">
                          Wie schwer fiel dir diese Aufgabe?
                        </div>
                        <div className="text-[11px] text-[#837769]">
                          Speichert deinen Lernstand und steuert die nächste Stufen-Empfehlung.
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {(
                          [
                            {
                              id: 'leicht',
                              label: 'Leicht',
                              active: 'bg-[#EEF7F1] border-[#26734D] text-[#1E5B3D]',
                            },
                            {
                              id: 'mittel',
                              label: 'Mittel',
                              active: 'bg-[#FDF5E6] border-[#B4690E] text-[#8A4F09]',
                            },
                            {
                              id: 'schwer',
                              label: 'Schwer',
                              active: 'bg-[#FDF0EE] border-[#B93829] text-[#962B1F]',
                            },
                          ] as const
                        ).map((rating) => (
                          <button
                            key={rating.id}
                            type="button"
                            onClick={() => handleRateConfidence(rating.id)}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                              selectedConfidence === rating.id
                                ? rating.active
                                : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                            }`}
                          >
                            {rating.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Adaptive Stufen-Empfehlung */}
                    {adaptiveSuggestion && (
                      <div className="pt-3 border-t border-[#E2D9C8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-[#5B5146]">{adaptiveSuggestion.text}</p>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {adaptiveSuggestion.mode === 'reinforce' && relatedTopic && (
                            <button
                              type="button"
                              onClick={() => onOpenTopic(relatedTopic.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FFFDF8] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-[#B85021]" />
                              <span>Theorie: {relatedTopic.code}</span>
                            </button>
                          )}
                          {adaptiveSuggestion.targetQuestion && (
                            <button
                              type="button"
                              onClick={() => jumpToQuestion(adaptiveSuggestion.targetQuestion!)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FDF1E9] hover:bg-[#FAE4D6] border border-[#F0C9B5] text-xs font-semibold text-[#B85021] cursor-pointer"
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
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5146] hover:text-[#B85021] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#B85021]" />
                      <span>Passendes Theorie-Kapitel: {relatedTopic.title}</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-medium text-[#FFFDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Nächste Aufgabe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
