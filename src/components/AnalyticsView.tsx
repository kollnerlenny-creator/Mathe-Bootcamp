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
      <header className="pb-5 border-b border-[#222327]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#5E6AD2] mb-1.5">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Fortschritt & Analytics</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F7F8F8]">
          Lernstandsanalyse
        </h1>
        <p className="text-sm text-[#8A8F98] mt-1">
          Detailübersicht nach Lehrplanbereichen, Schwierigkeitsstufen und markierten Schwachstellen.
        </p>
      </header>

      {/* Aktivitäts-Übersicht */}
      <section aria-label="Aktivitäts-Übersicht" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#121316] border border-[#222327] rounded-xl p-5">
          <div className="text-xs text-[#8A8F98] mb-2">Gelöste Aufgaben gesamt</div>
          <div className="font-mono text-2xl font-semibold text-[#F7F8F8] tabular-nums">
            {totalSolved} <span className="text-sm text-[#8A8F98] font-normal">/ {QUESTIONS.length}</span>
          </div>
          <div className="text-[11px] text-[#8A8F98] mt-1 tabular-nums">
            {totalCorrect} davon richtig gelöst
          </div>
        </div>

        <div className="bg-[#121316] border border-[#222327] rounded-xl p-5">
          <div className="text-xs text-[#8A8F98] mb-2">Erfolgsquote</div>
          <div className="font-mono text-2xl font-semibold text-[#F7F8F8] tabular-nums">
            {totalSolved > 0 ? `${accuracy}%` : '—'}
          </div>
          <div className="text-[11px] text-[#8A8F98] mt-1">
            Anteil korrekt gelöster Aufgaben
          </div>
        </div>

        <div className="bg-[#121316] border border-[#222327] rounded-xl p-5">
          <div className="text-xs text-[#8A8F98] mb-2">Konfidenz-Verteilung</div>
          <div className="flex items-center gap-3 font-mono text-sm tabular-nums mt-1">
            <span className="text-[#26B562]">{confidenceCounts.leicht} Leicht</span>
            <span className="text-[#F2C94C]">{confidenceCounts.mittel} Mittel</span>
            <span className="text-[#EB5757]">{confidenceCounts.schwer} Schwer</span>
          </div>
          <div className="text-[11px] text-[#8A8F98] mt-2">Selbsteinschätzung nach Training</div>
        </div>

        <div className="bg-[#121316] border border-[#222327] rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#8A8F98]">Erfasste Lernzeit</span>
            <Clock className="w-3.5 h-3.5 text-[#5E6AD2]" />
          </div>
          <div className="font-mono text-2xl font-semibold text-[#F7F8F8] tabular-nums">
            {user.studyMinutes} <span className="text-sm text-[#8A8F98] font-normal">Min</span>
          </div>
          <div className="text-[11px] text-[#8A8F98] mt-1">Aktive Trainingszeit</div>
        </div>
      </section>

      {/* Bereiche & Schwierigkeitsstufen */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 3 Hauptbereiche */}
        <section className="bg-[#121316] border border-[#222327] rounded-xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[#F7F8F8]">Fortschritt nach Lernbereichen</h2>
            <p className="text-xs text-[#8A8F98] mt-0.5">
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
                <div key={cat} className="p-4 rounded-lg bg-[#08090A] border border-[#222327] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F7F8F8]">{CATEGORY_LABELS[cat]}</span>
                    <span className="font-mono text-[#8A8F98] tabular-nums">
                      Theorie {doneTopics}/{catTopics.length} · Aufgaben {correctCat}/{catQuestions.length}
                      {solvedCat > 0 ? ` (${solvedCat} bearb.)` : ''}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#121316] overflow-hidden">
                    <div
                      className="h-full bg-[#5E6AD2] transition-all duration-300"
                      style={{ width: `${theoryPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Aufschlüsselung nach Schwierigkeitsgrad (Level 1-3) */}
        <section className="bg-[#121316] border border-[#222327] rounded-xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[#F7F8F8]">
              Aufschlüsselung nach Niveaustufe
            </h2>
            <p className="text-xs text-[#8A8F98] mt-0.5">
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
                lvl === 1 ? 'bg-[#26B562]' : lvl === 2 ? 'bg-[#F2C94C]' : 'bg-[#5E6AD2]';

              return (
                <div key={lvl} className="p-4 rounded-lg bg-[#08090A] border border-[#222327] space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F7F8F8]">{LEVEL_TITLES[lvl]}</span>
                    <span className="font-mono text-[#8A8F98] tabular-nums">
                      Theorie {doneLvlTopics}/{lvlTopics.length} · Training {correctLvlQuestions}/
                      {lvlQuestions.length}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#121316] overflow-hidden">
                    <div
                      className={`h-full ${barColor} transition-all duration-300`}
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
            <h2 className="text-base font-semibold tracking-tight text-[#F7F8F8]">
              Markierte Schwachstellen
            </h2>
            <p className="text-xs text-[#8A8F98] mt-0.5">
              Themen, die du zur Wiederholung markiert hast oder bei denen Aufgaben schwer fielen
            </p>
          </div>
          <span className="font-mono text-xs text-[#8A8F98] tabular-nums">
            {weakTopicObjects.length} Themen
          </span>
        </div>

        {weakTopicObjects.length === 0 ? (
          <div className="bg-[#121316] border border-[#222327] rounded-xl p-6 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#26B562] shrink-0" />
            <div className="text-xs text-[#8A8F98]">
              Aktuell sind keine Themen als Schwachstelle markiert. Nutze im Theorie-Lehrbuch den Button
              „Als Schwachstelle markieren“, um Themen gezielt hier zu sammeln.
            </div>
          </div>
        ) : (
          <div className="bg-[#121316] border border-[#222327] rounded-xl divide-y divide-[#222327]">
            {weakTopicObjects.map((topic) => (
              <div
                key={topic.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-[#F2C94C] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#8A8F98]">
                      <span className="font-mono text-[#5E6AD2]">{topic.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[topic.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{LEVEL_TITLES[topic.level]}</span>
                    </div>
                    <div className="text-sm font-medium text-[#F7F8F8]">{topic.title}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenTopic(topic.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#5E6AD2]" />
                    <span>Theorie öffnen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartCategoryTraining(topic.category)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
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
      <section className="bg-[#121316] border border-[#222327] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-medium text-[#F7F8F8]">Lernstand verwalten</h3>
          <p className="text-xs text-[#8A8F98] mt-0.5">
            Setzt gelesene Kapitel, gelöste Aufgaben, Schwachstellen und Lernzeit für {user.email} zurück.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#08090A] hover:bg-[#EB5757]/10 border border-[#222327] hover:border-[#EB5757]/40 text-xs font-medium text-[#EB5757] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Fortschritt zurücksetzen</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-2 rounded-lg bg-[#1A1C21] border border-[#222327] text-xs font-medium text-[#F7F8F8] cursor-pointer"
            >
              Abbrechen
            </button>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EB5757] hover:bg-[#EB5757]/90 text-xs font-medium text-white cursor-pointer"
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
