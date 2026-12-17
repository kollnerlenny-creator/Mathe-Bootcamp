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
      className="bg-[#121316] border border-[#222327] rounded-xl p-5 sm:p-6 space-y-5"
    >
      {/* Header & Exercise Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#222327]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#5E6AD2] mb-1">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Direkt-Übung nach Theorie-Input</span>
          </div>
          <h2 className="text-base font-semibold text-[#F7F8F8]">
            Übungsaufgaben zu diesem Teilthema ({solvedForTopic}/{topicQuestions.length} gelöst)
          </h2>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#08090A] border border-[#222327] self-start sm:self-auto overflow-x-auto max-w-full">
          {topicQuestions.map((q, idx) => {
            const rec = user.solvedQuestions[q.id];
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  resetUi();
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                    : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
                }`}
              >
                {rec?.correct ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#26B562]" />
                ) : rec && !rec.correct ? (
                  <XCircle className="w-3.5 h-3.5 text-[#EB5757]" />
                ) : null}
                <span>Übung {idx + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A8F98]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-[#F7F8F8]">{activeQuestion.title}</span>
          {activeQuestion.source && (
            <span className="font-mono text-[10px] text-[#5E6AD2] bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 px-1.5 py-0.5 rounded">
              {activeQuestion.source}
            </span>
          )}
          <span aria-hidden="true">·</span>
          <span>{activeQuestion.examPart === 'teil-a' ? 'Hilfsmittelfrei' : 'GTR/Tafelwerk'}</span>
          <span aria-hidden="true">·</span>
          <span>{TRAINING_LEVEL_TITLES[activeQuestion.difficulty]}</span>
        </div>

        {savedRecord && (
          <span
            className={`font-mono text-xs ${
              savedRecord.correct ? 'text-[#26B562]' : 'text-[#EB5757]'
            }`}
          >
            {savedRecord.correct ? 'Bereits richtig gelöst' : 'Wiederholung empfohlen'}
          </span>
        )}
      </div>

      {/* Prompt & optional Diagram */}
      <div className="space-y-3">
        <div className="text-sm text-[#F7F8F8]/95 leading-relaxed whitespace-pre-line bg-[#08090A] border border-[#222327] rounded-lg p-4">
          <MathText text={activeQuestion.prompt} />
        </div>
        {activeQuestion.diagram && <QuestionDiagram diagram={activeQuestion.diagram} />}
      </div>

      {/* Hint */}
      <div>
        <button
          type="button"
          onClick={() => setShowHint((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs text-[#8A8F98] hover:text-[#F7F8F8] transition-colors cursor-pointer"
        >
          <Lightbulb className="w-3.5 h-3.5 text-[#F2C94C]" />
          <span>{showHint ? 'Tipp ausblenden' : 'Tipp anzeigen'}</span>
        </button>
        {showHint && (
          <div className="mt-2 p-3 rounded-lg bg-[#F2C94C]/10 border border-[#F2C94C]/25 text-xs text-[#F7F8F8]/90">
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

              let style = 'bg-[#08090A] border-[#222327] text-[#F7F8F8] hover:bg-[#1A1C21]';
              if (revealedSolution) {
                if (isCorrectOpt) {
                  style = 'bg-[#26B562]/15 border-[#26B562]/50 text-[#F7F8F8]';
                } else if (isSelected && !isCorrectOpt) {
                  style = 'bg-[#EB5757]/15 border-[#EB5757]/50 text-[#F7F8F8]';
                } else {
                  style = 'bg-[#08090A] border-[#222327] text-[#8A8F98] opacity-70';
                }
              } else if (isSelected) {
                style = 'bg-[#5E6AD2]/15 border-[#5E6AD2] text-[#F7F8F8]';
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
              className="px-4 py-2 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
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
            className="w-full bg-[#08090A] border border-[#222327] focus:border-[#5E6AD2] focus:outline-none rounded-lg p-3 text-sm text-[#F7F8F8] placeholder:text-[#4A4C52]"
          />
          {!revealedSolution && (
            <button
              type="button"
              onClick={() => setRevealedSolution(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
            >
              <span>Musterlösung vergleichen</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Solution & Self-Assessment */}
      {revealedSolution && (
        <div className="pt-4 border-t border-[#222327] space-y-4">
          {activeQuestion.type === 'multiple-choice' && evaluatedCorrect !== null ? (
            <div
              className={`p-3 rounded-lg border flex items-center gap-2 text-xs font-medium ${
                evaluatedCorrect
                  ? 'bg-[#26B562]/10 border-[#26B562]/30 text-[#26B562]'
                  : 'bg-[#EB5757]/10 border-[#EB5757]/30 text-[#EB5757]'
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
            <div className="p-3.5 rounded-lg bg-[#08090A] border border-[#222327] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#F7F8F8]">
                <HelpCircle className="w-4 h-4 text-[#5E6AD2] shrink-0" />
                <span>War dein Rechenweg korrekt?</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEvaluatedCorrect(true)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
                    evaluatedCorrect === true
                      ? 'bg-[#26B562]/20 border-[#26B562] text-[#26B562]'
                      : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
                  }`}
                >
                  Richtig gelöst
                </button>
                <button
                  type="button"
                  onClick={() => setEvaluatedCorrect(false)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
                    evaluatedCorrect === false
                      ? 'bg-[#EB5757]/20 border-[#EB5757] text-[#EB5757]'
                      : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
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
                className="p-3.5 rounded-lg bg-[#08090A] border border-[#222327] space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#5E6AD2] font-semibold">
                    0{idx + 1}.
                  </span>
                  <span className="text-xs font-semibold text-[#F7F8F8]">{step.title}</span>
                </div>
                <p className="text-xs text-[#8A8F98]">
                  <MathText text={step.explanation} />
                </p>
                {step.math && <MathBlock latex={step.math} />}
              </div>
            ))}
            <div className="p-3 rounded-lg bg-[#1A1C21] border border-[#222327] text-xs text-[#F7F8F8] whitespace-pre-line">
              <span className="font-semibold text-[#5E6AD2] mr-2">Endergebnis:</span>
              <MathText text={activeQuestion.finalAnswer} />
            </div>
          </div>

          {evaluatedCorrect !== null && (
            <div className="p-3.5 rounded-lg bg-[#08090A] border border-[#222327] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#8A8F98]">
                Schwierigkeits-Einschätzung speichern:
              </span>
              <div className="flex items-center gap-2">
                {(
                  [
                    {
                      id: 'leicht',
                      label: 'Leicht',
                      active: 'bg-[#26B562]/20 border-[#26B562] text-[#26B562]',
                    },
                    {
                      id: 'mittel',
                      label: 'Mittel',
                      active: 'bg-[#F2C94C]/20 border-[#F2C94C] text-[#F2C94C]',
                    },
                    {
                      id: 'schwer',
                      label: 'Schwer',
                      active: 'bg-[#EB5757]/20 border-[#EB5757] text-[#EB5757]',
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
                        : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8]'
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
                  setActiveIdx((prev) => prev + 1);
                  resetUi();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] cursor-pointer"
              >
                <span>Weiter zu Übung {activeIdx + 2}</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#5E6AD2]" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
