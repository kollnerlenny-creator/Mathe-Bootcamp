import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Dumbbell,
  ExternalLink,
  Play,
  Search,
  Youtube,
} from 'lucide-react';
import { CHECKLIST_ITEMS, CHECKLIST_LEVEL_TITLES } from '../data/checklist';
import { PFLICHT_LERNBEREICHE } from '../data/bootcamp';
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

const CATEGORIES_ORDER: Category[] = ['analysis', 'geometrie', 'stochastik'];
const LEVELS_ORDER: DifficultyLevel[] = [1, 2, 3];

function findFirstStepIdForTopic(topicId: string): string | null {
  for (const lb of PFLICHT_LERNBEREICHE) {
    const match = lb.steps.find((s) => s.relatedTopicId === topicId);
    if (match) return match.id;
  }
  return null;
}

const CategoryArtwork: React.FC<{ category: Category }> = ({ category }) => {
  if (category === 'analysis') {
    return (
      <svg viewBox="0 0 180 100" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="anaGradBc" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B85021" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#B85021" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d="M 15 80 L 165 80 M 30 15 L 30 90" stroke="#D0C3AD" strokeWidth="1" />
        <path
          d="M 30 70 C 55 20, 95 25, 115 55 C 130 76, 148 40, 162 22 L 162 80 L 30 80 Z"
          fill="url(#anaGradBc)"
        />
        <path
          d="M 30 70 C 55 20, 95 25, 115 55 C 130 76, 148 40, 162 22"
          fill="none"
          stroke="#B85021"
          strokeWidth="2"
        />
        <circle cx="72" cy="36" r="3" fill="#26734D" />
      </svg>
    );
  }
  if (category === 'geometrie') {
    return (
      <svg viewBox="0 0 180 100" className="w-full h-full" aria-hidden="true">
        <line x1="90" y1="18" x2="90" y2="62" stroke="#D0C3AD" strokeWidth="1" />
        <line x1="90" y1="62" x2="150" y2="74" stroke="#D0C3AD" strokeWidth="1" />
        <line x1="90" y1="62" x2="45" y2="82" stroke="#D0C3AD" strokeWidth="1" />
        <polygon
          points="55,70 125,70 140,42 70,42"
          fill="#B85021"
          fillOpacity="0.14"
          stroke="#B85021"
          strokeWidth="1.5"
        />
        <line x1="90" y1="62" x2="112" y2="22" stroke="#26734D" strokeWidth="1.75" />
        <circle cx="112" cy="22" r="2.5" fill="#26734D" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 100" className="w-full h-full" aria-hidden="true">
      <line x1="20" y1="80" x2="160" y2="80" stroke="#D0C3AD" strokeWidth="1" />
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
            fill={idx >= 3 && idx <= 4 ? '#B85021' : '#D0C3AD'}
          />
        );
      })}
      <path
        d="M 24 78 Q 62 76 90 20 Q 118 76 156 78"
        fill="none"
        stroke="#B4690E"
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
    </svg>
  );
};

interface FormulasPanelProps {
  categoryFilter: Category | 'all';
  onCategoryFilterChange: (cat: Category | 'all') => void;
  onOpenChapter: (topicId: string) => void;
  onJumpToStep?: (stepId: string) => void;
}

