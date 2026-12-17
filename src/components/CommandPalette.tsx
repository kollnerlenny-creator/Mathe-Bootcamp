import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Dumbbell, Search, X } from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import { CATEGORY_LABELS, EXAM_PART_LABELS, LEVEL_TITLES, TRAINING_LEVEL_TITLES } from '../utils/formatters';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectTopic: (topicId: string) => void;
  onSelectQuestion: (questionId: string) => void;
}

type SearchEntry =
  | {
      kind: 'topic';
      id: string;
      title: string;
      meta: string;
      searchBlob: string;
    }
  | {
      kind: 'question';
      id: string;
      title: string;
      meta: string;
      searchBlob: string;
    };

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectTopic,
  onSelectQuestion,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const topicEntries: SearchEntry[] = TOPICS.map((t) => ({
      kind: 'topic',
      id: t.id,
      title: t.title,
      meta: `${t.code} · ${CATEGORY_LABELS[t.category]} · ${LEVEL_TITLES[t.level]}`,
      searchBlob: `${t.code} ${t.title} ${t.summary} ${CATEGORY_LABELS[t.category]} ${t.formulas
        .map((f) => f.label)
        .join(' ')}`.toLowerCase(),
    }));

    const questionEntries: SearchEntry[] = QUESTIONS.map((q) => ({
      kind: 'question',
      id: q.id,
      title: q.title,
      meta: `${CATEGORY_LABELS[q.category]} · ${EXAM_PART_LABELS[q.examPart]} · ${
        TRAINING_LEVEL_TITLES[q.difficulty]
      }`,
      searchBlob: `${q.id} ${q.title} ${q.prompt} ${CATEGORY_LABELS[q.category]}`.toLowerCase(),
    }));

    return [...topicEntries, ...questionEntries];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 10);
    return allEntries.filter((entry) => entry.searchBlob.includes(q)).slice(0, 12);
  }, [allEntries, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleChoose = (entry: SearchEntry) => {
    if (entry.kind === 'topic') {
      onSelectTopic(entry.id);
    } else {
      onSelectQuestion(entry.id);
    }
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleChoose(results[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Globale Schnellsuche"
    >
      <div
        className="w-full max-w-xl bg-[#121316] border border-[#222327] rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#222327]">
          <Search className="w-4 h-4 text-[#8A8F98] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Suche nach Theorie-Themen, Formeln oder Übungsaufgaben..."
            className="flex-1 bg-transparent text-sm text-[#F7F8F8] placeholder:text-[#4A4C52] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Suche schließen"
            className="p-1 rounded text-[#8A8F98] hover:text-[#F7F8F8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto divide-y divide-[#222327]">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[#8A8F98]">
              Keine Treffer für „{query}“ gefunden.
            </div>
          ) : (
            results.map((entry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`${entry.kind}-${entry.id}`}
                  type="button"
                  onClick={() => handleChoose(entry)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#1A1C21]' : 'hover:bg-[#1A1C21]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {entry.kind === 'topic' ? (
                      <BookOpen className="w-4 h-4 text-[#5E6AD2] shrink-0" />
                    ) : (
                      <Dumbbell className="w-4 h-4 text-[#26B562] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#F7F8F8] truncate">
                        {entry.title}
                      </div>
                      <div className="text-[11px] text-[#8A8F98] truncate">{entry.meta}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8A8F98] shrink-0" />
                </button>
              );
            })
          )}
        </div>

        {/* Keyboard Hint Footer */}
        <div className="px-4 py-2.5 bg-[#08090A] border-t border-[#222327] flex items-center justify-between text-[11px] text-[#8A8F98]">
          <span>
            <kbd className="font-mono px-1 py-0.5 rounded bg-[#121316] border border-[#222327]">↑↓</kbd>{' '}
            Navigieren ·{' '}
            <kbd className="font-mono px-1 py-0.5 rounded bg-[#121316] border border-[#222327]">Enter</kbd>{' '}
            Öffnen
          </span>
          <span>
            <kbd className="font-mono px-1 py-0.5 rounded bg-[#121316] border border-[#222327]">Esc</kbd>{' '}
            Schließen
          </span>
        </div>
      </div>
    </div>
  );
};
