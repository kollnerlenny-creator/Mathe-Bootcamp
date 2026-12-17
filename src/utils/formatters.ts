import { Category, DifficultyLevel, ExamPart } from '../types';

export const CATEGORY_LABELS: Record<Category, string> = {
  analysis: 'Analysis',
  geometrie: 'Analytische Geometrie',
  stochastik: 'Stochastik',
};

export const CATEGORY_SHORT_LABELS: Record<Category, string> = {
  analysis: 'Analysis',
  geometrie: 'Geometrie',
  stochastik: 'Stochastik',
};

export const LEVEL_TITLES: Record<DifficultyLevel, string> = {
  1: 'Level 1 · Grundlagen',
  2: 'Level 2 · Standard',
  3: 'Level 3 · Transfer',
};

export const TRAINING_LEVEL_TITLES: Record<DifficultyLevel, string> = {
  1: 'Level 1 · Leicht',
  2: 'Level 2 · Mittel',
  3: 'Level 3 · Schwer',
};

export const EXAM_PART_LABELS: Record<ExamPart, string> = {
  'teil-a': 'Teil A · Hilfsmittelfrei',
  'teil-b': 'Teil B · Mit Hilfsmitteln',
};

export function getDisplayNameFromEmail(email: string): string {
  const local = email.split('@')[0] || 'Abiturient';
  const cleaned = local
    .replace(/[._-]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
  return cleaned.join(' ') || 'Abiturient';
}

/**
 * Berechnet verbleibende Tage bis zum sächsischen Mathe-LK-Abitur 2027 (Zieltermin: 04.05.2027).
 */
export function getDaysUntilAbitur2027(): number {
  const examDate = new Date('2027-05-04T08:00:00');
  const now = new Date();
  const diffMs = examDate.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export function getLevelStatusColor(level: DifficultyLevel): {
  text: string;
  bg: string;
  border: string;
} {
  if (level === 1) {
    return {
      text: 'text-[#26734D]',
      bg: 'bg-[#EEF7F1]',
      border: 'border-[#B8DFC7]',
    };
  }
  if (level === 2) {
    return {
      text: 'text-[#8A4F09]',
      bg: 'bg-[#FDF5E6]',
      border: 'border-[#F2D69B]',
    };
  }
  return {
    text: 'text-[#B85021]',
    bg: 'bg-[#FDF1E9]',
    border: 'border-[#F0C9B5]',
  };
}
