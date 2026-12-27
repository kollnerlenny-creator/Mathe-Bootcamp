import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Dumbbell,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import { Category, DifficultyLevel, UserProgress } from '../types';
import { CATEGORY_LABELS, LEVEL_TITLES } from '../utils/formatters';

interface AnalyticsViewProps {
  user: UserProgress;
  onOpenTopic: (topicId: string) => void;
  onStartCategoryTraining: (category: Category) => void;
  onResetProgress: () => void;
}

const CATEGORIES: Category[] = ['analysis', 'geometrie', 'stochastik'];
const LEVELS: DifficultyLevel[] = [1, 2, 3];

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  user,
  onOpenTopic,
  onStartCategoryTraining,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const solvedEntries = Object.entries(user.solvedQuestions);
  const totalSolved = solvedEntries.length;
  const totalCorrect = solvedEntries.filter(([, r]) => r.correct).length;
  const accuracy = totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0;

  const confidenceCounts = {
    leicht: solvedEntries.filter(([, r]) => r.confidence === 'leicht').length,
    mittel: solvedEntries.filter(([, r]) => r.confidence === 'mittel').length,
    schwer: solvedEntries.filter(([, r]) => r.confidence === 'schwer').length,
  };

  const weakTopicObjects = TOPICS.filter((t) => user.weakTopics.includes(t.id));

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="pb-5 border-b border-[#E2D9C8]">
        <div className="flex items-center gap-2 text-xs text-[#B85021] font-semibold mb-1.5">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Fortschritt & Analyse</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241E18]">
          Lernstandsanalyse
        </h1>
        <p className="text-sm text-[#5B5146] mt-1">
          Detailübersicht nach Lehrplanbereichen, Schwierigkeitsstufen und markierten Schwachstellen.
        </p>
      </header>

      {/* Aktivitäts-Übersicht */}
      <section aria-label="Aktivitäts-Übersicht" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 hover-lift hover:border-[#D0C3AD] animate-stagger"
          style={{ '--stagger-delay': '0ms' } as React.CSSProperties}
        >
          <div className="text-xs text-[#837769] mb-2">Gelöste Aufgaben gesamt</div>
          <div className="text-2xl font-semibold text-[#241E18] tabular-nums">
            {totalSolved} <span className="text-sm text-[#837769] font-normal">/ {QUESTIONS.length}</span>
          </div>
          <div className="text-[11px] text-[#837769] mt-1 tabular-nums">
            {totalCorrect} davon richtig gelöst
          </div>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 hover-lift hover:border-[#D0C3AD] animate-stagger"
          style={{ '--stagger-delay': '45ms' } as React.CSSProperties}
        >
          <div className="text-xs text-[#837769] mb-2">Erfolgsquote</div>
          <div className="text-2xl font-semibold text-[#241E18] tabular-nums">
            {totalSolved > 0 ? `${accuracy}%` : '—'}
          </div>
          <div className="text-[11px] text-[#837769] mt-1">
            Anteil korrekt gelöster Aufgaben
          </div>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 hover-lift hover:border-[#D0C3AD] animate-stagger"
          style={{ '--stagger-delay': '90ms' } as React.CSSProperties}
        >
          <div className="text-xs text-[#837769] mb-2">Konfidenz-Verteilung</div>
          <div className="flex items-center gap-3 text-sm font-medium tabular-nums mt-1">
            <span className="text-[#26734D]">{confidenceCounts.leicht} Leicht</span>
            <span className="text-[#B4690E]">{confidenceCounts.mittel} Mittel</span>
            <span className="text-[#B93829]">{confidenceCounts.schwer} Schwer</span>
          </div>
          <div className="text-[11px] text-[#837769] mt-2">Selbsteinschätzung nach Training</div>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 hover-lift hover:border-[#D0C3AD] animate-stagger"
          style={{ '--stagger-delay': '135ms' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#837769]">Erfasste Lernzeit</span>
            <Clock className="w-3.5 h-3.5 text-[#B85021]" />
          </div>
          <div className="text-2xl font-semibold text-[#241E18] tabular-nums">
            {user.studyMinutes} <span className="text-sm text-[#837769] font-normal">Min</span>
          </div>
          <div className="text-[11px] text-[#837769] mt-1">Aktive Trainingszeit</div>
        </div>
      </section>

      {/* Bereiche & Schwierigkeitsstufen */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 3 Hauptbereiche */}
        <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[#241E18]">Fortschritt nach Lernbereichen</h2>
            <p className="text-xs text-[#837769] mt-0.5">
              Abgeschlossene Theorie-Kapitel und gelöste Übungsaufgaben
            </p>
          </div>

          <div className="space-y-4">
            {CATEGORIES.map((cat) => {
              const catTopics = TOPICS.filter((t) => t.category === cat);
              const doneTopics = catTopics.filter((t) =>
                user.completedTopics.includes(t.id)
              ).length;
              const theoryPct = Math.round((doneTopics / catTopics.length) * 100);

              const catQuestions = QUESTIONS.filter((q) => q.category === cat);
              const solvedCat = catQuestions.filter((q) => user.solvedQuestions[q.id]).length;
              const correctCat = catQuestions.filter(
                (q) => user.solvedQuestions[q.id]?.correct
              ).length;

              return (
                <div key={cat} className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] space-y-2.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-[#241E18]">{CATEGORY_LABELS[cat]}</span>
                    <span className="text-[#837769] tabular-nums">
                      Theorie {doneTopics}/{catTopics.length} · Aufgaben {correctCat}/{catQuestions.length}
                      {solvedCat > 0 ? ` (${solvedCat} bearb.)` : ''}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#E2D9C8] overflow-hidden">
                    <div
                      className="h-full bg-[#B85021] transition-all duration-500"
                      style={{ width: `${theoryPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Aufschlüsselung nach Schwierigkeitsgrad (Level 1-3) */}
        <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[#241E18]">
              Aufschlüsselung nach Niveaustufe
            </h2>
            <p className="text-xs text-[#837769] mt-0.5">
              Vom leichten Grundwissen bis zum LK-Transferniveau
            </p>
          </div>

          <div className="space-y-4">
            {LEVELS.map((lvl) => {
              const lvlTopics = TOPICS.filter((t) => t.level === lvl);
              const doneLvlTopics = lvlTopics.filter((t) =>
                user.completedTopics.includes(t.id)
              ).length;

              const lvlQuestions = QUESTIONS.filter((q) => q.difficulty === lvl);
              const correctLvlQuestions = lvlQuestions.filter(
                (q) => user.solvedQuestions[q.id]?.correct
              ).length;

              const combinedTotal = lvlTopics.length + lvlQuestions.length;
              const combinedDone = doneLvlTopics + correctLvlQuestions;
              const pct = Math.round((combinedDone / combinedTotal) * 100);

              const barColor =
                lvl === 1 ? 'bg-[#26734D]' : lvl === 2 ? 'bg-[#B4690E]' : 'bg-[#B85021]';

              return (
                <div key={lvl} className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] space-y-2.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-[#241E18]">{LEVEL_TITLES[lvl]}</span>
                    <span className="text-[#837769] tabular-nums">
                      Theorie {doneLvlTopics}/{lvlTopics.length} · Training {correctLvlQuestions}/
                      {lvlQuestions.length}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#E2D9C8] overflow-hidden">
                    <div
                      className={`h-full ${barColor} transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Schwachstellen-Liste */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-[#241E18]">
              Markierte Schwachstellen
            </h2>
            <p className="text-xs text-[#837769] mt-0.5">
              Themen, die du zur Wiederholung markiert hast oder bei denen Aufgaben schwer fielen
            </p>
          </div>
          <span className="text-xs text-[#837769] tabular-nums">
            {weakTopicObjects.length} Themen
          </span>
        </div>

        {weakTopicObjects.length === 0 ? (
          <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-6 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#26734D] shrink-0" />
            <div className="text-xs text-[#5B5146]">
              Aktuell sind keine Themen als Schwachstelle markiert. Nutze im Bootcamp den Button
              „Merken“ oder im Nachschlage-Kapitel „Schwachstelle markieren“, um Themen gezielt hier zu sammeln.
            </div>
          </div>
        ) : (
          <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl divide-y divide-[#E2D9C8]">
            {weakTopicObjects.map((topic) => (
              <div
                key={topic.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-[#B4690E] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#837769]">
                      <span className="font-semibold text-[#B85021]">{topic.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[topic.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{LEVEL_TITLES[topic.level]}</span>
                    </div>
                    <div className="text-sm font-medium text-[#241E18]">{topic.title}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenTopic(topic.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#B85021]" />
                    <span>Kapitel öffnen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartCategoryTraining(topic.category)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer"
                  >
                    <Dumbbell className="w-3.5 h-3.5" />
                    <span>Trainieren</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Reset-Bereich mit Sicherheitsabfrage */}
      <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[#241E18]">Lernstand verwalten</h3>
          <p className="text-xs text-[#837769] mt-0.5">
            Setzt gelesene Kapitel, gelöste Aufgaben, Schwachstellen und Lernzeit für {user.email} zurück.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FDF0EE] hover:bg-[#FADCD8] border border-[#F2C0BA] text-xs font-medium text-[#962B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Fortschritt zurücksetzen</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-2 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] text-xs font-medium text-[#241E18] cursor-pointer"
            >
              Abbrechen
            </button>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B93829] hover:bg-[#962B1F] text-xs font-medium text-[#FFFDF8] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Endgültig zurücksetzen</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
