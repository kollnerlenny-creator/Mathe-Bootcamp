export type BootcampPhase = 1 | 2 | 3 | 4 | 5;

export type BootcampOrderMode = 'recommended' | 'curriculum';

export type DrillMode = 'ohne-hilfsmittel' | 'mit-hilfsmitteln';

export interface KurzCheckItem {
  id: string;
  question: string;
  options?: { id: string; label: string }[];
  correctOptionId?: string;
  expectedAnswer: string;
  feedback: string;
}

export interface BootcampFormula {
  label: string;
  latex: string;
  note?: string;
}

export interface BootcampErklaerung {
  kern: string;
  herleitung: string;
  notwendigVsHinreichend: string;
  fehlerquellen: string[];
  formulas: BootcampFormula[];
}

export interface BootcampMusterStep {
  title: string;
  explanation: string;
  math?: string;
}

export interface BootcampMusterbeispiel {
  title: string;
  task: string;
  steps: BootcampMusterStep[];
  result: string;
}

export interface BootcampDrill {
  id: string;
  mode: DrillMode;
  title: string;
  prompt: string;
  hint?: string;
  options?: { id: string; label: string }[];
  correctOptionId?: string;
  steps: BootcampMusterStep[];
  finalAnswer: string;
  relatedQuestionId?: string;
}

export interface BootcampStep {
  id: string;
  lbId: string;
  stepCode: string; // e.g. "1.1"
  title: string;
  subtitle: string;
  relatedTopicId?: string;
  relatedQuestionIds?: string[];
  kurzCheck: KurzCheckItem[];
  erklaerung: BootcampErklaerung;
  musterbeispiel: BootcampMusterbeispiel;
  drills: BootcampDrill[];
  zusatzaufgabe: BootcampDrill;
}

export interface BootcampLernbereich {
  id: string; // e.g. "lb-1" or "wb-1"
  code: string; // e.g. "LB 1" or "WB 1"
  title: string;
  hoursLabel: string; // e.g. "66 Ustd."
  isOptional: boolean;
  area: 'analysis' | 'geometrie' | 'stochastik' | 'vernetzung' | 'wahl';
  shortDescription: string;
  prerequisiteHint?: string;
  steps: BootcampStep[];
}

export interface DrillAttemptState {
  checked: boolean;
  passed: boolean | null; // null = revealed but awaiting self-eval
  selectedOptionId?: string;
  userAnswer?: string;
}

export interface StepProgress {
  phase: BootcampPhase;
  maxUnlockedPhase: BootcampPhase;
  kurzCheckDone: boolean;
  kurzCheckResults: Record<string, { selectedOptionId?: string; answer?: string; passed: boolean }>;
  erklaerungRead: boolean;
  musterRead: boolean;
  drillResults: Record<string, DrillAttemptState>;
  needsExtraTask: boolean;
  extraTaskResult?: DrillAttemptState;
  gatePassed: boolean;
  gatePassedAt?: number;
}

export interface BootcampState {
  started: boolean;
  orderMode: BootcampOrderMode;
  strictGate: boolean;
  selectedWahlbereiche: {
    jg11: string | null;
    jg12: string | null;
  };
  currentStepId: string;
  stepProgress: Record<string, StepProgress>;
}