export const FormulasPanel: React.FC<FormulasPanelProps> = ({
  categoryFilter,
  onCategoryFilterChange,
  onOpenChapter,
  onJumpToStep,
}) => {
  const [formulaQuery, setFormulaQuery] = useState('');

  const orderedTopics = useMemo(() => {
    const order: Record<Category, number> = { analysis: 1, geometrie: 2, stochastik: 3 };
    return [...TOPICS].sort((a, b) =>
      a.category !== b.category ? order[a.category] - order[b.category] : a.level - b.level
    );
  }, []);

  const formulaGroups = useMemo(() => {
    const q = formulaQuery.trim().toLowerCase();
    return orderedTopics
      .filter((topic) => {
        if (categoryFilter !== 'all' && topic.category !== categoryFilter) return false;
        if (!q) return true;
        return (
          topic.title.toLowerCase().includes(q) ||
          topic.code.toLowerCase().includes(q) ||
          topic.formulas.some(
            (f) => f.label.toLowerCase().includes(q) || (f.note ?? '').toLowerCase().includes(q)
          )
        );
      })
      .map((topic) => ({
        topic,
        formulas: q
          ? topic.formulas.filter(
              (f) =>
                f.label.toLowerCase().includes(q) ||
                (f.note ?? '').toLowerCase().includes(q) ||
                topic.title.toLowerCase().includes(q) ||
                topic.code.toLowerCase().includes(q)
            )
          : topic.formulas,
      }));
  }, [orderedTopics, categoryFilter, formulaQuery]);

  return (
    <div className="space-y-4 animate-view-enter">
      <div className="flex flex-wrap items-center gap-2.5">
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
              onClick={() => onCategoryFilterChange(tab.id)}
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

        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-3.5 h-3.5 text-[#837769] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={formulaQuery}
            onChange={(e) => setFormulaQuery(e.target.value)}
            placeholder="Formel oder Kriterium suchen (z. B. HNF, Bayes)..."
            className="w-full bg-[#FFFDF8] border border-[#E2D9C8] focus:border-[#B85021] focus:outline-none rounded-lg pl-8 pr-3 py-2 text-xs text-[#241E18] placeholder:text-[#A79B8D]"
          />
        </div>
      </div>

      {formulaGroups.length === 0 ? (
        <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-8 text-center text-xs text-[#837769]">
          Keine Formeln für „{formulaQuery}“ gefunden.
        </div>
      ) : (
        <div className="space-y-4">
          {formulaGroups.map(({ topic, formulas }) => {
            const linkedStepId = findFirstStepIdForTopic(topic.id);
            return (
              <section
                key={topic.id}
                className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[#E2D9C8]">
                  <div className="flex items-center gap-2 text-xs min-w-0">
                    <span className="text-[#B85021] font-semibold shrink-0">{topic.code}</span>
                    <span className="text-[#A79B8D]">·</span>
                    <span className="font-semibold text-[#241E18] truncate">{topic.title}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {linkedStepId && onJumpToStep && (
                      <button
                        type="button"
                        onClick={() => onJumpToStep(linkedStepId)}
                        className="text-xs font-medium text-[#5B5146] hover:text-[#241E18] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Im Bootcamp
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenChapter(topic.id)}
                      className="text-xs font-medium text-[#B85021] hover:text-[#9C4118] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Kapitel &amp; Video →
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {formulas.map((f, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8]"
                    >
                      <div className="text-xs font-semibold text-[#5B5146] mb-1.5">{f.label}</div>
                      <MathBlock latex={f.latex} />
                      {f.note && (
                        <p className="text-[11px] text-[#837769] mt-1.5">
                          <MathText text={f.note} />
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface ChecklistPanelProps {
  user: UserProgress;
  categoryFilter: Category | 'all';
  onCategoryFilterChange: (cat: Category | 'all') => void;
  onOpenChapter: (topicId: string) => void;
}

export const ChecklistPanel: React.FC<ChecklistPanelProps> = ({
  user,
  categoryFilter,
  onCategoryFilterChange,
  onOpenChapter,
}) => {
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [checklistQuery, setChecklistQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = checklistQuery.trim().toLowerCase();
    return CHECKLIST_ITEMS.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.detail.toLowerCase().includes(q);
    });
  }, [categoryFilter, levelFilter, checklistQuery]);

  const coveredCount = useMemo(
    () => CHECKLIST_ITEMS.filter((item) => user.completedTopics.includes(item.topicId)).length,
    [user.completedTopics]
  );

  return (
    <div className="space-y-4 animate-view-enter">
      <div className="flex flex-wrap items-center gap-2">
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
              onClick={() => onCategoryFilterChange(tab.id)}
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

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8] overflow-x-auto">
          {(
            [
              { id: 'all', label: 'Alle Stufen' },
              { id: 1, label: 'Stufe 1' },
              { id: 2, label: 'Stufe 2' },
              { id: 3, label: 'Stufe 3' },
            ] as const
          ).map((tab) => (
            <button
              key={String(tab.id)}
              type="button"
              onClick={() => setLevelFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                levelFilter === tab.id
                  ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                  : 'text-[#5B5146] hover:text-[#241E18]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="w-3.5 h-3.5 text-[#837769] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={checklistQuery}
            onChange={(e) => setChecklistQuery(e.target.value)}
            placeholder="Unterthema suchen (z. B. Horner, Schatten)..."
            className="w-full bg-[#FFFDF8] border border-[#E2D9C8] focus:border-[#B85021] focus:outline-none rounded-lg pl-8 pr-3 py-2 text-xs text-[#241E18] placeholder:text-[#A79B8D]"
          />
        </div>
      </div>

      <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#241E18]">
            Vollständige Sek-II-Abhakliste (Sachsen Leistungskurs)
          </div>
          <p className="text-xs text-[#5B5146] mt-0.5">
            Klicke ein Unterthema an, um direkt ins passende Nachschlage-Kapitel mit Formeln &amp; Video zu springen.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <div className="text-sm font-semibold text-[#241E18] tabular-nums">
              {coveredCount} / {CHECKLIST_ITEMS.length}
            </div>
            <div className="text-[11px] text-[#837769]">abgedeckt</div>
          </div>
          <div className="w-24 h-2 rounded-full bg-[#ECE4D6] overflow-hidden">
            <div
              className="h-full bg-[#26734D] transition-all duration-300"
              style={{
                width: `${Math.round((coveredCount / CHECKLIST_ITEMS.length) * 100)}%`,
              }}
            />
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-8 text-center text-xs text-[#837769]">
          Keine Checklisten-Punkte für diese Filterauswahl gefunden.
        </div>
      ) : (
        CATEGORIES_ORDER.filter((cat) => categoryFilter === 'all' || categoryFilter === cat).map(
          (cat) => {
            const catItems = filteredItems.filter((i) => i.category === cat);
            if (catItems.length === 0) return null;

            return (
              <section
                key={cat}
                className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-[#F3EDE2] border-b border-[#E2D9C8] flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#241E18]">{CATEGORY_LABELS[cat]}</h2>
                  <span className="text-xs text-[#837769] tabular-nums">
                    {catItems.length} Unterthemen
                  </span>
                </div>

                <div className="divide-y divide-[#E2D9C8]">
                  {LEVELS_ORDER.filter((lvl) => levelFilter === 'all' || levelFilter === lvl).map(
                    (lvl) => {
                      const lvlItems = catItems.filter((i) => i.level === lvl);
                      if (lvlItems.length === 0) return null;

                      return (
                        <div key={lvl}>
                          <div className="px-5 py-2 bg-[#F7F3EA] text-[11px] font-semibold text-[#B85021] border-b border-[#E2D9C8]">
                            {CHECKLIST_LEVEL_TITLES[lvl]}
                          </div>
                          <div className="divide-y divide-[#EFE8DA]">
                            {lvlItems.map((item) => {
                              const linkedTopic = TOPICS.find((t) => t.id === item.topicId);
                              const isCovered = user.completedTopics.includes(item.topicId);

                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => onOpenChapter(item.topicId)}
                                  className="w-full px-5 py-3 flex items-center justify-between gap-4 text-left hover:bg-[#EFE8DA]/60 transition-colors cursor-pointer group"
                                >
                                  <div className="flex items-start gap-3 min-w-0">
                                    <span className="mt-0.5 shrink-0">
                                      {isCovered ? (
                                        <CheckCircle2 className="w-4 h-4 text-[#26734D]" />
                                      ) : (
                                        <Circle className="w-4 h-4 text-[#C5B9A5]" />
                                      )}
                                    </span>
                                    <div className="min-w-0">
                                      <div className="text-xs sm:text-[13px] font-medium text-[#241E18]">
                                        {item.title}
                                      </div>
                                      <div className="text-xs text-[#837769] leading-relaxed">
                                        {item.detail}
                                      </div>
                                    </div>
                                  </div>

                                  {linkedTopic && (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B85021] shrink-0 whitespace-nowrap">
                                      <span>{linkedTopic.code}</span>
                                      <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </section>
            );
          }
        )
      )}
    </div>
  );
};

interface ChapterDetailPanelProps {
  topic: Topic;
  user: UserProgress;
  onBack: () => void;
  onToggleCompleted: (topicId: string) => void;
  onToggleWeak: (topicId: string) => void;
  onSaveAttempt: (
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId: string
  ) => void;
  onStartTopicTraining: (topic: Topic) => void;
  onOpenChapter: (topicId: string) => void;
  onJumpToStep?: (stepId: string) => void;
}

export const ChapterDetailPanel: React.FC<ChapterDetailPanelProps> = ({
  topic,
  user,
  onBack,
  onToggleCompleted,
  onToggleWeak,
  onSaveAttempt,
  onStartTopicTraining,
  onOpenChapter,
  onJumpToStep,
}) => {
  const [showSolution, setShowSolution] = useState(false);

  const isCompleted = user.completedTopics.includes(topic.id);
  const isWeak = user.weakTopics.includes(topic.id);
  const linkedStepId = findFirstStepIdForTopic(topic.id);

  const orderedTopics = useMemo(() => {
    const order: Record<Category, number> = { analysis: 1, geometrie: 2, stochastik: 3 };
    return [...TOPICS].sort((a, b) =>
      a.category !== b.category ? order[a.category] - order[b.category] : a.level - b.level
    );
  }, []);

  const idx = orderedTopics.findIndex((t) => t.id === topic.id);
  const prevTopic = idx > 0 ? orderedTopics[idx - 1] : null;
  const nextTopic = idx >= 0 && idx < orderedTopics.length - 1 ? orderedTopics[idx + 1] : null;

  return (
    <div key={topic.id} className="space-y-6 animate-view-enter">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2D9C8]">
        <div className="flex items-center gap-2 text-xs text-[#837769] flex-wrap">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[#5B5146] hover:text-[#B85021] font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Zurück zum Bootcamp</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{CATEGORY_LABELS[topic.category]}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#241E18] font-medium">{topic.code}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {linkedStepId && onJumpToStep && (
            <button
              type="button"
              onClick={() => onJumpToStep(linkedStepId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#B85021]" />
              <span>Bootcamp-Schritt öffnen</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleWeak(topic.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              isWeak
                ? 'bg-[#FDF5E6] border-[#F2D69B] text-[#8A4F09]'
                : 'bg-[#FFFDF8] border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18] hover:bg-[#F3EDE2]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{isWeak ? 'Schwachstelle' : 'Schwachstelle markieren'}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleCompleted(topic.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              isCompleted
                ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#1E5B3D]'
                : 'bg-[#B85021] border-[#B85021] text-[#FFFDF8] hover:bg-[#9C4118]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Gemeistert' : 'Als gemeistert markieren'}</span>
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#837769]">
          <span className="text-[#B85021] font-semibold">{LEVEL_TITLES[topic.level]}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.examRelevance}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241E18]">
          {topic.title}
        </h2>
        <p className="text-sm text-[#5B5146] leading-relaxed max-w-3xl">
          <MathText text={topic.summary} />
        </p>
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {topic.sections.map((section, sIdx) => (
          <section
            key={sIdx}
            className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 space-y-3"
          >
            <h3 className="text-sm font-semibold text-[#241E18]">{section.heading}</h3>
            <p className="text-[13px] text-[#5B5146] leading-relaxed">
              <MathText text={section.body} />
            </p>
            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 pt-2 border-t border-[#E2D9C8]">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="text-[13px] text-[#241E18] leading-relaxed flex gap-2">
                    <span className="text-[#B85021] font-semibold shrink-0">›</span>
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

      {/* Formulas */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-[#241E18]">
          Alle prüfungsrelevanten Formeln &amp; Kriterien
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {topic.formulas.map((formula, fIdx) => (
            <div
              key={fIdx}
              className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 sm:p-5"
            >
              <div className="text-xs font-semibold text-[#B85021] mb-2">{formula.label}</div>
              <div className="bg-[#F3EDE2] border border-[#E2D9C8] rounded-lg px-4 py-2.5 overflow-x-auto">
                <MathBlock latex={formula.latex} />
              </div>
              {formula.note && (
                <p className="text-xs text-[#5B5146] mt-2.5">
                  <MathText text={formula.note} />
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Worked Example */}
      <section className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs text-[#B85021] font-semibold mb-1">
              Musterbeispiel · Sachsen LK
            </div>
            <h3 className="text-base font-semibold text-[#241E18]">
              <MathText text={topic.example.title} />
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showSolution ? (
              <>
                <ChevronUp className="w-4 h-4 text-[#837769]" />
                <span>Lösung ausblenden</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 text-[#B85021]" />
                <span>Lösung anzeigen</span>
              </>
            )}
          </button>
        </div>

        <div className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] text-sm text-[#241E18] leading-relaxed">
          <MathText text={topic.example.task} />
        </div>

        {showSolution && (
          <div className="space-y-3 pt-2 animate-slide-down">
            {topic.example.steps.map((step, sIdx) => (
              <div
                key={sIdx}
                className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-[#B85021] tabular-nums">
                    {sIdx + 1}.
                  </span>
                  <h4 className="text-xs font-semibold text-[#241E18]">{step.title}</h4>
                </div>
                <p className="text-xs text-[#5B5146] leading-relaxed">
                  <MathText text={step.explanation} />
                </p>
                {step.math && (
                  <div className="pt-1">
                    <MathBlock latex={step.math} />
                  </div>
                )}
              </div>
            ))}
            <div className="p-4 rounded-lg bg-[#EEF7F1] border border-[#B8DFC7] text-xs text-[#241E18] leading-relaxed">
              <span className="font-semibold text-[#1E5B3D] mr-2">Ergebnis:</span>
              <MathText text={topic.example.result} />
            </div>
          </div>
        )}
      </section>

      {/* Inline practice */}
      <InlineTopicPractice topicId={topic.id} user={user} onSaveAttempt={onSaveAttempt} />

      {/* Video & Chapter Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 flex flex-col sm:flex-row items-stretch gap-4">
          <a
            href={topic.video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative sm:w-48 h-28 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] overflow-hidden shrink-0 flex items-center justify-center group"
          >
            <CategoryArtwork category={topic.category} />
            <div className="absolute inset-0 flex items-center justify-center bg-[#FFFDF8]/10 group-hover:bg-[#241E18]/10 transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#B85021] flex items-center justify-center text-[#FFFDF8] shadow-sm transition-transform duration-150 group-hover:scale-105">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
            </div>
            <span className="absolute bottom-2 right-2 text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#FFFDF8]/95 border border-[#E2D9C8] text-[#241E18] tabular-nums">
              {topic.video.duration}
            </span>
          </a>

          <div className="flex flex-col justify-between flex-1 min-w-0">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#837769] mb-1">
                <Youtube className="w-3.5 h-3.5 text-[#B93829]" />
                <span>Video-Empfehlung</span>
                <span aria-hidden="true">·</span>
                <span>{topic.video.channel}</span>
              </div>
              <h4 className="text-sm font-semibold text-[#241E18] leading-snug">
                {topic.video.title}
              </h4>
            </div>
            <div className="pt-3">
              <a
                href={topic.video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-colors"
              >
                <span>Auf YouTube ansehen</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#837769]" />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="text-xs text-[#B85021] font-semibold mb-1">Kapitel-Navigation</div>
            <h4 className="text-sm font-semibold text-[#241E18] mb-1">
              {nextTopic ? `Nächstes: ${nextTopic.code}` : 'Alle Kapitel erreicht'}
            </h4>
            <p className="text-xs text-[#5B5146] leading-relaxed">
              {nextTopic ? nextTopic.title : 'Ende der 15 LK-Nachschlage-Kapitel.'}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              {prevTopic && (
                <button
                  type="button"
                  onClick={() => {
                    setShowSolution(false);
                    onOpenChapter(prevTopic.id);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#5B5146] hover:text-[#241E18] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{prevTopic.code}</span>
                </button>
              )}
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => {
                    setShowSolution(false);
                    onOpenChapter(nextTopic.id);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer"
                >
                  <span className="truncate">{nextTopic.code}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => onStartTopicTraining(topic)}
              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-colors cursor-pointer"
            >
              <Dumbbell className="w-3.5 h-3.5 text-[#B85021]" />
              <span>Trainieren ({topic.code})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
