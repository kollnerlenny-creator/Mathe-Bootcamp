import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  ExternalLink,
  FileSpreadsheet,
  Lightbulb,
  ListChecks,
  Lock,
  PenTool,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Unlock,
  X,
  XCircle,
  Youtube,
} from 'lucide-react';
import {
  findStepAndLb,
  getMandatoryStepCount,
  getOrderedLernbereiche,
  getOrderedSteps,
  WAHLBEREICHE,
} from '../data/bootcamp';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import {
  createEmptyStepProgress,
  getStepProgress,
  isStepUnlocked,
  unlockPhase,
} from '../services/bootcampService';
import { Category, SolvedQuestionRecord, Topic, UserProgress } from '../types';
import {
  BootcampDrill,
  BootcampOrderMode,
  BootcampPhase,
  BootcampState,
  DrillAttemptState,
  StepProgress,
} from '../types/bootcamp';
import {
  ChapterDetailPanel,
  ChecklistPanel,
  FormulasPanel,
} from './BootcampReferencePanels';
import { MathBlock, MathText } from './MathText';

export type BootcampSubView = 'runner' | 'formulas' | 'checklist' | 'chapter';

interface BootcampViewProps {
  user: UserProgress;
  bootcampState: BootcampState;
  subView: BootcampSubView;
  onSubViewChange: (view: BootcampSubView) => void;
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string | null) => void;
  categoryFilter: Category | 'all';
  onCategoryFilterChange: (cat: Category | 'all') => void;
  onUpdateState: (next: BootcampState) => void;
  onSaveQuestionAttempt: (
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId: string
  ) => void;
  onToggleTopicCompleted: (topicId: string) => void;
  onToggleTopicWeak: (topicId: string) => void;
  onStartTopicTraining: (topic: Topic) => void;
}

const PHASE_LABELS: { id: BootcampPhase; label: string; short: string }[] = [
  { id: 1, label: 'Kurz-Check', short: '1. Check' },
  { id: 2, label: 'Erklärung (LK)', short: '2. Theorie' },
  { id: 3, label: 'Musterbeispiel', short: '3. Beispiel' },
  { id: 4, label: 'Drill-Aufgaben', short: '4. Drills' },
  { id: 5, label: 'Korrektur & Gate', short: '5. Gate' },
];

interface DrillCardProps {
  drill: BootcampDrill;
  attempt?: DrillAttemptState;
  onSaveAttempt: (next: DrillAttemptState) => void;
  isExtra?: boolean;
}

