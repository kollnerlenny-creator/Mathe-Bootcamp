import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Dumbbell,
  Flame,
  Target,
  TrendingUp,
} from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import { Category, UserProgress } from '../types';
import {
  CATEGORY_LABELS,
  getDaysUntilAbitur2027,
  getDisplayNameFromEmail,
  LEVEL_TITLES,
} from '../utils/formatters';

interface DashboardViewProps {
  user: UserProgress;
  onSelectStartTrack: (category: Category) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenCategoryTheory: (category: Category) => void;
  onNavigateTraining: () => void;
  onNavigateAnalytics: () => void;
}

const CATEGORIES: { id: Category; title: string; subtitle: string }[] = [
  {
    id: 'analysis',
    title: 'Analysis',
    subtitle: 'Grenzwerte, Kurvendiskussion, e/ln, Wachstum, Integrale, Rotation & Scharen',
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
  onSelectStartTrack,
  onOpenTopic,
  onOpenCategoryTheory,
  onNavigateTraining,
  onNavigateAnalytics,
}) => {
  const daysRemaining = getDaysUntilAbitur2027();
  const displayName = getDisplayNameFromEmail(user.email);
  const activeStartTrack: Category = user.startTrack ?? 'analysis';

  const totalTopics = TOPICS.length;
  const completedCount = user.completedTopics.length;
  const totalQuestions = QUESTIONS.length;
  const solvedEntries = Object.values(user.solvedQuestions);
  const solvedCount = solvedEntries.length;
  const correctCount = solvedEntries.filter((q) => q.correct).length;
  const accuracyPercent = solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0;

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
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#222327]">
        <div>
          <p className="text-xs font-mono text-[#8A8F98] mb-1.5">
            Sachsen · Leistungskurs Mathematik · Komplett-Vorbereitung
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F7F8F8]">
            Willkommen zurück, {displayName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#121316] border border-[#222327]">
            <Calendar className="w-4 h-4 text-[#5E6AD2] shrink-0" />
            <div className="text-xs">
              <span className="text-[#8A8F98]">Abitur Mai 2027: </span>
              <span className="font-mono font-medium text-[#F7F8F8] tabular-nums">
                {daysRemaining} Tage
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#121316] border border-[#222327]">
            <Flame className="w-4 h-4 text-[#F2C94C] shrink-0" />
            <span className="font-mono text-xs font-medium text-[#F7F8F8] tabular-nums">
              {user.streakDays} {user.streakDays === 1 ? 'Tag' : 'Tage'} Streak
            </span>
          </div>
        </div>
      </header>

      {/* KPI-Karten (4er Grid) */}
      <section aria-label="Kennzahlen" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#121316] border border-[#222327] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#8A8F98]">Gesamtfortschritt</span>
            <TrendingUp className="w-4 h-4 text-[#5E6AD2]" />
          </div>
          <div className="font-mono text-2xl font-semibold text-[#F7F8F8] tabular-nums mb-2">
            {overallPercent}%
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#08090A] overflow-hidden">
            <div
              className="h-full bg-[#5E6AD2] transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#8A8F98]">Theorie & Training kombiniert</p>
        </div>

        <div className="bg-[#121316] border border-[#222327] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#8A8F98]">Gelesene Theorie-Kapitel</span>
            <BookOpen className="w-4 h-4 text-[#26B562]" />
          </div>
          <div className="font-mono text-2xl font-semibold text-[#F7F8F8] tabular-nums mb-2">
            {completedCount} <span className="text-sm text-[#8A8F98] font-normal">/ {totalTopics}</span>
          </div>
          <p className="text-[11px] text-[#8A8F98]">
            {totalTopics - completedCount === 0
              ? 'Alle LK-Pflichtkapitel gemeistert'
              : `Noch ${totalTopics - completedCount} Kapitel offen`}
          </p>
        </div>

        <div className="bg-[#121316] border border-[#222327] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#8A8F98]">Gelöste LK-Übungen</span>
            <Target className="w-4 h-4 text-[#26B562]" />
          </div>
          <div className="font-mono text-2xl font-semibold text-[#F7F8F8] tabular-nums mb-2">
            {correctCount} <span className="text-sm text-[#8A8F98] font-normal">/ {totalQuestions}</span>
          </div>
          <p className="text-[11px] text-[#8A8F98] tabular-nums">
            {solvedCount > 0
              ? `Quote: ${accuracyPercent}% (${solvedCount} bearbeitet)`
              : '2 Übungen pro Teilthema verfügbar'}
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateAnalytics}
          className="text-left bg-[#121316] hover:bg-[#1A1C21] border border-[#222327] rounded-xl p-5 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#8A8F98]">Offene Schwachstellen</span>
            <AlertTriangle
              className={`w-4 h-4 ${user.weakTopics.length > 0 ? 'text-[#F2C94C]' : 'text-[#4A4C52]'}`}
            />
          </div>
          <div className="font-mono text-2xl font-semibold text-[#F7F8F8] tabular-nums mb-2">
            {user.weakTopics.length}
          </div>
          <p className="text-[11px] text-[#8A8F98]">
            {user.weakTopics.length > 0
              ? 'Klicken zum gezielten Wiederholen'
              : 'Aktuell keine Markierungen'}
          </p>
        </button>
      </section>

      {/* Start-Teilgebiet wählen & strukturierter Lernpfad */}
      <section aria-label="Start-Teilgebiet und Lernpfad" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#5E6AD2] mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Dein persönlicher Abi-Einstieg</span>
            </div>
            <h2 className="text-base font-semibold tracking-tight text-[#F7F8F8]">
              Start-Teilgebiet wählen & Teilthemen abarbeiten
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121316] border border-[#222327] overflow-x-auto">
            {CATEGORIES.map((cat) => {
              const isSelected = activeStartTrack === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectStartTrack(cat.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#5E6AD2] text-[#F7F8F8]'
                      : 'text-[#8A8F98] hover:text-[#F7F8F8]'
                  }`}
                >
                  {cat.id === 'geometrie' ? 'Geometrie' : cat.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#121316] border border-[#222327] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#08090A]/50 border-b border-[#222327] flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-[#8A8F98]">
              Aktiver Startpfad:{' '}
              <span className="text-[#F7F8F8] font-medium">
                {CATEGORY_LABELS[activeStartTrack]}
              </span>{' '}
              — jedes Kapitel enthält alle LK-Formeln + 2 direkte Übungen danach.
            </div>
            <button
              type="button"
              onClick={() => onOpenCategoryTheory(activeStartTrack)}
              className="text-xs font-medium text-[#5E6AD2] hover:text-[#F7F8F8] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <span>Alle {startTrackTopics.length} Kapitel öffnen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#222327]">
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
                  className="w-full px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-[#1A1C21] transition-colors cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs w-6 h-6 rounded-md flex items-center justify-center shrink-0 border tabular-nums ${
                        isDone
                          ? 'bg-[#26B562]/15 border-[#26B562]/40 text-[#26B562]'
                          : 'bg-[#08090A] border-[#222327] text-[#8A8F98]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#8A8F98] mb-0.5">
                        <span className="font-mono text-[#5E6AD2]">{topic.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{LEVEL_TITLES[topic.level]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{topic.formulas.length} Formeln</span>
                        {isWeak && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#F2C94C] font-medium">Wiederholen</span>
                          </>
                        )}
                      </div>
                      <div className="text-sm font-medium text-[#F7F8F8] truncate">
                        {topic.title}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pl-9 sm:pl-0">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md border tabular-nums ${
                        topicSolvedCorrect === topicQuestions.length && topicQuestions.length > 0
                          ? 'bg-[#26B562]/10 border-[#26B562]/30 text-[#26B562]'
                          : 'bg-[#08090A] border-[#222327] text-[#8A8F98]'
                      }`}
                    >
                      <Dumbbell className="w-3 h-3" />
                      <span>
                        {topicSolvedCorrect}/{topicQuestions.length} Übungen
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5E6AD2] whitespace-nowrap">
                      <span>Theorie & Üben</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
          <h2 className="text-base font-semibold tracking-tight text-[#F7F8F8]">
            Alle 3 Prüfungsgebiete im Überblick
          </h2>
          <button
            type="button"
            onClick={onNavigateTraining}
            className="text-xs font-medium text-[#5E6AD2] hover:text-[#F7F8F8] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <span>Zum Trainingscenter</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => {
            const catTopics = TOPICS.filter((t) => t.category === cat.id);
            const catDone = catTopics.filter((t) => user.completedTopics.includes(t.id)).length;
            const catPct = Math.round((catDone / catTopics.length) * 100);
            const catQuestions = QUESTIONS.filter((q) => q.category === cat.id);
            const catSolved = catQuestions.filter((q) => user.solvedQuestions[q.id]?.correct).length;
            const isStart = activeStartTrack === cat.id;

            return (
              <div
                key={cat.id}
                className={`bg-[#121316] border rounded-xl p-5 flex flex-col justify-between transition-colors ${
                  isStart ? 'border-[#5E6AD2]/60' : 'border-[#222327]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <h3 className="text-sm font-semibold text-[#F7F8F8] truncate">{cat.title}</h3>
                      {isStart && (
                        <span className="font-mono text-[10px] text-[#5E6AD2] bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 px-1.5 py-0.5 rounded shrink-0">
                          Start
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-[#8A8F98] tabular-nums shrink-0">
                      {catDone}/{catTopics.length}
                    </span>
                  </div>
                  <p className="text-xs text-[#8A8F98] leading-relaxed mb-5">{cat.subtitle}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#8A8F98] mb-1.5 tabular-nums">
                      <span>Theorie ({catPct}%) · Übungen ({catSolved}/{catQuestions.length})</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#08090A] overflow-hidden">
                      <div
                        className="h-full bg-[#5E6AD2] transition-all duration-300"
                        style={{ width: `${catPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCategoryTheory(cat.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Lernen</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5E6AD2]" />
                    </button>
                    {!isStart && (
                      <button
                        type="button"
                        onClick={() => onSelectStartTrack(cat.id)}
                        className="py-2 px-2.5 rounded-lg bg-[#08090A] hover:bg-[#1A1C21] border border-[#222327] text-[11px] font-medium text-[#8A8F98] hover:text-[#F7F8F8] transition-colors whitespace-nowrap cursor-pointer"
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

      {/* Zuletzt / Empfohlen (Start-Teilgebiet zuerst, vom niedrigsten offenen Level aufsteigend) */}
      <section aria-label="Empfohlene nächste Themen">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-[#F7F8F8]">
              Empfohlen als Nächstes
            </h2>
            <p className="text-xs text-[#8A8F98] mt-0.5">
              Priorisiert dein Startgebiet ({CATEGORY_LABELS[activeStartTrack]}) vom niedrigsten offenen Niveau (1 → 3)
            </p>
          </div>
        </div>

        {recommendedTopics.length === 0 ? (
          <div className="bg-[#121316] border border-[#222327] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#26B562] shrink-0" />
              <div>
                <div className="text-sm font-medium text-[#F7F8F8]">
                  Alle {totalTopics} LK-Theorie-Kapitel abgeschlossen
                </div>
                <div className="text-xs text-[#8A8F98]">
                  Vertiefe dein Wissen jetzt im Trainingscenter mit allen {totalQuestions} Teil-A- und Teil-B-Aufgaben.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onNavigateTraining}
              className="px-4 py-2 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-xs font-medium text-[#F7F8F8] whitespace-nowrap cursor-pointer"
            >
              Training starten
            </button>
          </div>
        ) : (
          <div className="bg-[#121316] border border-[#222327] rounded-xl divide-y divide-[#222327]">
            {recommendedTopics.map((topic) => {
              const isWeak = user.weakTopics.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onOpenTopic(topic.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#1A1C21] transition-colors first:rounded-t-xl last:rounded-b-xl cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8F98]">
                      <span className="font-mono text-[#5E6AD2]">{topic.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[topic.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{LEVEL_TITLES[topic.level]}</span>
                      {isWeak && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#F2C94C] font-medium">Wiederholen</span>
                        </>
                      )}
                    </div>
                    <div className="text-sm font-medium text-[#F7F8F8] truncate">
                      {topic.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8A8F98] shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
