import {
  BootcampLernbereich,
  BootcampOrderMode,
  BootcampState,
  BootcampStep,
} from '../types/bootcamp';
import { BOOTCAMP_LB_1_TO_3 } from './bootcampCurriculum1';
import { BOOTCAMP_LB_4_TO_6 } from './bootcampCurriculum2';
import { BOOTCAMP_LB_7_TO_9, BOOTCAMP_WAHLBEREICHE } from './bootcampCurriculum3';

export const PFLICHT_LERNBEREICHE: BootcampLernbereich[] = [
  ...BOOTCAMP_LB_1_TO_3,
  ...BOOTCAMP_LB_4_TO_6,
  ...BOOTCAMP_LB_7_TO_9,
];

export const WAHLBEREICHE: BootcampLernbereich[] = BOOTCAMP_WAHLBEREICHE;

export const RECOMMENDED_ORDER_IDS = [
  'lb-2', // Matrizen vorgezogen für LGS-Sicherheit
  'lb-1', // Differentialrechnung (Basis für LB 5)
  'lb-5', // Integralrechnung
  'lb-3', // Vektoren, Geraden & Ebenen (Basis für LB 8)
  'lb-8', // Abstände & Winkel
  'lb-4', // Binomialverteilung (Basis für LB 6 & 7)
  'lb-6', // Normalverteilung
  'lb-7', // Beurteilende Statistik
  'lb-9', // Weitere Anwendungen (vernetzender Abschluss)
];

export const CURRICULUM_ORDER_IDS = [
  'lb-1',
  'lb-2',
  'lb-3',
  'lb-4',
  'lb-5',
  'lb-6',
  'lb-7',
  'lb-8',
  'lb-9',
];

export function getOrderedLernbereiche(
  orderMode: BootcampOrderMode,
  selectedWahlbereiche: BootcampState['selectedWahlbereiche']
): BootcampLernbereich[] {
  const ids = orderMode === 'recommended' ? RECOMMENDED_ORDER_IDS : CURRICULUM_ORDER_IDS;
  const byId = new Map<string, BootcampLernbereich>();
  for (const lb of PFLICHT_LERNBEREICHE) {
    byId.set(lb.id, lb);
  }
  const ordered = ids
    .map((id) => byId.get(id))
    .filter((item): item is BootcampLernbereich => Boolean(item));

  const chosenWbs = [selectedWahlbereiche.jg11, selectedWahlbereiche.jg12]
    .filter((id): id is string => Boolean(id))
    .map((id) => WAHLBEREICHE.find((wb) => wb.id === id))
    .filter((wb): wb is BootcampLernbereich => Boolean(wb));

  if (chosenWbs.length === 0) return ordered;

  // Insert chosen Wahlbereiche right before LB 9 (vernetzender Abschluss)
  const lb9Idx = ordered.findIndex((lb) => lb.id === 'lb-9');
  if (lb9Idx === -1) return [...ordered, ...chosenWbs];
  return [...ordered.slice(0, lb9Idx), ...chosenWbs, ...ordered.slice(lb9Idx)];
}

export function getOrderedSteps(
  orderMode: BootcampOrderMode,
  selectedWahlbereiche: BootcampState['selectedWahlbereiche']
): { lb: BootcampLernbereich; step: BootcampStep }[] {
  const lbs = getOrderedLernbereiche(orderMode, selectedWahlbereiche);
  const result: { lb: BootcampLernbereich; step: BootcampStep }[] = [];
  for (const lb of lbs) {
    for (const step of lb.steps) {
      result.push({ lb, step });
    }
  }
  return result;
}

export function findStepAndLb(
  stepId: string
): { lb: BootcampLernbereich; step: BootcampStep } | null {
  for (const lb of [...PFLICHT_LERNBEREICHE, ...WAHLBEREICHE]) {
    const step = lb.steps.find((s) => s.id === stepId);
    if (step) return { lb, step };
  }
  return null;
}

export function getMandatoryStepCount(): number {
  return PFLICHT_LERNBEREICHE.reduce((acc, lb) => acc + lb.steps.length, 0);
}
