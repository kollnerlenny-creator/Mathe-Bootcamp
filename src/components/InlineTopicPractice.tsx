import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Dumbbell,
  HelpCircle,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import {
  ConfidenceRating,
  Question,
  SolvedQuestionRecord,
  UserProgress,
} from '../types';
import { TRAINING_LEVEL_TITLES } from '../utils/formatters';
import { MathBlock, MathText } from './MathText';
import { QuestionDiagram } from './QuestionDiagram';

interface InlineTopicPracticeProps {
  topicId: string;
  user: UserProgress;
  onSaveAttempt: (
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId: string
  ) => void;
}

export const InlineTopicPractice: React.FC<InlineTopicPracticeProps> = ({
  topicId,
  user,
  onSaveAttempt,
}) => {
  const topicQuestions: Question[] = QUESTIONS.filter((q) => q.relatedTopicId === topicId);
  const [activeIdx, setActiveIdx] = useState(0);
  const [exerciseDirection, setExerciseDirection] = useState<'left' | 'right'>('right');

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [freeTextInput, setFreeTextInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [revealedSolution, setRevealedSolution] = useState(false);
  const [evaluatedCorrect, setEvaluatedCorrect] = useState<boolean | null>(null);
  const [selectedConfidence, setSelectedConfidence] = useState<ConfidenceRating | null>(null);

  useEffect(() => {
    setActiveIdx(0);
    resetUi();
  }, [topicId]);

  function resetUi() {
    setSelectedOptionId(null);
    setFreeTextInput('');
    setShowHint(false);
    setRevealedSolution(false);
    setEvaluatedCorrect(null);
    setSelectedConfidence(null);
  }

  if (topicQuestions.length === 0) return null;

  const activeQuestion = topicQuestions[activeIdx] ?? topicQuestions[0];
  const savedRecord = user.solvedQuestions[activeQuestion.id];

  const handleCheckMc = () => {
    if (!selectedOptionId) return;
    const isCorrect = selectedOptionId === activeQuestion.correctOptionId;
    setEvaluatedCorrect(isCorrect);
    setRevealedSolution(true);
  };

  const handleRateConfidence = (confidence: ConfidenceRating) => {
    if (evaluatedCorrect === null) return;
    setSelectedConfidence(confidence);
    onSaveAttempt(
      activeQuestion.id,
      {
        correct: evaluatedCorrect,
        confidence,
        difficulty: activeQuestion.difficulty,
        timestamp: Date.now(),
      },
      topicId
    );
  };

  const solvedForTopic = topicQuestions.filter(
    (q) => user.solvedQuestions[q.id]?.correct
  ).length;

  return (
    <section
      aria-label="Direkt-Übungen zum Teilthema"
      className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5 overflow-hidden"
    >
      {/* Header & Exercise Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2D9C8]">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#B85021] font-semibold mb-1">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Direkt-Übung nach Theorie-Input</span>
          </div>
          <h2 className="text-base font-semibold text-[#241E18]">
            Übungsaufgaben zu diesem Teilthema ({solvedForTopic}/{topicQuestions.length} gelöst)
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8] self-start sm:self-auto overflow-x-auto max-w-full">
          {topicQuestions.map((q, idx) => {
            const rec = user.solvedQuestions[q.id];
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setExerciseDirection(idx >= activeIdx ? 'right' : 'left');
                  setActiveIdx(idx);
                  resetUi();
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isCurrent
                    ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                    : 'text-[#5B5146] hover:text-[#241E18]'
                }`}
              >
                {rec?.correct ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#26734D]" />
                ) : rec && !rec.correct ? (
                  <XCircle className="w-3.5 h-3.5 text-[#B93829]" />
                ) : null}
                <span>Übung {idx + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#837769]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[#241E18]">{activeQuestion.title}</span>
          {activeQuestion.source && (
            <span className="text-[11px] font-medium text-[#B85021]">
              · {activeQuestion.source}
            </span>
          )}
          <span aria-hidden="true">·</span>
          <span>{activeQuestion.examPart === 'teil-a' ? 'Hilfsmittelfrei' : 'GTR/Tafelwerk'}</span>
          <span aria-hidden="true">·</span>
          <span>{TRAINING_LEVEL_TITLES[activeQuestion.difficulty]}</span>
        </div>

        {savedRecord && (
          <span
            className={`text-xs font-medium ${
              savedRecord.correct ? 'text-[#26734D]' : 'text-[#B93829]'
            }`}
          >
            {savedRecord.correct ? 'Bereits richtig gelöst' : 'Wiederholung empfohlen'}
          </span>
        )}
      </div>

      {/* Prompt & optional Diagram */}
      <div
        key={activeQuestion.id}
        className={`space-y-3 ${
          exerciseDirection === 'right' ? 'animate-slide-right' : 'animate-slide-left'
        }`}
      >
        <div className="text-sm text-[#241E18] leading-relaxed whitespace-pre-line bg-[#F3EDE2] border border-[#E2D9C8] rounded-lg p-4">
          <MathText text={activeQuestion.prompt} />
        </div>
        {activeQuestion.diagram && <QuestionDiagram diagram={activeQuestion.diagram} />}
      </div>

      {/* Hint */}
      <div>
        <button
          type="button"
          onClick={() => setShowHint((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#837769] hover:text-[#241E18] transition-colors cursor-pointer"
        >
          <Lightbulb className="w-3.5 h-3.5 text-[#B4690E]" />
          <span>{showHint ? 'Tipp ausblenden' : 'Tipp anzeigen'}</span>
        </button>
        {showHint && (
          <div className="mt-2 p-3 rounded-lg bg-[#FDF5E6] border border-[#F2D69B] text-xs text-[#6B4414] animate-slide-down">
            <MathText text={activeQuestion.hint} />
          </div>
        )}
      </div>

      {/* Answer Input */}
      {activeQuestion.type === 'multiple-choice' && activeQuestion.options ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-2">
            {activeQuestion.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              const isCorrectOpt = opt.id === activeQuestion.correctOptionId;

              let style = 'bg-[#F3EDE2] border-[#E2D9C8] text-[#241E18] hover:bg-[#EFE8DA]';
              if (revealedSolution) {
                if (isCorrectOpt) {
                  style = 'bg-[#EEF7F1] border-[#26734D] text-[#241E18]';
                } else if (isSelected && !isCorrectOpt) {
                  style = 'bg-[#FDF0EE] border-[#B93829] text-[#241E18]';
                } else {
                  style = 'bg-[#F3EDE2] border-[#E2D9C8] text-[#A79B8D] opacity-75';
                }
              } else if (isSelected) {
                style = 'bg-[#FDF1E9] border-[#B85021] text-[#241E18]';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={revealedSolution}
                  onClick={() => setSelectedOptionId(opt.id)}
                  className={`w-full px-4 py-2.5 rounded-lg border text-left text-sm flex items-center justify-between gap-3 transition-colors ${style} ${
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
              className="px-4 py-2 rounded-lg bg-[#B85021] hover:bg-[#9C4118] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer"
            >
              Antwort prüfen
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <textarea
            rows={3}
            value={freeTextInput}
            onChange={(e) => setFreeTextInput(e.target.value)}
            placeholder="Notiere deinen Ansatz oder dein Ergebnis, bevor du die Musterlösung aufdeckst..."
            className="w-full bg-[#F3EDE2] border border-[#E2D9C8] focus:bg-[#FFFDF8] focus:border-[#B85021] focus:outline-none rounded-lg p-3 text-sm text-[#241E18] placeholder:text-[#A79B8D]"
          />
          {!revealedSolution && (
            <button
              type="button"
              onClick={() => setRevealedSolution(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer"
            >
              <span>Musterlösung vergleichen</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Solution & Self-Assessment */}
      {revealedSolution && (
        <div className="pt-4 border-t border-[#E2D9C8] space-y-4 animate-slide-up">
          {activeQuestion.type === 'multiple-choice' && evaluatedCorrect !== null ? (
            <div
              className={`p-3 rounded-lg border flex items-center gap-2 text-xs font-medium ${
                evaluatedCorrect
                  ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#1E5B3D]'
                  : 'bg-[#FDF0EE] border-[#F2C0BA] text-[#962B1F]'
              }`}
            >
              {evaluatedCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Richtig gelöst!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Nicht ganz richtig — prüfe die Schritte unten.</span>
                </>
              )}
            </div>
          ) : (
            <div className="p-3.5 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#241E18]">
                <HelpCircle className="w-4 h-4 text-[#B85021] shrink-0" />
                <span>War dein Rechenweg korrekt?</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEvaluatedCorrect(true)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
                    evaluatedCorrect === true
                      ? 'bg-[#EEF7F1] border-[#26734D] text-[#1E5B3D]'
                      : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                  }`}
                >
                  Richtig gelöst
                </button>
                <button
                  type="button"
                  onClick={() => setEvaluatedCorrect(false)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
                    evaluatedCorrect === false
                      ? 'bg-[#FDF0EE] border-[#B93829] text-[#962B1F]'
                      : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                  }`}
                >
                  Noch unsicher
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            {activeQuestion.solutionSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] space-y-1.5 animate-stagger"
                style={{ '--stagger-delay': `${Math.min(idx * 45, 220)}ms` } as React.CSSProperties}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#B85021] font-semibold tabular-nums">
                    {idx + 1}.
                  </span>
                  <span className="text-xs font-semibold text-[#241E18]">{step.title}</span>
                </div>
                <p className="text-xs text-[#5B5146]">
                  <MathText text={step.explanation} />
                </p>
                {step.math && <MathBlock latex={step.math} />}
              </div>
            ))}
            <div className="p-3 rounded-lg bg-[#FDF1E9] border border-[#F0C9B5] text-xs text-[#241E18] whitespace-pre-line">
              <span className="font-semibold text-[#B85021] mr-2">Endergebnis:</span>
              <MathText text={activeQuestion.finalAnswer} />
            </div>
          </div>

          {evaluatedCorrect !== null && (
            <div className="p-3.5 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#5B5146]">
                Schwierigkeits-Einschätzung speichern:
              </span>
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
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRateConfidence(r.id)}
                    className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      selectedConfidence === r.id
                        ? r.active
                        : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeIdx < topicQuestions.length - 1 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setExerciseDirection('right');
                  setActiveIdx((prev) => prev + 1);
                  resetUi();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-colors cursor-pointer"
              >
                <span>Weiter zu Übung {activeIdx + 2}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#B85021]" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
