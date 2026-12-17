import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Plus,
  Sparkles,
  StickyNote,
  X,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { getTodayIsoDate } from '../services/authService';
import { Category, StudyPlanDay, UserProgress } from '../types';
import { CATEGORY_LABELS, LEVEL_TITLES } from '../utils/formatters';

interface StudyPlanViewProps {
  user: UserProgress;
  onSaveStudyPlanDay: (day: StudyPlanDay) => Promise<void> | void;
  onOpenTopic: (topicId: string) => void;
}

const WEEKDAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const MONTH_NAMES = [
  'Januar',
  'Februar',
  'März',
  'April',
  'Mai',
  'Juni',
  'Juli',
  'August',
  'September',
  'Oktober',
  'November',
  'Dezember',
];
const CATEGORIES_ORDER: Category[] = ['analysis', 'geometrie', 'stochastik'];

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const date = new Date(year, monthIndex, day);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysToIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  return toIsoDate(dt.getFullYear(), dt.getMonth(), dt.getDate());
}

function formatLongGermanDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dt);
}

interface CalendarCell {
  iso: string;
  dayNumber: number;
  inCurrentMonth: boolean;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  user,
  onSaveStudyPlanDay,
  onOpenTopic,
}) => {
  const todayIso = getTodayIsoDate();
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);

  const [viewCursor, setViewCursor] = useState<{ year: number; month: number }>(() => {
    const [y, m] = todayIso.split('-').map(Number);
    return { year: y, month: m - 1 };
  });
  const [monthDirection, setMonthDirection] = useState<'left' | 'right'>('right');

  const [pickerCategory, setPickerCategory] = useState<Category | 'all'>('all');
  const [noteInput, setNoteInput] = useState('');
  const [noteDirty, setNoteDirty] = useState(false);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const selectedDayPlan: StudyPlanDay = user.studyPlan[selectedDate] ?? {
    date: selectedDate,
    topicIds: [],
    completedTopicIds: [],
    note: '',
  };

  useEffect(() => {
    setNoteInput(user.studyPlan[selectedDate]?.note ?? '');
    setNoteDirty(false);
    setNoteSavedFeedback(false);
  }, [selectedDate, user.studyPlan[selectedDate]?.note]);

  const calendarCells = useMemo<CalendarCell[]>(() => {
    const firstOfMonth = new Date(viewCursor.year, viewCursor.month, 1);
    const startWeekdayOffset = (firstOfMonth.getDay() + 6) % 7; // Montag = 0
    const daysInMonth = new Date(viewCursor.year, viewCursor.month + 1, 0).getDate();
    const totalNeeded = startWeekdayOffset + daysInMonth;
    const totalCells = totalNeeded <= 35 ? 35 : 42;

    const cells: CalendarCell[] = [];
    for (let i = 0; i < totalCells; i++) {
      const dayDelta = i - startWeekdayOffset + 1;
      const cellDate = new Date(viewCursor.year, viewCursor.month, dayDelta);
      const iso = toIsoDate(
        cellDate.getFullYear(),
        cellDate.getMonth(),
        cellDate.getDate()
      );
      cells.push({
        iso,
        dayNumber: cellDate.getDate(),
        inCurrentMonth:
          cellDate.getFullYear() === viewCursor.year &&
          cellDate.getMonth() === viewCursor.month,
      });
    }
    return cells;
  }, [viewCursor]);

  const currentMonthPrefix = `${viewCursor.year}-${String(viewCursor.month + 1).padStart(2, '0')}-`;

  const monthStats = useMemo(() => {
    const entries = Object.values(user.studyPlan).filter((day) =>
      day.date.startsWith(currentMonthPrefix)
    );
    const activeDays = entries.filter(
      (d) => d.topicIds.length > 0 || Boolean(d.note && d.note.trim())
    ).length;
    const plannedUnits = entries.reduce((sum, d) => sum + d.topicIds.length, 0);
    const doneUnits = entries.reduce((sum, d) => sum + d.completedTopicIds.length, 0);
    const todayUnits = user.studyPlan[todayIso]?.topicIds.length ?? 0;
    const todayDone = user.studyPlan[todayIso]?.completedTopicIds.length ?? 0;
    return { activeDays, plannedUnits, doneUnits, todayUnits, todayDone };
  }, [user.studyPlan, currentMonthPrefix, todayIso]);

  const persistDay = async (nextDay: StudyPlanDay) => {
    setIsSaving(true);
    try {
      await onSaveStudyPlanDay(nextDay);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleTopicForDay = async (topicId: string) => {
    const exists = selectedDayPlan.topicIds.includes(topicId);
    const nextTopicIds = exists
      ? selectedDayPlan.topicIds.filter((id) => id !== topicId)
      : [...selectedDayPlan.topicIds, topicId];
    const nextCompletedIds = exists
      ? selectedDayPlan.completedTopicIds.filter((id) => id !== topicId)
      : selectedDayPlan.completedTopicIds;

    await persistDay({
      date: selectedDate,
      topicIds: nextTopicIds,
      completedTopicIds: nextCompletedIds,
      note: noteInput,
    });
  };

  const handleToggleTopicDoneForDay = async (topicId: string) => {
    if (!selectedDayPlan.topicIds.includes(topicId)) return;
    const isDone = selectedDayPlan.completedTopicIds.includes(topicId);
    const nextCompletedIds = isDone
      ? selectedDayPlan.completedTopicIds.filter((id) => id !== topicId)
      : [...selectedDayPlan.completedTopicIds, topicId];

    await persistDay({
      ...selectedDayPlan,
      completedTopicIds: nextCompletedIds,
      note: noteInput,
    });
  };

  const handleSaveNote = async () => {
    if (!noteDirty) return;
    await persistDay({
      ...selectedDayPlan,
      note: noteInput,
    });
    setNoteDirty(false);
    setNoteSavedFeedback(true);
    window.setTimeout(() => setNoteSavedFeedback(false), 1800);
  };

  const handleAutoScheduleNextThree = async () => {
    const activeStart = user.startTrack ?? 'analysis';
    const nextTopics = [...TOPICS]
      .filter((t) => !user.completedTopics.includes(t.id))
      .sort((a, b) => {
        const aStart = a.category === activeStart ? 0 : 1;
        const bStart = b.category === activeStart ? 0 : 1;
        if (aStart !== bStart) return aStart - bStart;
        return a.level - b.level;
      })
      .slice(0, 3);

    if (nextTopics.length === 0) return;

    setIsSaving(true);
    try {
      for (let i = 0; i < nextTopics.length; i++) {
        const targetIso = addDaysToIso(selectedDate, i);
        const existing = user.studyPlan[targetIso] ?? {
          date: targetIso,
          topicIds: [],
          completedTopicIds: [],
          note: '',
        };
        const topicId = nextTopics[i].id;
        if (!existing.topicIds.includes(topicId)) {
          await onSaveStudyPlanDay({
            ...existing,
            topicIds: [...existing.topicIds, topicId],
          });
        }
      }
    } finally {
      setIsSaving(false);
    }
  };

  const shiftMonth = (delta: number) => {
    setMonthDirection(delta >= 0 ? 'right' : 'left');
    setViewCursor((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const jumpToToday = () => {
    const [y, m] = todayIso.split('-').map(Number);
    const targetMonth = m - 1;
    const currentKey = viewCursor.year * 12 + viewCursor.month;
    const targetKey = y * 12 + targetMonth;
    if (targetKey !== currentKey) {
      setMonthDirection(targetKey > currentKey ? 'right' : 'left');
      setViewCursor({ year: y, month: targetMonth });
    }
    setSelectedDate(todayIso);
  };

  const handleSelectCell = (cell: CalendarCell) => {
    setSelectedDate(cell.iso);
    if (!cell.inCurrentMonth) {
      const [y, m] = cell.iso.split('-').map(Number);
      const targetMonth = m - 1;
      const currentKey = viewCursor.year * 12 + viewCursor.month;
      const targetKey = y * 12 + targetMonth;
      setMonthDirection(targetKey >= currentKey ? 'right' : 'left');
      setViewCursor({ year: y, month: targetMonth });
    }
  };

  const visiblePickerCategories =
    pickerCategory === 'all' ? CATEGORIES_ORDER : [pickerCategory];

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="pb-5 border-b border-[#E2D9C8] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#B85021] font-semibold mb-1.5">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Persönlicher Monatskalender · Lernplan</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241E18]">
            Monats-Lernplan
          </h1>
          <p className="text-sm text-[#5B5146] mt-1">
            Wähle beliebige Tage im Monat aus und ordne gezielt LK-Themen und Lernziele zu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={jumpToToday}
            className="px-3 py-2 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-colors cursor-pointer"
          >
            Heute
          </button>
          <button
            type="button"
            disabled={isSaving}
            onClick={handleAutoScheduleNextThree}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FDF1E9] hover:bg-[#FAE4D6] border border-[#F0C9B5] text-xs font-semibold text-[#B85021] transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Nächste 3 offenen Themen ab Tag einplanen</span>
          </button>
        </div>
      </header>

      {/* Kompakte Monats-Kennzahlen */}
      <section aria-label="Monatsstatistik" className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 hover-lift animate-stagger"
          style={{ '--stagger-delay': '0ms' } as React.CSSProperties}
        >
          <div className="text-[11px] text-[#837769] mb-1">Geplante Lerntage</div>
          <div className="text-xl font-semibold text-[#241E18] tabular-nums">
            {monthStats.activeDays}
          </div>
          <div className="text-[11px] text-[#5B5146] mt-0.5">
            im {MONTH_NAMES[viewCursor.month]}
          </div>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 hover-lift animate-stagger"
          style={{ '--stagger-delay': '40ms' } as React.CSSProperties}
        >
          <div className="text-[11px] text-[#837769] mb-1">Geplante Themen</div>
          <div className="text-xl font-semibold text-[#241E18] tabular-nums">
            {monthStats.plannedUnits}
          </div>
          <div className="text-[11px] text-[#5B5146] mt-0.5">Zuweisungen im Monat</div>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 hover-lift animate-stagger"
          style={{ '--stagger-delay': '80ms' } as React.CSSProperties}
        >
          <div className="text-[11px] text-[#837769] mb-1">Im Plan abgehakt</div>
          <div className="text-xl font-semibold text-[#26734D] tabular-nums">
            {monthStats.doneUnits}{' '}
            <span className="text-xs font-normal text-[#837769]">
              / {monthStats.plannedUnits}
            </span>
          </div>
          <div className="text-[11px] text-[#5B5146] mt-0.5">Tagessoll erfüllt</div>
        </div>

        <div
          className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-4 hover-lift animate-stagger"
          style={{ '--stagger-delay': '120ms' } as React.CSSProperties}
        >
          <div className="text-[11px] text-[#837769] mb-1">Heute fällig</div>
          <div className="text-xl font-semibold text-[#B85021] tabular-nums">
            {monthStats.todayUnits - monthStats.todayDone}
          </div>
          <div className="text-[11px] text-[#5B5146] mt-0.5">
            {monthStats.todayUnits === 0
              ? 'Noch nichts eingetragen'
              : `${monthStats.todayDone}/${monthStats.todayUnits} heute erledigt`}
          </div>
        </div>
      </section>

      {/* Main Split: Monthly Calendar Grid + Day Inspector Panel */}
      <div className="flex flex-col xl:flex-row items-start gap-6">
        {/* Monatskalender */}
        <section
          aria-label="Monatskalender"
          className="w-full xl:flex-1 bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl overflow-hidden"
        >
          {/* Month Navigation Header */}
          <div className="px-5 py-4 bg-[#F3EDE2] border-b border-[#E2D9C8] flex items-center justify-between gap-3 overflow-hidden">
            <h2
              key={`${viewCursor.year}-${viewCursor.month}-title`}
              className={`text-base font-semibold text-[#241E18] ${
                monthDirection === 'right' ? 'animate-slide-right' : 'animate-slide-left'
              }`}
            >
              {MONTH_NAMES[viewCursor.month]} {viewCursor.year}
            </h2>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Vorheriger Monat"
                className="p-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Nächster Monat"
                className="p-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-[#5B5146] hover:text-[#241E18] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 border-b border-[#E2D9C8] bg-[#F7F3EA]">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="py-2 text-center text-[11px] font-semibold text-[#837769]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Cells */}
          <div
            key={`${viewCursor.year}-${viewCursor.month}`}
            className={`grid grid-cols-7 divide-x divide-y divide-[#E2D9C8] ${
              monthDirection === 'right' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            {calendarCells.map((cell) => {
              const dayPlan = user.studyPlan[cell.iso];
              const topicIds = dayPlan?.topicIds ?? [];
              const completedIds = dayPlan?.completedTopicIds ?? [];
              const hasNote = Boolean(dayPlan?.note && dayPlan.note.trim().length > 0);
              const isSelected = cell.iso === selectedDate;
              const isToday = cell.iso === todayIso;

              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => handleSelectCell(cell)}
                  className={`min-h-[78px] sm:min-h-[96px] p-1.5 sm:p-2 text-left flex flex-col justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#FDF1E9] ring-1 ring-inset ring-[#B85021]'
                      : cell.inCurrentMonth
                      ? 'bg-[#FFFDF8] hover:bg-[#F7F3EA]'
                      : 'bg-[#F7F3EA]/70 hover:bg-[#EFE8DA]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 w-full">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-xs tabular-nums ${
                        isToday
                          ? 'bg-[#B85021] text-[#FFFDF8] font-semibold'
                          : isSelected
                          ? 'text-[#B85021] font-semibold'
                          : cell.inCurrentMonth
                          ? 'text-[#241E18] font-medium'
                          : 'text-[#A79B8D]'
                      }`}
                    >
                      {cell.dayNumber}
                    </span>

                    {hasNote && (
                      <StickyNote
                        className="w-3 h-3 text-[#B4690E] shrink-0"
                        aria-label="Notiz vorhanden"
                      />
                    )}
                  </div>

                  {/* Scheduled topic markers */}
                  {topicIds.length > 0 && (
                    <div className="mt-1 space-y-1 w-full">
                      {/* Desktop / Tablet compact chips */}
                      <div className="hidden sm:flex flex-col gap-1">
                        {topicIds.slice(0, 2).map((id) => {
                          const topic = TOPICS.find((t) => t.id === id);
                          if (!topic) return null;
                          const doneForDay = completedIds.includes(id);
                          return (
                            <span
                              key={id}
                              className={`block truncate px-1.5 py-0.5 rounded text-[10px] font-medium leading-tight border ${
                                doneForDay
                                  ? 'bg-[#EEF7F1] border-[#B8DFC7] text-[#26734D] line-through'
                                  : 'bg-[#FDF1E9] border-[#F0C9B5] text-[#9C4118]'
                              }`}
                            >
                              {topic.code}
                            </span>
                          );
                        })}
                        {topicIds.length > 2 && (
                          <span className="block text-[10px] text-[#837769] px-1">
                            +{topicIds.length - 2} weitere
                          </span>
                        )}
                      </div>

                      {/* Compact mobile dots */}
                      <div className="flex sm:hidden flex-wrap gap-1 pt-0.5">
                        {topicIds.slice(0, 4).map((id) => {
                          const doneForDay = completedIds.includes(id);
                          return (
                            <span
                              key={id}
                              className={`w-1.5 h-1.5 rounded-full ${
                                doneForDay ? 'bg-[#26734D]' : 'bg-[#B85021]'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Tages-Planer Rechts */}
        <aside
          key={selectedDate}
          aria-label="Tagesplanung bearbeiten"
          className="w-full xl:w-[410px] shrink-0 bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-5 space-y-5 animate-slide-right"
        >
          {/* Selected Date Header */}
          <div className="pb-4 border-b border-[#E2D9C8]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-semibold text-[#B85021]">
                {selectedDate === todayIso ? 'Heute · Ausgewählter Tag' : 'Ausgewählter Tag'}
              </span>
              {isSaving && (
                <span className="text-[11px] text-[#837769]">Speichert...</span>
              )}
            </div>
            <h3 className="text-base font-semibold text-[#241E18]">
              {formatLongGermanDate(selectedDate)}
            </h3>
          </div>

          {/* Assigned Topics for this Day */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold text-[#241E18]">
                Geplante Themen ({selectedDayPlan.topicIds.length})
              </h4>
              {selectedDayPlan.topicIds.length > 0 && (
                <span className="text-[11px] text-[#5B5146] tabular-nums">
                  {selectedDayPlan.completedTopicIds.length}/{selectedDayPlan.topicIds.length}{' '}
                  erledigt
                </span>
              )}
            </div>

            {selectedDayPlan.topicIds.length === 0 ? (
              <div className="p-4 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] text-xs text-[#5B5146] leading-relaxed">
                Für diesen Tag sind noch keine Themen gewählt. Wähle unten die Themen aus, die du
                an diesem Tag bearbeiten möchtest.
              </div>
            ) : (
              <div className="space-y-2">
                {selectedDayPlan.topicIds.map((topicId) => {
                  const topic = TOPICS.find((t) => t.id === topicId);
                  if (!topic) return null;
                  const doneForDay = selectedDayPlan.completedTopicIds.includes(topicId);

                  return (
                    <div
                      key={topicId}
                      className={`p-3 rounded-lg border transition-colors ${
                        doneForDay
                          ? 'bg-[#EEF7F1] border-[#B8DFC7]'
                          : 'bg-[#F3EDE2] border-[#E2D9C8]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleToggleTopicDoneForDay(topicId)}
                          aria-label={
                            doneForDay
                              ? `${topic.title} als offen markieren`
                              : `${topic.title} als für heute erledigt markieren`
                          }
                          className="mt-0.5 shrink-0 cursor-pointer"
                        >
                          {doneForDay ? (
                            <CheckCircle2 className="w-4 h-4 text-[#26734D]" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#837769] hover:text-[#B85021]" />
                          )}
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-[10px] text-[#837769]">
                            <span className="font-semibold text-[#B85021]">{topic.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>{CATEGORY_LABELS[topic.category]}</span>
                          </div>
                          <div
                            className={`text-xs font-medium leading-snug ${
                              doneForDay ? 'text-[#5B5146] line-through' : 'text-[#241E18]'
                            }`}
                          >
                            {topic.title}
                          </div>

                          <div className="mt-2 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenTopic(topic.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B85021] hover:text-[#9C4118] cursor-pointer"
                            >
                              <span>Theorie & Üben</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleTopicForDay(topicId)}
                          aria-label={`${topic.title} von diesem Tag entfernen`}
                          className="p-1 rounded-md text-[#837769] hover:text-[#B93829] hover:bg-[#FDF0EE] transition-colors cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Daily Note */}
          <div className="space-y-2 pt-3 border-t border-[#E2D9C8]">
            <div className="flex items-center justify-between">
              <label
                htmlFor="study-plan-note"
                className="text-xs font-semibold text-[#241E18]"
              >
                Tagesnotiz / Lernziel
              </label>
              {noteSavedFeedback && (
                <span className="text-[11px] font-medium text-[#26734D]">Gespeichert</span>
              )}
            </div>

            <textarea
              id="study-plan-note"
              rows={2}
              maxLength={400}
              value={noteInput}
              onChange={(e) => {
                setNoteInput(e.target.value);
                setNoteDirty(true);
              }}
              onBlur={handleSaveNote}
              placeholder="z. B. 2 Teil-A-Aufgaben ohne Tafelwerk rechnen..."
              className="w-full bg-[#F3EDE2] border border-[#E2D9C8] focus:bg-[#FFFDF8] focus:border-[#B85021] focus:outline-none rounded-lg p-2.5 text-xs text-[#241E18] placeholder:text-[#A79B8D]"
            />

            {noteDirty && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="px-3 py-1.5 rounded-md bg-[#B85021] hover:bg-[#9C4118] text-[11px] font-medium text-[#FFFDF8] transition-colors cursor-pointer"
                >
                  Notiz speichern
                </button>
              </div>
            )}
          </div>

          {/* Topic Picker for Selected Day */}
          <div className="space-y-3 pt-3 border-t border-[#E2D9C8]">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-[#241E18]">
                Themen für diesen Tag wählen
              </h4>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8] overflow-x-auto">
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
                  onClick={() => setPickerCategory(tab.id)}
                  className={`flex-1 px-2 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    pickerCategory === tab.id
                      ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                      : 'text-[#5B5146] hover:text-[#241E18]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div key={pickerCategory} className="max-h-72 overflow-y-auto pr-1 space-y-3 animate-slide-up">
              {visiblePickerCategories.map((cat) => {
                const catTopics = TOPICS.filter((t) => t.category === cat);
                return (
                  <div key={cat} className="space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#837769] px-1">
                      {CATEGORY_LABELS[cat]}
                    </div>
                    {catTopics.map((topic) => {
                      const isScheduled = selectedDayPlan.topicIds.includes(topic.id);
                      const isMastered = user.completedTopics.includes(topic.id);
                      const isWeak = user.weakTopics.includes(topic.id);

                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => handleToggleTopicForDay(topic.id)}
                          className={`w-full px-2.5 py-2 rounded-lg border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isScheduled
                              ? 'bg-[#FDF1E9] border-[#F0C9B5] text-[#241E18]'
                              : 'bg-[#FFFDF8] hover:bg-[#F3EDE2] border-[#E2D9C8] text-[#241E18]'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 text-[10px] text-[#837769]">
                              <span className="font-semibold text-[#B85021]">{topic.code}</span>
                              <span>·</span>
                              <span>{LEVEL_TITLES[topic.level]}</span>
                              {isWeak && (
                                <AlertTriangle className="w-3 h-3 text-[#B4690E] shrink-0" />
                              )}
                              {isMastered && (
                                <CheckCircle2 className="w-3 h-3 text-[#26734D] shrink-0" />
                              )}
                            </div>
                            <div className="text-xs font-medium truncate">{topic.title}</div>
                          </div>

                          <span
                            className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border ${
                              isScheduled
                                ? 'bg-[#B85021] border-[#B85021] text-[#FFFDF8]'
                                : 'bg-[#F3EDE2] border-[#E2D9C8] text-[#5B5146]'
                            }`}
                          >
                            {isScheduled ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
