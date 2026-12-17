import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Dumbbell,
  ExternalLink,
  FileSpreadsheet,
  Play,
  Search,
  Youtube,
} from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import {
  Category,
  DifficultyLevel,
  SolvedQuestionRecord,
  Topic,
  UserProgress,
} from '../types';
import { CATEGORY_LABELS, LEVEL_TITLES } from '../utils/formatters';
import { InlineTopicPractice } from './InlineTopicPractice';
import { MathBlock, MathText } from './MathText';

interface TheoryViewProps {
  user: UserProgress;
  selectedTopicId: string | null;
  categoryFilter: Category | 'all';
  onCategoryFilterChange: (cat: Category | 'all') => void;
  onSelectTopic: (topicId: string | null) => void;
  onToggleCompleted: (topicId: string) => void;
  onToggleWeak: (topicId: string) => void;
  onSaveAttempt: (
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId: string
  ) => void;
  onStartTopicTraining: (topic: Topic) => void;
}

type StatusFilter = 'all' | 'open' | 'completed' | 'weak';
type LevelFilter = 'all' | DifficultyLevel;
type ViewMode = 'topics' | 'formulas';

const CategoryArtwork: React.FC<{ category: Category }> = ({ category }) => {
  if (category === 'analysis') {
    return (
      <svg viewBox="0 0 180 100" className="w-full h-full opacity-80" aria-hidden="true">
        <defs>
          <linearGradient id="anaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5E6AD2" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5E6AD2" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path d="M 15 80 L 165 80 M 30 15 L 30 90" stroke="#2A2D36" strokeWidth="1" />
        <path
          d="M 30 70 C 55 20, 95 25, 115 55 C 130 76, 148 40, 162 22 L 162 80 L 30 80 Z"
          fill="url(#anaGrad)"
        />
        <path
          d="M 30 70 C 55 20, 95 25, 115 55 C 130 76, 148 40, 162 22"
          fill="none"
          stroke="#5E6AD2"
          strokeWidth="2"
        />
        <circle cx="72" cy="36" r="3" fill="#26B562" />
      </svg>
    );
  }
  if (category === 'geometrie') {
    return (
      <svg viewBox="0 0 180 100" className="w-full h-full opacity-80" aria-hidden="true">
        <line x1="90" y1="18" x2="90" y2="62" stroke="#2A2D36" strokeWidth="1" />
        <line x1="90" y1="62" x2="150" y2="74" stroke="#2A2D36" strokeWidth="1" />
        <line x1="90" y1="62" x2="45" y2="82" stroke="#2A2D36" strokeWidth="1" />
        <polygon
          points="55,70 125,70 140,42 70,42"
          fill="#5E6AD2"
          fillOpacity="0.16"
          stroke="#5E6AD2"
          strokeWidth="1.5"
        />
        <line x1="90" y1="62" x2="112" y2="22" stroke="#26B562" strokeWidth="1.75" />
        <circle cx="112" cy="22" r="2.5" fill="#26B562" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 100" className="w-full h-full opacity-80" aria-hidden="true">
      <line x1="20" y1="80" x2="160" y2="80" stroke="#2A2D36" strokeWidth="1" />
      {[34, 48, 62, 76, 90, 104, 118, 132].map((x, idx) => {
        const heights = [10, 20, 38, 56, 56, 38, 20, 10];
        const h = heights[idx];
        return (
          <rect
            key={x}
            x={x}
            y={80 - h}
            width="10"
            height={h}
            rx="1.5"
            fill={idx >= 3 && idx <= 4 ? '#5E6AD2' : '#2E323D'}
          />
        );
      })}
      <path
        d="M 24 78 Q 62 76 90 20 Q 118 76 156 78"
        fill="none"
        stroke="#F2C94C"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
    </svg>
  );
};

export const TheoryView: React.FC<TheoryViewProps> = ({
  user,
  selectedTopicId,
  categoryFilter,
  onCategoryFilterChange,
  onSelectTopic,
  onToggleCompleted,
  onToggleWeak,
  onSaveAttempt,
  onStartTopicTraining,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('topics');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [formulaQuery, setFormulaQuery] = useState('');
  const [showSolution, setShowSolution] = useState(false);

  const selectedTopic = useMemo(
    () => TOPICS.find((t) => t.id === selectedTopicId) ?? null,
    [selectedTopicId]
  );

  // Innerhalb jedes Bereichs aufsteigend vom Leichten zum Schweren (Level 1 -> Level 3)
  const filteredTopics = useMemo(() => {
    const categoryOrder: Record<Category, number> = {
      analysis: 1,
      geometrie: 2,
      stochastik: 3,
    };

    return TOPICS.filter((topic) => {
      if (categoryFilter !== 'all' && topic.category !== categoryFilter) return false;

      const isCompleted = user.completedTopics.includes(topic.id);
      const isWeak = user.weakTopics.includes(topic.id);

      if (statusFilter === 'completed' && !isCompleted) return false;
      if (statusFilter === 'weak' && !isWeak) return false;
      if (statusFilter === 'open' && (isCompleted || isWeak)) return false;

      if (levelFilter !== 'all' && topic.level !== levelFilter) return false;
      return true;
    }).sort((a, b) => {
      if (a.category !== b.category) {
        return categoryOrder[a.category] - categoryOrder[b.category];
      }
      return a.level - b.level;
    });
  }, [categoryFilter, statusFilter, levelFilter, user.completedTopics, user.weakTopics]);

  const formulaGroups = useMemo(() => {
    const q = formulaQuery.trim().toLowerCase();
    return TOPICS.filter((topic) => {
      if (categoryFilter !== 'all' && topic.category !== categoryFilter) return false;
      if (!q) return true;
      const matchTopic =
        topic.title.toLowerCase().includes(q) || topic.code.toLowerCase().includes(q);
      const matchFormula = topic.formulas.some(
        (f) =>
          f.label.toLowerCase().includes(q) ||
          (f.note ?? '').toLowerCase().includes(q)
      );
      return matchTopic || matchFormula;
    }).map((topic) => ({
      topic,
      formulas: q
        ? topic.formulas.filter(
            (f) =>
              f.label.toLowerCase().includes(q) ||
              (f.note ?? '').toLowerCase().includes(q) ||
              topic.title.toLowerCase().includes(q)
          )
        : topic.formulas,
    }));
  }, [categoryFilter, formulaQuery]);

  // =========================================================================
  // DETAIL-VIEW EINES THEMAS (mit direkter Übung unter dem Theorie-Input)
  // =========================================================================
  if (selectedTopic) {
    const isCompleted = user.completedTopics.includes(selectedTopic.id);
    const isWeak = user.weakTopics.includes(selectedTopic.id);

    const sameCategoryTopics = TOPICS.filter((t) => t.category === selectedTopic.category);
    const currentIdx = sameCategoryTopics.findIndex((t) => t.id === selectedTopic.id);
    const nextTopic =
      currentIdx >= 0 && currentIdx < sameCategoryTopics.length - 1
        ? sameCategoryTopics[currentIdx + 1]
        : null;

    return (
      <div className="space-y-6">
        {/* Top Breadcrumbs & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#222327]">
          <div className="flex items-center gap-2 text-xs text-[#8A8F98] flex-wrap">
            <button
              type="button"
              onClick={() => {
                onSelectTopic(null);
                setShowSolution(false);
              }}
              className="inline-flex items-center gap-1.5 text-[#8A8F98] hover:text-[#F7F8F8] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Theorie-Lehrbuch</span>
            </button>
            <span aria-hidden="true">/</span>
            <span>{CATEGORY_LABELS[selectedTopic.category]}</span>
            <span aria-hidden="true">/</span>
            <span className="font-mono text-[#F7F8F8]">{selectedTopic.code}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWeak(selectedTopic.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                isWeak
                  ? 'bg-[#F2C94C]/15 border-[#F2C94C]/40 text-[#F2C94C]'
                  : 'bg-[#121316] border-[#222327] text-[#8A8F98] hover:text-[#F7F8F8] hover:bg-[#1A1C21]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{isWeak ? 'Schwachstelle markiert' : 'Als Schwachstelle markieren'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleCompleted(selectedTopic.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                isCompleted
                  ? 'bg-[#26B562]/15 border-[#26B562]/40 text-[#26B562]'
                  : 'bg-[#5E6AD2] border-[#5E6AD2] text-[#F7F8F8] hover:bg-[#5E6AD2]/90'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Gemeistert' : 'Als gemeistert markieren'}</span>
            </button>
          </div>
        </div>

        {/* Thema Header */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8F98]">
            <span className="font-mono text-[#5E6AD2] font-medium">
              {LEVEL_TITLES[selectedTopic.level]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{selectedTopic.examRelevance}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F7F8F8]">
            {selectedTopic.title}
          </h1>
          <p className="text-sm text-[#8A8F98] leading-relaxed max-w-3xl">
            <MathText text={selectedTopic.summary} />
          </p>
        </div>

        {/* Kompakte Theorie-Abschnitte */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {selectedTopic.sections.map((section, idx) => (
            <section
              key={idx}
              className="bg-[#121316] border border-[#222327] rounded-xl p-5 space-y-3"
            >
              <h2 className="text-sm font-semibold text-[#F7F8F8]">{section.heading}</h2>
              <p className="text-[13px] text-[#8A8F98] leading-relaxed">
                <MathText text={section.body} />
              </p>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1 border-t border-[#222327]">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="text-[13px] text-[#F7F8F8]/90 leading-relaxed flex gap-2"
                    >
                      <span className="text-[#5E6AD2] font-mono shrink-0">›</span>
                      <span>
                        <MathText text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Hervorgehobene Formel-Boxen (#121316 Hintergrund, #5E6AD2 linker Akzentstreifen) */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-[#F7F8F8]">
            Alle prüfungsrelevanten Formeln & Kriterien
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {selectedTopic.formulas.map((formula, idx) => (
              <div
                key={idx}
                className="bg-[#121316] border border-[#222327] border-l-2 border-l-[#5E6AD2] rounded-xl p-4 sm:p-5"
              >
                <div className="text-xs font-medium text-[#8A8F98] mb-2">{formula.label}</div>
                <MathBlock latex={formula.latex} className="py-1" />
                {formula.note && (
                  <p className="text-xs text-[#8A8F98] mt-2">
                    <MathText text={formula.note} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Schritt-für-Schritt-Musterbeispiel */}
        <section className="bg-[#121316] border border-[#222327] rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-[#5E6AD2] mb-1">
                Musterbeispiel · Sachsen LK
              </div>
              <h2 className="text-base font-semibold text-[#F7F8F8]">
                <MathText text={selectedTopic.example.title} />
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowSolution((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showSolution ? (
                <>
                  <ChevronUp className="w-4 h-4 text-[#8A8F98]" />
                  <span>Lösung ausblenden</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 text-[#5E6AD2]" />
                  <span>Lösung anzeigen</span>
                </>
              )}
            </button>
          </div>

          <div className="p-4 rounded-lg bg-[#08090A] border border-[#222327] text-sm text-[#F7F8F8] leading-relaxed">
            <MathText text={selectedTopic.example.task} />
          </div>

          {showSolution && (
            <div className="space-y-3 pt-2">
              {selectedTopic.example.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg bg-[#08090A] border border-[#222327] space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#5E6AD2] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <h3 className="text-xs font-semibold text-[#F7F8F8]">{step.title}</h3>
                  </div>
                  <p className="text-xs text-[#8A8F98] leading-relaxed">
                    <MathText text={step.explanation} />
                  </p>
                  {step.math && (
                    <div className="pt-1">
                      <MathBlock latex={step.math} />
                    </div>
                  )}
                </div>
              ))}

              <div className="p-4 rounded-lg bg-[#26B562]/10 border border-[#26B562]/30 text-xs text-[#F7F8F8] leading-relaxed">
                <span className="font-semibold text-[#26B562] mr-2">Ergebnis:</span>
                <MathText text={selectedTopic.example.result} />
              </div>
            </div>
          )}
        </section>

        {/* Direkt-Übung unmittelbar nach dem Theorie-Input */}
        <InlineTopicPractice
          topicId={selectedTopic.id}
          user={user}
          onSaveAttempt={onSaveAttempt}
        />

        {/* YouTube-Video-Sektion & Nächstes Teilthema */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-[#121316] border border-[#222327] rounded-xl p-5 flex flex-col sm:flex-row items-stretch gap-4">
            <a
              href={selectedTopic.video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative sm:w-48 h-28 rounded-lg bg-[#08090A] border border-[#222327] overflow-hidden shrink-0 flex items-center justify-center group"
            >
              <CategoryArtwork category={selectedTopic.category} />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                <div className="w-10 h-10 rounded-full bg-[#5E6AD2] flex items-center justify-center text-white shadow-sm">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
              </div>
              <span className="absolute bottom-2 right-2 font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#08090A]/90 border border-[#222327] text-[#F7F8F8] tabular-nums">
                {selectedTopic.video.duration}
              </span>
            </a>

            <div className="flex flex-col justify-between flex-1 min-w-0">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#8A8F98] mb-1">
                  <Youtube className="w-3.5 h-3.5 text-[#EB5757]" />
                  <span>Video-Empfehlung</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedTopic.video.channel}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#F7F8F8] leading-snug">
                  {selectedTopic.video.title}
                </h3>
              </div>

              <div className="pt-3">
                <a
                  href={selectedTopic.video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] transition-colors"
                >
                  <span>Auf YouTube ansehen</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8A8F98]" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[#121316] border border-[#222327] rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[#5E6AD2] mb-1">Lernpfad fortsetzen</div>
              <h3 className="text-sm font-semibold text-[#F7F8F8] mb-1">
                {nextTopic ? `Weiter mit ${nextTopic.code}` : 'Bereich abgeschlossen'}
              </h3>
              <p className="text-xs text-[#8A8F98] leading-relaxed">
                {nextTopic
                  ? nextTopic.title
                  : `Alle Themen in ${CATEGORY_LABELS[selectedTopic.category]} bearbeitet.`}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectTopic(nextTopic.id);
                    setShowSolution(false);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
                >
                  <span className="truncate">Nächstes: {nextTopic.code}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              )}

              <button
                type="button"
                onClick={() => onStartTopicTraining(selectedTopic)}
                className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
              >
                <Dumbbell className="w-3.5 h-3.5 text-[#5E6AD2]" />
                <span>Gemischtes Training ({CATEGORY_LABELS[selectedTopic.category]})</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LISTEN-ANSICHT & LK-FORMELSAMMLUNG
  // =========================================================================
  return (
    <div className="space-y-6">
      <header className="pb-5 border-b border-[#222327] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#5E6AD2] mb-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Theorie-Lehrbuch & LK-Formelsammlung</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F7F8F8]">
            Sächsischer Lehrplan (Leistungskurs)
          </h1>
          <p className="text-sm text-[#8A8F98] mt-1">
            Alle 15 Prüfungsthemen vom Leichten zum Schweren – jedes Kapitel direkt mit Formeln & Übungen.
          </p>
        </div>

        {/* Switch between Topics & Complete LK Formula Sheet */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121316] border border-[#222327] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('topics')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'topics'
                ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Kapitel & Übungen</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('formulas')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              viewMode === 'formulas'
                ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#5E6AD2]" />
            <span>Alle Formeln (LK)</span>
          </button>
        </div>
      </header>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Kategorie-Tabs */}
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
              onClick={() => onCategoryFilterChange(tab.id)}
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

        {viewMode === 'topics' ? (
          <>
            {/* Status-Filter */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121316] border border-[#222327] overflow-x-auto">
              {(
                [
                  { id: 'all', label: 'Alle' },
                  { id: 'open', label: 'Offen' },
                  { id: 'completed', label: 'Gemeistert' },
                  { id: 'weak', label: 'Wiederholen' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                      : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Level-Filter */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121316] border border-[#222327] overflow-x-auto">
              {(
                [
                  { id: 'all', label: 'Alle Level' },
                  { id: 1, label: '1 · Grundlagen' },
                  { id: 2, label: '2 · Standard' },
                  { id: 3, label: '3 · Transfer' },
                ] as const
              ).map((tab) => (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setLevelFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    levelFilter === tab.id
                      ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                      : 'text-[#8A8F98] hover:text-[#F7F8F8] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-3.5 h-3.5 text-[#8A8F98] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={formulaQuery}
              onChange={(e) => setFormulaQuery(e.target.value)}
              placeholder="Formel oder Kriterium filtern (z. B. HNF, Bayes, Rotation)..."
              className="w-full bg-[#121316] border border-[#222327] focus:border-[#5E6AD2] focus:outline-none rounded-lg pl-8 pr-3 py-2 text-xs text-[#F7F8F8] placeholder:text-[#4A4C52]"
            />
          </div>
        )}
      </div>

      {/* Content: Topics List OR Complete LK Formula Sheet */}
      {viewMode === 'formulas' ? (
        <div className="space-y-4">
          {formulaGroups.length === 0 ? (
            <div className="bg-[#121316] border border-[#222327] rounded-xl p-8 text-center text-xs text-[#8A8F98]">
              Keine Formeln für „{formulaQuery}“ gefunden.
            </div>
          ) : (
            formulaGroups.map(({ topic, formulas }) => (
              <section
                key={topic.id}
                className="bg-[#121316] border border-[#222327] rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#222327]">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-[#5E6AD2] font-medium">{topic.code}</span>
                    <span className="text-[#8A8F98]">·</span>
                    <span className="font-semibold text-[#F7F8F8]">{topic.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTopic(topic.id);
                      setViewMode('topics');
                    }}
                    className="text-xs text-[#5E6AD2] hover:text-[#F7F8F8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Theorie & Übungen →
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {formulas.map((f, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-[#08090A] border border-[#222327] border-l-2 border-l-[#5E6AD2]"
                    >
                      <div className="text-xs font-medium text-[#8A8F98] mb-1.5">{f.label}</div>
                      <MathBlock latex={f.latex} />
                      {f.note && (
                        <p className="text-[11px] text-[#8A8F98] mt-1.5">
                          <MathText text={f.note} />
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      ) : filteredTopics.length === 0 ? (
        <div className="bg-[#121316] border border-[#222327] rounded-xl p-8 text-center space-y-3">
          <p className="text-sm font-medium text-[#F7F8F8]">
            Keine Themen für diese Filterkombination gefunden.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryFilterChange('all');
              setStatusFilter('all');
              setLevelFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] cursor-pointer"
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="bg-[#121316] border border-[#222327] rounded-xl divide-y divide-[#222327]">
          {filteredTopics.map((topic) => {
            const isCompleted = user.completedTopics.includes(topic.id);
            const isWeak = user.weakTopics.includes(topic.id);
            const topicQs = QUESTIONS.filter((q) => q.relatedTopicId === topic.id);
            const solvedTopicQs = topicQs.filter(
              (q) => user.solvedQuestions[q.id]?.correct
            ).length;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  onSelectTopic(topic.id);
                  setShowSolution(false);
                }}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#1A1C21] transition-colors first:rounded-t-xl last:rounded-b-xl cursor-pointer"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="mt-0.5 shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-[#26B562]" />
                    ) : isWeak ? (
                      <AlertTriangle className="w-4 h-4 text-[#F2C94C]" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#4A4C52]" />
                    )}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8F98]">
                      <span className="font-mono text-[#5E6AD2]">{topic.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[topic.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{LEVEL_TITLES[topic.level]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {topic.formulas.length} Formeln · {solvedTopicQs}/{topicQs.length} Übungen
                      </span>
                    </div>
                    <div className="text-sm font-medium text-[#F7F8F8]">{topic.title}</div>
                    <p className="text-xs text-[#8A8F98] line-clamp-1">
                      <MathText text={topic.summary} />
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#8A8F98] shrink-0" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
