import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CalendarDays,
  CheckCircle2,
  Compass,
  Dumbbell,
  Flame,
  ListChecks,
  Target,
  TrendingUp,
} from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/checklist';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import { getOrderedSteps } from '../data/bootcamp';
import { getTodayIsoDate } from '../services/authService';
import { Category, UserProgress } from '../types';
import { BootcampState } from '../types/bootcamp';
import {
  CATEGORY_LABELS,
  getDaysUntilAbitur2027,
  getDisplayNameFromEmail,
  LEVEL_TITLES,
} from '../utils/formatters';

interface DashboardViewProps {
  user: UserProgress;
  bootcampState: BootcampState;
  onNavigateBootcamp: () => void;
  onSelectStartTrack: (category: Category) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenCategoryTheory: (category: Category) => void;
  onOpenChecklist: () => void;
  onNavigatePlan: () => void;
  onNavigateTraining: () => void;
  onNavigateAnalytics: () => void;
}

const CATEGORIES: { id: Category; title: string; subtitle: string }[] = [
  {
    id: 'analysis',
    title: 'Analysis',
    subtitle: 'Grenzwerte, Kurvendiskussion, e/ln/sin, Wachstum, Integrale, Rotation & Scharen',
  },
  {
    id: 'geometrie',
    title: 'Analytische Geometrie',
    subtitle: 'Vektoren, Matrizen/Gauß, Produkte, Geraden/Ebenen, Abstände, Winkel & Spiegelung',
  },
  {
    id: 'stochastik',
    title: 'Stochastik',
    subtitle: 'Kombinatorik, Bayes, Schätzen, Binomial-, Normalverteilung & Signifikanztests',
  },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  bootcampState,
  onNavigateBootcamp,
  onSelectStartTrack,
  onOpenTopic,
  onOpenCategoryTheory,
  onOpenChecklist,
  onNavigatePlan,
  onNavigateTraining,
  onNavigateAnalytics,
}) => {
  const orderedBootcampSteps = getOrderedSteps(
    bootcampState.orderMode,
    bootcampState.selectedWahlbereiche
  );
  const currentBootcampEntry =
    orderedBootcampSteps.find((x) => x.step.id === bootcampState.currentStepId) ??
    orderedBootcampSteps[0];
  const bootcampPassedCount = orderedBootcampSteps.filter(
    (x) => bootcampState.stepProgress[x.step.id]?.gatePassed
  ).length;
  const daysRemaining = getDaysUntilAbitur2027();
  const displayName = user.displayName?.trim() || getDisplayNameFromEmail(user.email);
  const activeStartTrack: Category = user.startTrack ?? 'analysis';
  const todayIso = getTodayIsoDate();
  const todayPlan = user.studyPlan[todayIso];
  const todayTopics = (todayPlan?.topicIds ?? [])
    .map((id) => TOPICS.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const totalTopics = TOPICS.length;
  const completedCount = user.completedTopics.length;
  const totalQuestions = QUESTIONS.length;
  const solvedEntries = Object.values(user.solvedQuestions);
  const solvedCount = solvedEntries.length;
  const correctCount = solvedEntries.filter((q) => q.correct).length;
  const accuracyPercent = solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0;

  const coveredChecklistCount = CHECKLIST_ITEMS.filter((item) =>
    user.completedTopics.includes(item.topicId)
  ).length;

  // Gesamtfortschritt: 50% Theorie + 50% Training
  const theoryRatio = totalTopics > 0 ? completedCount / totalTopics : 0;
  const trainingRatio = totalQuestions > 0 ? Math.min(1, correctCount / totalQuestions) : 0;
  const overallPercent = Math.round((theoryRatio * 0.5 + trainingRatio * 0.5) * 100);

  // Lernpfad für das gewählte Start-Teilgebiet (Level 1 -> 2 -> 3)
  const startTrackTopics = TOPICS.filter((t) => t.category === activeStartTrack).sort(
    (a, b) => a.level - b.level
  );

  // Nächste 3 offene Themen: Start-Teilgebiet zuerst, streng aufsteigend nach Level (1 -> 2 -> 3)
  const recommendedTopics = [...TOPICS]
    .filter((topic) => !user.completedTopics.includes(topic.id))
    .sort((a, b) => {
      const aIsStart = a.category === activeStartTrack ? 0 : 1;
      const bIsStart = b.category === activeStartTrack ? 0 : 1;
      if (aIsStart !== bIsStart) return aIsStart - bIsStart;
      return a.level - b.level;
    })
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2D9C8]">
        <div>
          <p className="text-xs font-medium text-[#837769] mb-1.5">
            Sachsen · Leistungskurs Mathematik · Komplett-Vorbereitung
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241E18]">
            Willkommen zurück, {displayName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8]">
            <Calendar className="w-4 h-4 text-[#B85021] shrink-0" />
            <div className="text-xs">
              <span className="text-[#837769]">Abitur Mai 2027: </span>
              <span className="font-semibold text-[#241E18] tabular-nums">
                {daysRemaining} Tage
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8]">
            <Flame className="w-4 h-4 text-[#B4690E] shrink-0" />
            <span className="text-xs font-semibold text-[#241E18] tabular-nums">
              {user.streakDays} {user.streakDays === 1 ? 'Tag' : 'Tage'} Streak
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenChecklist}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FDF1E9] hover:bg-[#FAE4D6] border border-[#F0C9B5] text-xs font-semibold text-[#B85021] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ListChecks className="w-4 h-4 shrink-0" />
            <span>
              Sek-II Checkliste ({coveredChecklistCount}/{CHECKLIST_ITEMS.length})
            </span>
          </button>
        </div>
      </header>

      {/* Aktueller Bootcamp-Stand */}
      {currentBootcampEntry && (
        <section className="bg-[#FDF1E9] border border-[#F0C9B5] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B85021]">
              <Compass className="w-4 h-4 shrink-0" />
              <span>
                {currentBootcampEntry.lb.code} · Schritt {currentBootcampEntry.step.stepCode} ·{' '}
                {bootcampPassedCount}/{orderedBootcampSteps.length} Gates bestanden
              </span>
            </div>
            <div className="text-base font-semibold text-[#241E18] truncate">
              {currentBootcampEntry.step.title}
            </div>
            <p className="text-xs text-[#6B4414]">
              Fester 5-Schritte-Ablauf: Kurz-Check → LK-Erklärung → Musterbeispiel → Drills → Gate
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateBootcamp}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-semibold text-[#FFFDF8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{bootcampState.started ? 'Bootcamp fortsetzen' : 'Bootcamp starten'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* KPI-Karten (4er Grid) */}
      <section aria-label="Kennzahlen" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 hover-lift hover:border-[#D0C3AD] animate-stagger"
          style={{ '--stagger-delay': '0ms' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#837769]">Gesamtfortschritt</span>
            <TrendingUp className="w-4 h-4 text-[#B85021]" />
          </div>
          <div className="text-2xl font-semibold text-[#241E18] tabular-nums mb-2">
            {overallPercent}%
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#ECE4D6] overflow-hidden">
            <div
              className="h-full bg-[#B85021] transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#837769]">Theorie & Training kombiniert</p>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 hover-lift hover:border-[#D0C3AD] animate-stagger"
          style={{ '--stagger-delay': '45ms' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#837769]">Gemeisterte Kapitel</span>
            <BookOpen className="w-4 h-4 text-[#26734D]" />
          </div>
          <div className="text-2xl font-semibold text-[#241E18] tabular-nums mb-2">
            {completedCount} <span className="text-sm text-[#837769] font-normal">/ {totalTopics}</span>
          </div>
          <p className="text-[11px] text-[#837769]">
            {totalTopics - completedCount === 0
              ? 'Alle LK-Pflichtkapitel gemeistert'
              : `Noch ${totalTopics - completedCount} Kapitel offen`}
          </p>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 hover-lift hover:border-[#D0C3AD] animate-stagger"
          style={{ '--stagger-delay': '90ms' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#837769]">Gelöste LK-Übungen</span>
            <Target className="w-4 h-4 text-[#26734D]" />
          </div>
          <div className="text-2xl font-semibold text-[#241E18] tabular-nums mb-2">
            {correctCount} <span className="text-sm text-[#837769] font-normal">/ {totalQuestions}</span>
          </div>
          <p className="text-[11px] text-[#837769] tabular-nums">
            {solvedCount > 0
              ? `Quote: ${accuracyPercent}% (${solvedCount} bearbeitet)`
              : 'Direkt-Übungen pro Teilthema'}
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateAnalytics}
          className="text-left bg-[#FFFDF8] hover:bg-[#F3EDE2] border border-[#E2D9C8] hover:border-[#D0C3AD] rounded-xl p-5 hover-lift animate-stagger cursor-pointer"
          style={{ '--stagger-delay': '135ms' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#837769]">Offene Schwachstellen</span>
            <AlertTriangle
              className={`w-4 h-4 ${user.weakTopics.length > 0 ? 'text-[#B4690E]' : 'text-[#C5B9A5]'}`}
            />
          </div>
          <div className="text-2xl font-semibold text-[#241E18] tabular-nums mb-2">
            {user.weakTopics.length}
          </div>
          <p className="text-[11px] text-[#837769]">
            {user.weakTopics.length > 0
              ? 'Klicken zum gezielten Wiederholen'
              : 'Aktuell keine Markierungen'}
          </p>
        </button>
      </section>

      {/* Heute im Lernplan */}
      <section aria-label="Heute im Lernplan" className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#F3EDE2] border-b border-[#E2D9C8] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#241E18]">
            <CalendarDays className="w-4 h-4 text-[#B85021]" />
            <span>Heute im Lernplan</span>
          </div>
          <button
            type="button"
            onClick={onNavigatePlan}
            className="text-xs font-medium text-[#B85021] hover:text-[#9C4118] transition-colors flex items-center gap-1 cursor-pointer group"
          >
            <span>Monatskalender öffnen</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        {todayTopics.length === 0 ? (
          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#5B5146]">
              {todayPlan?.note?.trim()
                ? `Tagesnotiz: „${todayPlan.note}“ — noch keine Kapitel verknüpft.`
                : 'Für heute sind noch keine Themen im Monatskalender eingetragen.'}
            </p>
            <button
              type="button"
              onClick={onNavigatePlan}
              className="px-3.5 py-2 rounded-lg bg-[#FDF1E9] hover:bg-[#FAE4D6] border border-[#F0C9B5] text-xs font-semibold text-[#B85021] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tag im Lernplan planen
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E2D9C8]">
            {todayTopics.map((topic) => {
              const doneToday = todayPlan?.completedTopicIds.includes(topic.id) ?? false;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onOpenTopic(topic.id)}
                  className="w-full px-5 py-3 flex items-center justify-between gap-4 text-left hover:bg-[#EFE8DA]/60 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded border shrink-0 ${
                        doneToday
                          ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#26734D]'
                          : 'bg-[#FDF1E9] border-[#F0C9B5] text-[#B85021]'
                      }`}
                    >
                      {topic.code}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-medium truncate ${
                        doneToday ? 'text-[#837769] line-through' : 'text-[#241E18]'
                      }`}
                    >
                      {topic.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#837769] group-hover:text-[#B85021] group-hover:translate-x-0.5 transition-all duration-150 shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Start-Teilgebiet wählen & strukturierter Lernpfad */}
      <section aria-label="Start-Teilgebiet und Lernpfad" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#B85021] font-semibold mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Dein persönlicher Abi-Einstieg</span>
            </div>
            <h2 className="text-base font-semibold tracking-tight text-[#241E18]">
              Start-Teilgebiet wählen & Teilthemen abarbeiten
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8] overflow-x-auto">
            {CATEGORIES.map((cat) => {
              const isSelected = activeStartTrack === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectStartTrack(cat.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#B85021] text-[#FFFDF8] shadow-2xs'
                      : 'text-[#5B5146] hover:text-[#241E18]'
                  }`}
                >
                  {cat.id === 'geometrie' ? 'Geometrie' : cat.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F3EDE2] border-b border-[#E2D9C8] flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-[#5B5146]">
              Aktiver Startpfad:{' '}
              <span className="text-[#241E18] font-semibold">
                {CATEGORY_LABELS[activeStartTrack]}
              </span>{' '}
              — jedes Kapitel enthält alle LK-Formeln + direkte Übungen danach.
            </div>
            <button
              type="button"
              onClick={() => onOpenCategoryTheory(activeStartTrack)}
              className="text-xs font-medium text-[#B85021] hover:text-[#9C4118] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer group"
            >
              <span>Alle {startTrackTopics.length} Kapitel öffnen</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div key={activeStartTrack} className="divide-y divide-[#E2D9C8] animate-slide-up">
            {startTrackTopics.map((topic, idx) => {
              const isDone = user.completedTopics.includes(topic.id);
              const isWeak = user.weakTopics.includes(topic.id);
              const topicQuestions = QUESTIONS.filter((q) => q.relatedTopicId === topic.id);
              const topicSolvedCorrect = topicQuestions.filter(
                (q) => user.solvedQuestions[q.id]?.correct
              ).length;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onOpenTopic(topic.id)}
                  className="w-full px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-[#EFE8DA]/60 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <span
                      className={`text-xs font-medium w-6 h-6 rounded-md flex items-center justify-center shrink-0 border tabular-nums ${
                        isDone
                          ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#26734D]'
                          : 'bg-[#F3EDE2] border-[#E2D9C8] text-[#837769]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#837769] mb-0.5">
                        <span className="font-semibold text-[#B85021]">{topic.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{LEVEL_TITLES[topic.level]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{topic.formulas.length} Formeln</span>
                        {isWeak && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#B4690E] font-semibold">Wiederholen</span>
                          </>
                        )}
                      </div>
                      <div className="text-sm font-medium text-[#241E18] truncate">
                        {topic.title}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pl-9 sm:pl-0">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] tabular-nums ${
                        topicSolvedCorrect === topicQuestions.length && topicQuestions.length > 0
                          ? 'text-[#26734D] font-semibold'
                          : 'text-[#837769]'
                      }`}
                    >
                      <Dumbbell className="w-3.5 h-3.5" />
                      <span>
                        {topicSolvedCorrect}/{topicQuestions.length} Übungen
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B85021] whitespace-nowrap">
                      <span>Theorie & Üben</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Kategorie-Fortschritt (3 große Karten) */}
      <section aria-label="Lernbereiche">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold tracking-tight text-[#241E18]">
            Alle 3 Prüfungsgebiete im Überblick
          </h2>
          <button
            type="button"
            onClick={onNavigateTraining}
            className="text-xs font-medium text-[#B85021] hover:text-[#9C4118] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer group"
          >
            <span>Zum Trainingscenter</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, idx) => {
            const catTopics = TOPICS.filter((t) => t.category === cat.id);
            const catDone = catTopics.filter((t) => user.completedTopics.includes(t.id)).length;
            const catPct = Math.round((catDone / catTopics.length) * 100);
            const catQuestions = QUESTIONS.filter((q) => q.category === cat.id);
            const catSolved = catQuestions.filter((q) => user.solvedQuestions[q.id]?.correct).length;
            const isStart = activeStartTrack === cat.id;

            return (
              <div
                key={cat.id}
                className={`bg-[#FFFDF8] border rounded-xl p-5 flex flex-col justify-between hover-lift animate-stagger ${
                  isStart ? 'border-[#F0C9B5]' : 'border-[#E2D9C8] hover:border-[#D0C3AD]'
                }`}
                style={{ '--stagger-delay': `${idx * 55}ms` } as React.CSSProperties}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <h3 className="text-sm font-semibold text-[#241E18] truncate">{cat.title}</h3>
                      {isStart && (
                        <span className="text-[11px] font-semibold text-[#B85021] shrink-0">
                          · Startpfad
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-[#837769] tabular-nums shrink-0">
                      {catDone}/{catTopics.length}
                    </span>
                  </div>
                  <p className="text-xs text-[#5B5146] leading-relaxed mb-5">{cat.subtitle}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#837769] mb-1.5 tabular-nums">
                      <span>
                        Theorie ({catPct}%) · Übungen ({catSolved}/{catQuestions.length})
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#ECE4D6] overflow-hidden">
                      <div
                        className="h-full bg-[#B85021] transition-all duration-300"
                        style={{ width: `${catPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCategoryTheory(cat.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Lernen</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B85021]" />
                    </button>
                    {!isStart && (
                      <button
                        type="button"
                        onClick={() => onSelectStartTrack(cat.id)}
                        className="py-2 px-2.5 rounded-lg bg-[#FFFDF8] hover:bg-[#F3EDE2] border border-[#E2D9C8] text-[11px] font-medium text-[#837769] hover:text-[#241E18] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Als Start
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Empfohlen als Nächstes */}
      <section aria-label="Empfohlene nächste Themen">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-[#241E18]">
              Empfohlen als Nächstes
            </h2>
            <p className="text-xs text-[#837769] mt-0.5">
              Priorisiert dein Startgebiet ({CATEGORY_LABELS[activeStartTrack]}) vom niedrigsten offenen Niveau (1 → 3)
            </p>
          </div>
        </div>

        {recommendedTopics.length === 0 ? (
          <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#26734D] shrink-0" />
              <div>
                <div className="text-sm font-semibold text-[#241E18]">
                  Alle {totalTopics} LK-Theorie-Kapitel abgeschlossen
                </div>
                <div className="text-xs text-[#5B5146]">
                  Vertiefe dein Wissen jetzt im Trainingscenter mit allen {totalQuestions} Teil-A- und Teil-B-Aufgaben.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onNavigateTraining}
              className="px-4 py-2 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-medium text-[#FFFDF8] whitespace-nowrap cursor-pointer"
            >
              Training starten
            </button>
          </div>
        ) : (
          <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl divide-y divide-[#E2D9C8]">
            {recommendedTopics.map((topic) => {
              const isWeak = user.weakTopics.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onOpenTopic(topic.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#EFE8DA]/60 transition-colors first:rounded-t-xl last:rounded-b-xl cursor-pointer group"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#837769]">
                      <span className="font-semibold text-[#B85021]">{topic.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[topic.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{LEVEL_TITLES[topic.level]}</span>
                      {isWeak && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#B4690E] font-semibold">Wiederholen</span>
                        </>
                      )}
                    </div>
                    <div className="text-sm font-medium text-[#241E18] truncate">
                      {topic.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#837769] group-hover:text-[#B85021] group-hover:translate-x-0.5 transition-all duration-150 shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