const DrillCard: React.FC<DrillCardProps> = ({ drill, attempt, onSaveAttempt, isExtra }) => {
  const [showHint, setShowHint] = useState(false);
  const [localAnswer, setLocalAnswer] = useState(attempt?.userAnswer ?? '');
  const [selectedOpt, setSelectedOpt] = useState(attempt?.selectedOptionId ?? '');

  const isChecked = Boolean(attempt?.checked);
  const isNoAid = drill.mode === 'ohne-hilfsmittel';

  const handleReveal = () => {
    const autoPassed =
      drill.options && drill.correctOptionId
        ? selectedOpt === drill.correctOptionId
        : attempt?.passed ?? null;
    onSaveAttempt({
      checked: true,
      passed: autoPassed,
      selectedOptionId: selectedOpt || undefined,
      userAnswer: localAnswer,
    });
  };

  const handleSelfEval = (passed: boolean) => {
    onSaveAttempt({
      checked: true,
      passed,
      selectedOptionId: selectedOpt || undefined,
      userAnswer: localAnswer,
    });
  };

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
        isExtra
          ? 'bg-[#FDF5E6]/70 border-[#E8C587]'
          : 'bg-[#FFFDF8] border-[#E2D9C8]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded border ${
              isNoAid
                ? 'bg-[#FDF1E9] border-[#F0C9B5] text-[#B85021]'
                : 'bg-[#EEF4FA] border-[#BBD0E6] text-[#22527F]'
            }`}
          >
            {isNoAid ? <PenTool className="w-3 h-3" /> : <Calculator className="w-3 h-3" />}
            <span>
              {isNoAid ? 'Ohne Hilfsmittel (Teil A)' : 'Mit Hilfsmitteln · CAS / Formelsammlung'}
            </span>
          </span>
          {isExtra && (
            <span className="text-[11px] font-semibold text-[#8A4F09]">
              · Gezielte Zusatzaufgabe
            </span>
          )}
        </div>

        {attempt?.passed === true && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#26734D]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Sicher gelöst
          </span>
        )}
        {attempt?.passed === false && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B93829]">
            <XCircle className="w-3.5 h-3.5" />
            Nachbessern
          </span>
        )}
      </div>

      <div>
        <h4 className="text-sm font-semibold text-[#241E18] mb-2">{drill.title}</h4>
        <div className="text-sm text-[#241E18] leading-relaxed bg-[#F3EDE2] border border-[#E2D9C8] rounded-lg p-3.5">
          <MathText text={drill.prompt} />
        </div>
      </div>

      {drill.hint && (
        <div>
          <button
            type="button"
            onClick={() => setShowHint((p) => !p)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#837769] hover:text-[#241E18] cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5 text-[#B4690E]" />
            <span>{showHint ? 'Tipp ausblenden' : 'Tipp anzeigen'}</span>
          </button>
          {showHint && (
            <div className="mt-2 p-3 rounded-lg bg-[#FDF5E6] border border-[#F2D69B] text-xs text-[#6B4414]">
              <MathText text={drill.hint} />
            </div>
          )}
        </div>
      )}

      {drill.options && drill.options.length > 0 ? (
        <div className="space-y-2">
          {drill.options.map((opt) => {
            const active = selectedOpt === opt.id;
            const correct = opt.id === drill.correctOptionId;
            let cls = 'bg-[#F3EDE2] border-[#E2D9C8] text-[#241E18] hover:bg-[#EFE8DA]';
            if (isChecked) {
              if (correct) cls = 'bg-[#EEF7F1] border-[#26734D] text-[#1E5B3D]';
              else if (active && !correct) cls = 'bg-[#FDF0EE] border-[#B93829] text-[#962B1F]';
            } else if (active) {
              cls = 'bg-[#FDF1E9] border-[#B85021] text-[#241E18]';
            }
            return (
              <button
                key={opt.id}
                type="button"
                disabled={isChecked}
                onClick={() => setSelectedOpt(opt.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center gap-3 transition-colors ${cls} ${
                  isChecked ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span className="text-xs font-semibold uppercase text-[#837769] shrink-0">
                  {opt.id})
                </span>
                <MathText text={opt.label} />
              </button>
            );
          })}
        </div>
      ) : (
        <textarea
          rows={3}
          value={localAnswer}
          onChange={(e) => setLocalAnswer(e.target.value)}
          placeholder="Notiere deinen vollständigen Rechenweg & dein Ergebnis..."
          className="w-full rounded-lg bg-[#F3EDE2] focus:bg-[#FFFDF8] border border-[#E2D9C8] focus:border-[#B85021] focus:outline-none p-3 text-sm text-[#241E18] placeholder:text-[#A79B8D]"
        />
      )}

      {!isChecked ? (
        <button
          type="button"
          disabled={Boolean(drill.options?.length) && !selectedOpt}
          onClick={handleReveal}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B85021] hover:bg-[#9C4118] disabled:opacity-40 text-xs font-semibold text-[#FFFDF8] transition-colors cursor-pointer"
        >
          <span>Korrektur anzeigen &amp; vergleichen</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      ) : (
        <div className="pt-3 border-t border-[#E2D9C8] space-y-3 animate-slide-up">
          <div className="space-y-2">
            {drill.steps.map((step, i) => (
              <div
                key={i}
                className="rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] p-3 space-y-1"
              >
                <div className="text-xs font-semibold text-[#241E18]">
                  <span className="text-[#B85021] mr-1.5">{i + 1}.</span>
                  {step.title}
                </div>
                <p className="text-xs text-[#5B5146]">
                  <MathText text={step.explanation} />
                </p>
                {step.math && <MathBlock latex={step.math} />}
              </div>
            ))}
            <div className="p-3 rounded-lg bg-[#FDF1E9] border border-[#F0C9B5] text-xs text-[#241E18]">
              <span className="font-semibold text-[#B85021] mr-1.5">Ergebnis:</span>
              <MathText text={drill.finalAnswer} />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8]">
            <span className="text-xs font-medium text-[#241E18]">
              Ehrliche Selbstkorrektur — sitzt dieser Schritt?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelfEval(true)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                  attempt?.passed === true
                    ? 'bg-[#EEF7F1] border-[#26734D] text-[#1E5B3D]'
                    : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                }`}
              >
                Sicher gelöst
              </button>
              <button
                type="button"
                onClick={() => handleSelfEval(false)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                  attempt?.passed === false
                    ? 'bg-[#FDF0EE] border-[#B93829] text-[#962B1F]'
                    : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                }`}
              >
                Fehler / unsicher
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const BootcampView: React.FC<BootcampViewProps> = ({
  user,
  bootcampState,
  subView,
  onSubViewChange,
  selectedTopicId,
  onSelectTopic,
  categoryFilter,
  onCategoryFilterChange,
  onUpdateState,
  onSaveQuestionAttempt,
  onToggleTopicCompleted,
  onToggleTopicWeak,
  onStartTopicTraining,
}) => {
  const [wbModalOpen, setWbModalOpen] = useState(false);
  const [curriculumOpenMobile, setCurriculumOpenMobile] = useState(false);
  const [expandedLbIds, setExpandedLbIds] = useState<Record<string, boolean>>({});
  const [visibleMusterSteps, setVisibleMusterSteps] = useState<number>(99);

  // Local Kurz-Check draft answers per step
  const [kcDrafts, setKcDrafts] = useState<Record<string, { opt?: string; text?: string }>>({});

  const orderedLbs = useMemo(
    () => getOrderedLernbereiche(bootcampState.orderMode, bootcampState.selectedWahlbereiche),
    [bootcampState.orderMode, bootcampState.selectedWahlbereiche]
  );

  const orderedSteps = useMemo(
    () => getOrderedSteps(bootcampState.orderMode, bootcampState.selectedWahlbereiche),
    [bootcampState.orderMode, bootcampState.selectedWahlbereiche]
  );

  const orderedStepIds = useMemo(() => orderedSteps.map((x) => x.step.id), [orderedSteps]);

  const activeEntry = useMemo(() => {
    const found = orderedSteps.find((x) => x.step.id === bootcampState.currentStepId);
    return found ?? orderedSteps[0];
  }, [orderedSteps, bootcampState.currentStepId]);

  const activeLb = activeEntry.lb;
  const activeStep = activeEntry.step;
  const activeProgress: StepProgress = getStepProgress(bootcampState, activeStep.id);
  const linkedTopic = useMemo(
    () =>
      activeStep.relatedTopicId
        ? TOPICS.find((t) => t.id === activeStep.relatedTopicId) ?? null
        : null,
    [activeStep.relatedTopicId]
  );
  const selectedChapterTopic = useMemo(
    () => (selectedTopicId ? TOPICS.find((t) => t.id === selectedTopicId) ?? null : null),
    [selectedTopicId]
  );

  const totalSteps = orderedSteps.length;
  const passedCount = orderedSteps.filter(
    (entry) => bootcampState.stepProgress[entry.step.id]?.gatePassed
  ).length;
  const mandatoryTotal = getMandatoryStepCount();

  const activeStepIdx = orderedSteps.findIndex((x) => x.step.id === activeStep.id);
  const nextEntry = activeStepIdx >= 0 && activeStepIdx < orderedSteps.length - 1
    ? orderedSteps[activeStepIdx + 1]
    : null;

  const updateStepProgress = (stepId: string, updater: (prev: StepProgress) => StepProgress) => {
    const prev = getStepProgress(bootcampState, stepId);
    onUpdateState({
      ...bootcampState,
      stepProgress: {
        ...bootcampState.stepProgress,
        [stepId]: updater(prev),
      },
    });
  };

  const handleSetOrder = (mode: BootcampOrderMode) => {
    const nextOrdered = getOrderedSteps(mode, bootcampState.selectedWahlbereiche);
    onUpdateState({
      ...bootcampState,
      orderMode: mode,
      currentStepId: bootcampState.started
        ? bootcampState.currentStepId
        : nextOrdered[0]?.step.id ?? bootcampState.currentStepId,
    });
  };

  const handleStartBootcamp = (startLbId?: string) => {
    const targetEntry = startLbId
      ? orderedSteps.find((x) => x.lb.id === startLbId) ?? orderedSteps[0]
      : orderedSteps[0];
    onUpdateState({
      ...bootcampState,
      started: true,
      currentStepId: targetEntry.step.id,
    });
    setExpandedLbIds({ [targetEntry.lb.id]: true });
    setVisibleMusterSteps(1);
  };

  const handleSelectStep = (stepId: string) => {
    if (!isStepUnlocked(bootcampState, orderedStepIds, stepId)) return;
    const entry = findStepAndLb(stepId);
    onUpdateState({
      ...bootcampState,
      started: true,
      currentStepId: stepId,
    });
    if (entry) {
      setExpandedLbIds((prev) => ({ ...prev, [entry.lb.id]: true }));
    }
    setCurriculumOpenMobile(false);
    setVisibleMusterSteps(99);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (topicId: string) => {
    onSelectTopic(topicId);
    onSubViewChange('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToStep = (stepId: string) => {
    const entry = findStepAndLb(stepId);
    onUpdateState({
      ...bootcampState,
      started: true,
      currentStepId: stepId,
    });
    if (entry) {
      setExpandedLbIds((prev) => ({ ...prev, [entry.lb.id]: true }));
    }
    onSelectTopic(null);
    onSubViewChange('runner');
    setVisibleMusterSteps(99);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitKurzCheck = () => {
    const results: StepProgress['kurzCheckResults'] = {};
    for (const item of activeStep.kurzCheck) {
      const draft = kcDrafts[item.id] ?? {};
      const passed = item.options && item.correctOptionId
        ? draft.opt === item.correctOptionId
        : Boolean((draft.text ?? '').trim().length > 0);
      results[item.id] = {
        selectedOptionId: draft.opt,
        answer: draft.text,
        passed,
      };
    }
    updateStepProgress(activeStep.id, (prev) => ({
      ...unlockPhase(prev, 2),
      phase: 1, // Keep on phase 1 so user reads feedback before advancing!
      kurzCheckDone: true,
      kurzCheckResults: results,
    }));
  };

  const handleDrillAttempt = (drill: BootcampDrill, attempt: DrillAttemptState) => {
    if (drill.relatedQuestionId && attempt.passed !== null) {
      const q = QUESTIONS.find((item) => item.id === drill.relatedQuestionId);
      if (q) {
        onSaveQuestionAttempt(
          q.id,
          {
            correct: attempt.passed,
            confidence: attempt.passed ? 'mittel' : 'schwer',
            difficulty: q.difficulty,
            timestamp: Date.now(),
          },
          q.relatedTopicId
        );
      }
    }

    updateStepProgress(activeStep.id, (prev) => {
      const nextDrills = {
        ...prev.drillResults,
        [drill.id]: attempt,
      };
      const anyFailed = Object.values(nextDrills).some((r) => r.passed === false);
      const needsExtra = prev.needsExtraTask || anyFailed;
      const allDrillsPassed = activeStep.drills.every((d) => nextDrills[d.id]?.passed === true);
      const extraSatisfied = !needsExtra || prev.extraTaskResult?.passed === true;
      const gatePassed = allDrillsPassed && extraSatisfied;

      return {
        ...prev,
        drillResults: nextDrills,
        needsExtraTask: needsExtra,
        gatePassed,
        gatePassedAt: gatePassed ? prev.gatePassedAt ?? Date.now() : undefined,
      };
    });
  };

  const handleExtraAttempt = (attempt: DrillAttemptState) => {
    updateStepProgress(activeStep.id, (prev) => {
      const allDrillsChecked = activeStep.drills.every((d) => prev.drillResults[d.id]?.checked);
      const allDrillsPassed = activeStep.drills.every((d) => prev.drillResults[d.id]?.passed === true);
      const gatePassed = attempt.passed === true && allDrillsChecked && (allDrillsPassed || attempt.passed === true);
      return {
        ...prev,
        extraTaskResult: attempt,
        gatePassed,
        gatePassedAt: gatePassed ? Date.now() : undefined,
      };
    });
  };

  const handleResetStep = () => {
    updateStepProgress(activeStep.id, () => createEmptyStepProgress());
  };

  const handlePassGateAndNext = () => {
    if (
      activeStep.relatedTopicId &&
      !user.completedTopics.includes(activeStep.relatedTopicId)
    ) {
      // Only mark the broader theory chapter complete once all steps pointing to it passed their gate
      const sameTopicSteps = orderedSteps.filter(
        (x) => x.step.relatedTopicId === activeStep.relatedTopicId
      );
      const allPassed = sameTopicSteps.every(
        (x) => x.step.id === activeStep.id || bootcampState.stepProgress[x.step.id]?.gatePassed
      );
      if (allPassed) {
        onToggleTopicCompleted(activeStep.relatedTopicId);
      }
    }
    if (nextEntry) {
      onUpdateState({
        ...bootcampState,
        currentStepId: nextEntry.step.id,
      });
      setExpandedLbIds((prev) => ({ ...prev, [nextEntry.lb.id]: true }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectWahlbereich = (slot: 'jg11' | 'jg12', wbId: string | null) => {
    const otherSlot = slot === 'jg11' ? 'jg12' : 'jg11';
    const nextSelected = { ...bootcampState.selectedWahlbereiche };
    if (wbId && nextSelected[otherSlot] === wbId) {
      nextSelected[otherSlot] = null;
    }
    nextSelected[slot] = wbId;
    onUpdateState({
      ...bootcampState,
      selectedWahlbereiche: nextSelected,
    });
  };

  const allDrillsChecked = activeStep.drills.every(
    (d) => activeProgress.drillResults[d.id]?.checked
  );
  const allDrillsPassed = activeStep.drills.every(
    (d) => activeProgress.drillResults[d.id]?.passed === true
  );
  const extraPassed = activeProgress.extraTaskResult?.passed === true;
  const gateGreen =
    activeProgress.gatePassed ||
    (activeProgress.kurzCheckDone &&
      activeProgress.erklaerungRead &&
      activeProgress.musterRead &&
      allDrillsChecked &&
      ((allDrillsPassed && !activeProgress.needsExtraTask) || extraPassed));

  const currentStatusBadge = bootcampState.started
    ? `${activeLb.code} · ${activeLb.title} · Schritt ${activeStep.stepCode}`
    : 'Bootcamp-Start · Übersicht & Planung';

  const progressPct = totalSteps > 0 ? Math.round((passedCount / totalSteps) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Persistent Bootcamp Stand Header */}
      <header className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B85021]">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{currentStatusBadge}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#241E18]">
              Mathe-LK Bootcamp Sachsen (Jg. 11/12)
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Integrated Bootcamp / Formulas / Checklist switcher */}
            <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8]">
              <button
                type="button"
                onClick={() => {
                  onSelectTopic(null);
                  onSubViewChange('runner');
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  subView === 'runner'
                    ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                    : 'text-[#5B5146] hover:text-[#241E18]'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-[#B85021]" />
                <span>Lernpfad</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTopic(null);
                  onSubViewChange('formulas');
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  subView === 'formulas'
                    ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                    : 'text-[#5B5146] hover:text-[#241E18]'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#B85021]" />
                <span>Formeln</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTopic(null);
                  onSubViewChange('checklist');
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  subView === 'checklist'
                    ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                    : 'text-[#5B5146] hover:text-[#241E18]'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5 text-[#B85021]" />
                <span>Checkliste</span>
              </button>
            </div>

            {subView === 'runner' && (
              <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8]">
                <button
                  type="button"
                  onClick={() => handleSetOrder('recommended')}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    bootcampState.orderMode === 'recommended'
                      ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                      : 'text-[#5B5146] hover:text-[#241E18]'
                  }`}
                >
                  Empfohlen (LB 2 vor)
                </button>
                <button
                  type="button"
                  onClick={() => handleSetOrder('curriculum')}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    bootcampState.orderMode === 'curriculum'
                      ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                      : 'text-[#5B5146] hover:text-[#241E18]'
                  }`}
                >
                  Lehrplan (1–9)
                </button>
              </div>
            )}

            {/* Optional Wahlbereiche */}
            <button
              type="button"
              onClick={() => setWbModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B85021]" />
              <span>
                Wahlbereiche (
                {[
                  bootcampState.selectedWahlbereiche.jg11,
                  bootcampState.selectedWahlbereiche.jg12,
                ].filter(Boolean).length}
                /2)
              </span>
            </button>

            {/* Strict gate toggle */}
            <button
              type="button"
              onClick={() =>
                onUpdateState({
                  ...bootcampState,
                  strictGate: !bootcampState.strictGate,
                })
              }
              title="Im strengen Modus wird das nächste Unterthema erst nach bestandenem Gate freigeschaltet."
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                bootcampState.strictGate
                  ? 'bg-[#FDF1E9] border-[#F0C9B5] text-[#B85021]'
                  : 'bg-[#F3EDE2] border-[#E2D9C8] text-[#5B5146]'
              }`}
            >
              {bootcampState.strictGate ? (
                <Lock className="w-3.5 h-3.5" />
              ) : (
                <Unlock className="w-3.5 h-3.5" />
              )}
              <span>{bootcampState.strictGate ? 'Gate aktiv' : 'Freie Wahl'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#5B5146] tabular-nums">
            <span>
              {passedCount} von {totalSteps} Unterthemen mit grünem Licht ({mandatoryTotal} Pflicht
              {totalSteps > mandatoryTotal ? ` + ${totalSteps - mandatoryTotal} Wahl` : ''})
            </span>
            <span className="font-semibold text-[#241E18]">{progressPct}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#ECE4D6] overflow-hidden">
            <div
              className="h-full bg-[#B85021] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </header>

      {/* INTEGRATED REFERENCE SUB-VIEWS (FORMELN, CHECKLISTE, KAPITEL) */}
      {subView === 'formulas' ? (
        <FormulasPanel
          categoryFilter={categoryFilter}
          onCategoryFilterChange={onCategoryFilterChange}
          onOpenChapter={handleOpenChapter}
          onJumpToStep={handleJumpToStep}
        />
      ) : subView === 'checklist' ? (
        <ChecklistPanel
          user={user}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={onCategoryFilterChange}
          onOpenChapter={handleOpenChapter}
        />
      ) : subView === 'chapter' && selectedChapterTopic ? (
        <ChapterDetailPanel
          topic={selectedChapterTopic}
          user={user}
          onBack={() => {
            onSelectTopic(null);
            onSubViewChange('runner');
          }}
          onToggleCompleted={onToggleTopicCompleted}
          onToggleWeak={onToggleTopicWeak}
          onSaveAttempt={onSaveQuestionAttempt}
          onStartTopicTraining={onStartTopicTraining}
          onOpenChapter={handleOpenChapter}
          onJumpToStep={handleJumpToStep}
        />
      ) : !bootcampState.started ? (
        <div className="space-y-6">
          <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h2 className="text-base font-semibold text-[#241E18]">
                  Verbindlicher 5-Schritte-Ablauf je Unterthema
                </h2>
                <ol className="space-y-2 text-xs sm:text-sm text-[#5B5146]">
                  {[
                    ['1. Kurz-Check', 'Vorwissen prüfen — ohne Lösung vorab.'],
                    ['2. LK-Erklärung', 'Fachsprache, Herleitung, notwendig vs. hinreichend & Fehlerquellen.'],
                    ['3. Musterbeispiel', 'Vollständig Schritt für Schritt vorgerechnet.'],
                    ['4. Drill-Aufgaben', 'Strikt getrennt in ohne Hilfsmittel (Teil A) und mit CAS/Formelsammlung.'],
                    ['5. Korrektur & Gate', 'Grünes Licht erst bei sicherem Beherrschen — sonst gezielte Zusatzaufgabe.'],
                  ].map(([title, desc]) => (
                    <li key={title} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#B85021] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#241E18]">{title}:</strong> {desc}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3 bg-[#F3EDE2] border border-[#E2D9C8] rounded-xl p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-[#241E18]">
                  Warum diese Reihenfolge?
                </h3>
                <ul className="space-y-1.5 text-xs text-[#5B5146] leading-relaxed">
                  <li>• <strong className="text-[#241E18]">LB 2 (Matrizen)</strong> vorgezogen für sofortige LGS-/Gauß-Sicherheit (Steckbrief- &amp; Schnittaufgaben).</li>
                  <li>• <strong className="text-[#241E18]">LB 1 → LB 5:</strong> Differentialrechnung bildet das Fundament der Integralrechnung.</li>
                  <li>• <strong className="text-[#241E18]">LB 3 → LB 8:</strong> Vektoren/Geraden/Ebenen vor Abständen &amp; Winkeln.</li>
                  <li>• <strong className="text-[#241E18]">LB 4 → LB 6/7:</strong> Binomialverteilung vor Normalverteilung &amp; Signifikanztests.</li>
                  <li>• <strong className="text-[#241E18]">LB 9:</strong> Vernetzender Abschluss aller drei Gebiete.</li>
                </ul>
                <p className="text-[11px] text-[#837769] pt-1">
                  Wahlbereiche (WB 1–6) werden nur aufgenommen, wenn du sie oben ausdrücklich auswählst (max. 1 à 2 Wochen pro Jahrgangsstufe).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E2D9C8]">
              <button
                type="button"
                onClick={() => handleStartBootcamp()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-sm font-semibold text-[#FFFDF8] transition-colors cursor-pointer"
              >
                <span>
                  Mit {orderedLbs[0].code} · Schritt {orderedLbs[0].steps[0].stepCode} starten
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStartBootcamp('lb-1')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-sm font-medium text-[#241E18] transition-colors cursor-pointer"
              >
                <span>Direkt bei LB 1 (Differentialrechnung) einsteigen</span>
              </button>
            </div>
          </section>

          {/* Curriculum Map */}
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-[#241E18]">
              Geplanter Durchlauf ({orderedLbs.length} Lernbereiche · {totalSteps} Unterthemen)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {orderedLbs.map((lb, idx) => (
                <button
                  key={lb.id}
                  type="button"
                  onClick={() => handleStartBootcamp(lb.id)}
                  className="text-left bg-[#FFFDF8] border border-[#E2D9C8] hover:border-[#B85021] rounded-xl p-4 flex flex-col justify-between gap-3 hover-lift cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#B85021]">
                        {idx + 1}. {lb.code}
                      </span>
                      <span className="text-[#837769] tabular-nums">
                        {lb.hoursLabel} · {lb.steps.length} Schritte
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#241E18]">{lb.title}</h3>
                    <p className="text-xs text-[#5B5146] leading-relaxed">{lb.shortDescription}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#B85021]">
                    <span>{lb.isOptional ? 'Wahlbereich' : 'Pflichtbereich'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* ACTIVE 5-PHASE BOOTCAMP RUNNER */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Curriculum Tree */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-2">
            <button
              type="button"
              onClick={() => setCurriculumOpenMobile((p) => !p)}
              className="lg:hidden w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#E2D9C8] text-xs font-semibold text-[#241E18] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-[#B85021]" />
                Lernpfad ({passedCount}/{totalSteps})
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#837769] transition-transform ${
                  curriculumOpenMobile ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`${
                curriculumOpenMobile ? 'block' : 'hidden'
              } lg:block bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl overflow-hidden lg:sticky lg:top-20 max-h-[calc(100vh-6rem)] overflow-y-auto`}
            >
              <div className="px-4 py-3 bg-[#F3EDE2] border-b border-[#E2D9C8] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#241E18]">Bootcamp-Fahrplan</span>
                <button
                  type="button"
                  onClick={() => onUpdateState({ ...bootcampState, started: false })}
                  className="text-[11px] font-medium text-[#B85021] hover:underline cursor-pointer"
                >
                  Übersicht
                </button>
              </div>

              <div className="divide-y divide-[#E2D9C8]">
                {orderedLbs.map((lb) => {
                  const lbPassed = lb.steps.filter(
                    (s) => bootcampState.stepProgress[s.id]?.gatePassed
                  ).length;
                  const isExpanded =
                    expandedLbIds[lb.id] !== undefined
                      ? expandedLbIds[lb.id]
                      : lb.id === activeLb.id;

                  return (
                    <div key={lb.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedLbIds((prev) => ({ ...prev, [lb.id]: !isExpanded }))
                        }
                        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#F3EDE2]/70 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <span className="font-semibold text-[#B85021]">{lb.code}</span>
                            <span className="text-[#837769] tabular-nums">
                              ({lbPassed}/{lb.steps.length})
                            </span>
                          </div>
                          <div className="text-xs font-medium text-[#241E18] truncate">
                            {lb.title}
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-[#837769] shrink-0 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="pb-1.5 px-2 space-y-0.5">
                          {lb.steps.map((step) => {
                            const unlocked = isStepUnlocked(
                              bootcampState,
                              orderedStepIds,
                              step.id
                            );
                            const isCurrent = step.id === activeStep.id;
                            const isDone = Boolean(
                              bootcampState.stepProgress[step.id]?.gatePassed
                            );

                            return (
                              <button
                                key={step.id}
                                type="button"
                                disabled={!unlocked}
                                onClick={() => handleSelectStep(step.id)}
                                className={`w-full px-2.5 py-2 rounded-lg text-left text-xs flex items-center gap-2 transition-colors ${
                                  isCurrent
                                    ? 'bg-[#FDF1E9] border border-[#F0C9B5] text-[#241E18] font-semibold'
                                    : unlocked
                                    ? 'hover:bg-[#F3EDE2] text-[#5B5146] cursor-pointer'
                                    : 'text-[#A79B8D] opacity-65 cursor-not-allowed'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#26734D] shrink-0" />
                                ) : unlocked ? (
                                  <span
                                    className={`w-3.5 h-3.5 rounded-full border shrink-0 ${
                                      isCurrent
                                        ? 'border-[#B85021] bg-[#B85021]'
                                        : 'border-[#C5B9A5]'
                                    }`}
                                  />
                                ) : (
                                  <Lock className="w-3 h-3 text-[#A79B8D] shrink-0" />
                                )}
                                <span className="tabular-nums text-[10px] font-semibold text-[#837769] shrink-0">
                                  {step.stepCode}
                                </span>
                                <span className="truncate">{step.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main 5-Phase Content */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-5">
            {/* Step Banner & 5-Phase Stepper */}
            <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#B85021]">
                      {activeLb.code} · Schritt {activeStep.stepCode}
                    </span>
                    <span className="text-[#837769]">· {activeLb.hoursLabel}</span>
                    {activeProgress.gatePassed && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#26734D]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Gate bestanden
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold text-[#241E18]">
                    {activeStep.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5B5146]">
                    <MathText text={activeStep.subtitle} />
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {linkedTopic && (
                    <>
                      <button
                        type="button"
                        onClick={() => onToggleTopicWeak(linkedTopic.id)}
                        title="Dieses Thema für gezielte Wiederholung markieren"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                          user.weakTopics.includes(linkedTopic.id)
                            ? 'bg-[#FDF5E6] border-[#F2D69B] text-[#8A4F09]'
                            : 'bg-[#F3EDE2] hover:bg-[#EFE8DA] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18]'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>
                          {user.weakTopics.includes(linkedTopic.id) ? 'Schwachstelle' : 'Merken'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenChapter(linkedTopic.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#B85021]" />
                        <span>Nachschlagen</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={handleResetStep}
                    title="Diesen Schritt zurücksetzen"
                    className="p-1.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-[#837769] hover:text-[#241E18] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 5-Phase Stepper */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-[#E2D9C8]">
                {PHASE_LABELS.map((p) => {
                  const unlocked =
                    !bootcampState.strictGate || p.id <= activeProgress.maxUnlockedPhase;
                  const isCurrent = activeProgress.phase === p.id;
                  const isDone =
                    (p.id === 1 && activeProgress.kurzCheckDone) ||
                    (p.id === 2 && activeProgress.erklaerungRead) ||
                    (p.id === 3 && activeProgress.musterRead) ||
                    (p.id === 4 && allDrillsChecked && (allDrillsPassed || extraPassed)) ||
                    (p.id === 5 && gateGreen);

                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() =>
                        updateStepProgress(activeStep.id, (prev) => ({ ...prev, phase: p.id }))
                      }
                      className={`px-3 py-2 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                        isCurrent
                          ? 'bg-[#B85021] border-[#B85021] text-[#FFFDF8] shadow-2xs'
                          : isDone
                          ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#1E5B3D] cursor-pointer'
                          : unlocked
                          ? 'bg-[#F3EDE2] border-[#E2D9C8] text-[#241E18] hover:bg-[#EFE8DA] cursor-pointer'
                          : 'bg-[#F7F3EA] border-[#E2D9C8] text-[#A79B8D] opacity-65 cursor-not-allowed'
                      }`}
                    >
                      {isDone && !isCurrent && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                      {!unlocked && <Lock className="w-3 h-3 shrink-0" />}
                      <span className="hidden xl:inline">{p.label}</span>
                      <span className="xl:hidden">{p.short}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* PHASE 1: KURZ-CHECK */}
            {activeProgress.phase === 1 && (
              <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5 animate-view-enter">
                <div>
                  <p className="text-xs font-semibold text-[#B85021] mb-1">
                    Phase 1 · Kurz-Check (Vorwissen)
                  </p>
                  <h3 className="text-base font-semibold text-[#241E18]">
                    Erst selbst denken — Lösungen erscheinen erst nach dem Prüfen
                  </h3>
                </div>

                <div className="space-y-4">
                  {activeStep.kurzCheck.map((item, idx) => {
                    const draft = kcDrafts[item.id] ?? {};
                    const result = activeProgress.kurzCheckResults[item.id];
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl bg-[#F3EDE2] border border-[#E2D9C8] p-4 space-y-3"
                      >
                        <div className="text-sm font-medium text-[#241E18] leading-relaxed">
                          <span className="text-[#B85021] font-semibold mr-2">
                            Frage {idx + 1}:
                          </span>
                          <MathText text={item.question} />
                        </div>

                        {item.options ? (
                          <div className="space-y-2">
                            {item.options.map((opt) => {
                              const selected = (result?.selectedOptionId ?? draft.opt) === opt.id;
                              const isCorrect = opt.id === item.correctOptionId;
                              let cls =
                                'bg-[#FFFDF8] border-[#E2D9C8] text-[#241E18] hover:border-[#B85021]';
                              if (activeProgress.kurzCheckDone) {
                                if (isCorrect) cls = 'bg-[#EEF7F1] border-[#26734D] text-[#1E5B3D]';
                                else if (selected && !isCorrect)
                                  cls = 'bg-[#FDF0EE] border-[#B93829] text-[#962B1F]';
                              } else if (selected) {
                                cls = 'bg-[#FDF1E9] border-[#B85021] text-[#241E18]';
                              }
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  disabled={activeProgress.kurzCheckDone}
                                  onClick={() =>
                                    setKcDrafts((prev) => ({
                                      ...prev,
                                      [item.id]: { ...prev[item.id], opt: opt.id },
                                    }))
                                  }
                                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-center gap-2.5 transition-colors ${cls} ${
                                    activeProgress.kurzCheckDone
                                      ? 'cursor-default'
                                      : 'cursor-pointer'
                                  }`}
                                >
                                  <span className="text-xs font-semibold uppercase text-[#837769]">
                                    {opt.id})
                                  </span>
                                  <MathText text={opt.label} />
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <textarea
                            rows={2}
                            disabled={activeProgress.kurzCheckDone}
                            value={result?.answer ?? draft.text ?? ''}
                            onChange={(e) =>
                              setKcDrafts((prev) => ({
                                ...prev,
                                [item.id]: { ...prev[item.id], text: e.target.value },
                              }))
                            }
                            placeholder="Kurze eigene Antwort formulieren..."
                            className="w-full rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] focus:border-[#B85021] focus:outline-none p-3 text-sm text-[#241E18] placeholder:text-[#A79B8D]"
                          />
                        )}

                        {activeProgress.kurzCheckDone && (
                          <div className="rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] p-3 text-xs space-y-1 animate-slide-up">
                            <div className="font-semibold text-[#26734D]">
                              Erwartete Antwort: <MathText text={item.expectedAnswer} />
                            </div>
                            <p className="text-[#5B5146]">
                              <MathText text={item.feedback} />
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#E2D9C8]">
                  {!activeProgress.kurzCheckDone ? (
                    <button
                      type="button"
                      onClick={handleSubmitKurzCheck}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-semibold text-[#FFFDF8] cursor-pointer"
                    >
                      <span>Kurz-Check auswerten</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        updateStepProgress(activeStep.id, (prev) => unlockPhase(prev, 2))
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-semibold text-[#FFFDF8] cursor-pointer"
                    >
                      <span>Weiter zu Phase 2: Erklärung auf LK-Niveau</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </section>
            )}

            {/* PHASE 2: ERKLÄRUNG AUF LK-NIVEAU */}
            {activeProgress.phase === 2 && (
              <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5 animate-view-enter">
                <div>
                  <p className="text-xs font-semibold text-[#B85021] mb-1">
                    Phase 2 · Erklärung auf LK-Niveau
                  </p>
                  <h3 className="text-base font-semibold text-[#241E18]">
                    Fachsprache, Begründung, Bedingungen &amp; Fehlerquellen
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl bg-[#F3EDE2] border border-[#E2D9C8] p-4 space-y-2">
                    <div className="text-xs font-semibold text-[#241E18]">
                      Kernkonzept &amp; Fachsprache
                    </div>
                    <p className="text-sm text-[#241E18] leading-relaxed">
                      <MathText text={activeStep.erklaerung.kern} />
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FFFDF8] border border-[#E2D9C8] p-4 space-y-2">
                    <div className="text-xs font-semibold text-[#241E18]">
                      Herleitung / Begründung
                    </div>
                    <p className="text-sm text-[#5B5146] leading-relaxed">
                      <MathText text={activeStep.erklaerung.herleitung} />
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#EEF7F1] border border-[#B8DFC7] p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E5B3D]">
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        <span>Notwendige vs. hinreichende Bedingung</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#1E5B3D] leading-relaxed">
                        <MathText text={activeStep.erklaerung.notwendigVsHinreichend} />
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#FDF5E6] border border-[#F2D69B] p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8A4F09]">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>Typische Fehlerquellen</span>
                      </div>
                      <ul className="space-y-1 text-xs sm:text-sm text-[#6B4414] leading-relaxed">
                        {activeStep.erklaerung.fehlerquellen.map((err, i) => (
                          <li key={i}>
                            • <MathText text={err} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {activeStep.erklaerung.formulas.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-semibold text-[#837769] uppercase tracking-wider">
                        Zentrale Formeln
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {activeStep.erklaerung.formulas.map((f, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-[#F3EDE2] border border-[#E2D9C8] p-4 space-y-1.5"
                          >
                            <div className="text-xs font-semibold text-[#241E18]">
                              <MathText text={f.label} />
                            </div>
                            <MathBlock latex={f.latex} />
                            {f.note && (
                              <p className="text-[11px] text-[#837769]">
                                <MathText text={f.note} />
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {linkedTopic?.video && (
                    <div className="rounded-xl bg-[#F3EDE2] border border-[#E2D9C8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 text-[11px] text-[#837769]">
                          <Youtube className="w-3.5 h-3.5 text-[#B93829] shrink-0" />
                          <span>Video-Empfehlung</span>
                          <span aria-hidden="true">·</span>
                          <span>{linkedTopic.video.channel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{linkedTopic.video.duration}</span>
                        </div>
                        <div className="text-xs sm:text-sm font-medium text-[#241E18] truncate">
                          {linkedTopic.video.title}
                        </div>
                      </div>
                      <a
                        href={linkedTopic.video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>Auf YouTube</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#837769]" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#E2D9C8]">
                  <button
                    type="button"
                    onClick={() => {
                      updateStepProgress(activeStep.id, (prev) => ({
                        ...unlockPhase(prev, 3),
                        erklaerungRead: true,
                      }));
                      setVisibleMusterSteps(1);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-semibold text-[#FFFDF8] cursor-pointer"
                  >
                    <span>Verstanden → Weiter zum Musterbeispiel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>
            )}

            {/* PHASE 3: MUSTERBEISPIEL */}
            {activeProgress.phase === 3 && (
              <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5 animate-view-enter">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#B85021] mb-1">
                      Phase 3 · Musterbeispiel
                    </p>
                    <h3 className="text-base font-semibold text-[#241E18]">
                      {activeStep.musterbeispiel.title}
                    </h3>
                  </div>
                  {visibleMusterSteps < activeStep.musterbeispiel.steps.length && (
                    <button
                      type="button"
                      onClick={() => setVisibleMusterSteps(activeStep.musterbeispiel.steps.length)}
                      className="text-xs font-medium text-[#B85021] hover:underline cursor-pointer"
                    >
                      Alle Schritte zeigen
                    </button>
                  )}
                </div>

                <div className="rounded-xl bg-[#F3EDE2] border border-[#E2D9C8] p-4 text-sm text-[#241E18] leading-relaxed">
                  <span className="font-semibold text-[#B85021] mr-1.5">Aufgabe:</span>
                  <MathText text={activeStep.musterbeispiel.task} />
                </div>

                <div className="space-y-3">
                  {activeStep.musterbeispiel.steps
                    .slice(0, visibleMusterSteps)
                    .map((step, i) => (
                      <div
                        key={i}
                        className="rounded-xl bg-[#FFFDF8] border border-[#E2D9C8] p-4 space-y-2 animate-slide-up"
                      >
                        <div className="text-xs sm:text-sm font-semibold text-[#241E18]">
                          <span className="text-[#B85021] mr-2">Schritt {i + 1}:</span>
                          {step.title}
                        </div>
                        <p className="text-xs sm:text-sm text-[#5B5146]">
                          <MathText text={step.explanation} />
                        </p>
                        {step.math && (
                          <div className="rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] px-3 py-2">
                            <MathBlock latex={step.math} />
                          </div>
                        )}
                      </div>
                    ))}

                  {visibleMusterSteps < activeStep.musterbeispiel.steps.length && (
                    <button
                      type="button"
                      onClick={() => setVisibleMusterSteps((n) => n + 1)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] cursor-pointer"
                    >
                      <span>Nächsten Rechenschritt aufdecken</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#B85021]" />
                    </button>
                  )}

                  {visibleMusterSteps >= activeStep.musterbeispiel.steps.length && (
                    <div className="rounded-xl bg-[#FDF1E9] border border-[#F0C9B5] p-4 text-sm text-[#241E18]">
                      <span className="font-semibold text-[#B85021] mr-2">Ergebnis:</span>
                      <MathText text={activeStep.musterbeispiel.result} />
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#E2D9C8]">
                  <button
                    type="button"
                    onClick={() =>
                      updateStepProgress(activeStep.id, (prev) => ({
                        ...unlockPhase(prev, 4),
                        musterRead: true,
                      }))
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-semibold text-[#FFFDF8] cursor-pointer"
                  >
                    <span>Weiter zu Phase 4: Drill-Aufgaben</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>
            )}

            {/* PHASE 4: DRILL-AUFGABEN (OHNE & MIT HILFSMITTELN) */}
            {activeProgress.phase === 4 && (
              <section className="space-y-5 animate-view-enter">
                <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 space-y-1">
                  <p className="text-xs font-semibold text-[#B85021]">
                    Phase 4 · Drill-Aufgaben (getrennt nach Hilfsmitteln)
                  </p>
                  <h3 className="text-base font-semibold text-[#241E18]">
                    Bearbeite alle Aufgaben, vergleiche Schritt für Schritt und bewerte dich ehrlich
                  </h3>
                  <p className="text-xs text-[#5B5146]">
                    Erlaubt im Teil mit Hilfsmitteln: CAS und Formelsammlung ohne ausführliche Musterbeispiele.
                  </p>
                </div>

                <div className="space-y-4">
                  {activeStep.drills.map((drill) => (
                    <DrillCard
                      key={drill.id}
                      drill={drill}
                      attempt={activeProgress.drillResults[drill.id]}
                      onSaveAttempt={(att) => handleDrillAttempt(drill, att)}
                    />
                  ))}
                </div>

                <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-[#5B5146]">
                    {allDrillsChecked
                      ? 'Alle Drill-Aufgaben korrigiert. Öffne jetzt das Gate für die Entscheidung.'
                      : 'Bitte prüfe und bewerte jede Drill-Aufgabe, bevor du zum Gate weitergehst.'}
                  </div>
                  <button
                    type="button"
                    disabled={bootcampState.strictGate && !allDrillsChecked}
                    onClick={() =>
                      updateStepProgress(activeStep.id, (prev) => unlockPhase(prev, 5))
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-[#FFFDF8] whitespace-nowrap cursor-pointer"
                  >
                    <span>Weiter zu Phase 5: Korrektur &amp; Gate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>
            )}

            {/* PHASE 5: KORREKTUR & GATE */}
            {activeProgress.phase === 5 && (
              <section className="space-y-5 animate-view-enter">
                <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#B85021] mb-1">
                      Phase 5 · Korrektur &amp; Gate
                    </p>
                    <h3 className="text-base font-semibold text-[#241E18]">
                      Freigabeprüfung für {activeLb.code} · Schritt {activeStep.stepCode}
                    </h3>
                  </div>

                  {/* Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { label: '1. Kurz-Check bearbeitet', ok: activeProgress.kurzCheckDone },
                      { label: '2. LK-Erklärung durchgearbeitet', ok: activeProgress.erklaerungRead },
                      { label: '3. Musterbeispiel nachvollzogen', ok: activeProgress.musterRead },
                      ...activeStep.drills.map((d) => ({
                        label: `Drill (${d.mode === 'ohne-hilfsmittel' ? 'ohne Hm.' : 'mit CAS'}): ${d.title}`,
                        ok: activeProgress.drillResults[d.id]?.passed === true,
                      })),
                    ].map((row, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-xs font-medium ${
                          row.ok
                            ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#1E5B3D]'
                            : 'bg-[#FDF0EE] border-[#F2C0BA] text-[#962B1F]'
                        }`}
                      >
                        {row.ok ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0" />
                        )}
                        <span className="truncate">{row.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Gate Decision */}
                  {gateGreen ? (
                    <div className="rounded-xl bg-[#EEF7F1] border border-[#26734D] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E5B3D]">
                          <ShieldCheck className="w-5 h-5" />
                          <span>Grünes Licht! Schritt {activeStep.stepCode} sitzt sicher.</span>
                        </div>
                        <p className="text-xs text-[#1E5B3D]">
                          {nextEntry
                            ? `Bereit für ${nextEntry.lb.code} · Schritt ${nextEntry.step.stepCode}: ${nextEntry.step.title}`
                            : 'Du hast alle ausgewählten Bootcamp-Schritte abgeschlossen!'}
                        </p>
                      </div>
                      {nextEntry && (
                        <button
                          type="button"
                          onClick={handlePassGateAndNext}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#26734D] hover:bg-[#1E5B3D] text-xs font-semibold text-[#FFFDF8] whitespace-nowrap cursor-pointer shrink-0"
                        >
                          <span>
                            Nächstes Unterthema ({nextEntry.step.stepCode})
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#FDF5E6] border border-[#F2D69B] p-4 space-y-1.5">
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A4F09]">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Noch kein grünes Licht — gezielte Zusatzaufgabe lösen</span>
                      </div>
                      <p className="text-xs text-[#6B4414]">
                        Mindestens eine Drill-Aufgabe war noch nicht sicher oder wurde übersprungen. Löse die Zusatzaufgabe unten sicher, um das nächste Unterthema freizuschalten.
                      </p>
                    </div>
                  )}
                </div>

                {/* Targeted Extra Task when Gate is not yet green */}
                {(!gateGreen || activeProgress.needsExtraTask) && (
                  <DrillCard
                    key={activeStep.zusatzaufgabe.id}
                    drill={activeStep.zusatzaufgabe}
                    attempt={activeProgress.extraTaskResult}
                    onSaveAttempt={handleExtraAttempt}
                    isExtra
                  />
                )}
              </section>
            )}
          </div>
        </div>
      )}

      {/* Wahlbereiche Modal */}
      {wbModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#241E18]/45 backdrop-blur-[2px] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 sm:p-6 space-y-5 shadow-xl animate-modal-enter">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E2D9C8]">
              <div>
                <h2 className="text-base font-semibold text-[#241E18]">
                  Optionale Wahlbereiche (WB 1–6)
                </h2>
                <p className="text-xs text-[#5B5146] mt-0.5">
                  Laut Lehrplan max. ein Wahlbereich à zwei Wochen pro Jahrgangsstufe. Wahlbereiche werden nur aufgenommen, wenn du sie hier aktiv auswählst.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWbModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#F3EDE2] text-[#837769] cursor-pointer"
                aria-label="Schließen"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {(['jg11', 'jg12'] as const).map((slot) => (
              <div key={slot} className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B85021]">
                    {slot === 'jg11' ? 'Jahrgangsstufe 11 (max. 1)' : 'Jahrgangsstufe 12 (max. 1)'}
                  </h3>
                  {bootcampState.selectedWahlbereiche[slot] && (
                    <button
                      type="button"
                      onClick={() => handleSelectWahlbereich(slot, null)}
                      className="text-[11px] font-medium text-[#837769] hover:text-[#B93829] cursor-pointer"
                    >
                      Abwählen
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {WAHLBEREICHE.map((wb) => {
                    const selectedHere = bootcampState.selectedWahlbereiche[slot] === wb.id;
                    const selectedOther =
                      bootcampState.selectedWahlbereiche[slot === 'jg11' ? 'jg12' : 'jg11'] ===
                      wb.id;
                    return (
                      <button
                        key={wb.id}
                        type="button"
                        onClick={() =>
                          handleSelectWahlbereich(slot, selectedHere ? null : wb.id)
                        }
                        className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                          selectedHere
                            ? 'bg-[#FDF1E9] border-[#B85021]'
                            : selectedOther
                            ? 'bg-[#F3EDE2] border-[#E2D9C8] opacity-60'
                            : 'bg-[#FFFDF8] border-[#E2D9C8] hover:border-[#D0C3AD]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="font-semibold text-[#B85021]">{wb.code}</span>
                          {selectedHere && (
                            <span className="text-[#26734D] font-semibold">Ausgewählt</span>
                          )}
                          {selectedOther && (
                            <span className="text-[#837769]">In anderer Jg. aktiv</span>
                          )}
                        </div>
                        <div className="text-xs font-semibold text-[#241E18]">{wb.title}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex justify-end pt-2 border-t border-[#E2D9C8]">
              <button
                type="button"
                onClick={() => setWbModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-semibold text-[#FFFDF8] cursor-pointer"
              >
                Übernehmen &amp; schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
