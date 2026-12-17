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
      text: 'text-[#26B562]',
      bg: 'bg-[#26B562]/10',
      border: 'border-[#26B562]/25',
    };
  }
  if (level === 2) {
    return {
      text: 'text-[#F2C94C]',
      bg: 'bg-[#F2C94C]/10',
      border: 'border-[#F2C94C]/25',
    };
  }
  return {
    text: 'text-[#5E6AD2]',
    bg: 'bg-[#5E6AD2]/12',
    border: 'border-[#5E6AD2]/30',
  };
}
