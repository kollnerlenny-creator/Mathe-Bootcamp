import { BootcampPhase, BootcampState, StepProgress } from '../types/bootcamp';

const STORAGE_PREFIX = 'abi27_bootcamp_state_v1_';

export function createEmptyStepProgress(): StepProgress {
  return {
    phase: 1,
    maxUnlockedPhase: 1,
    kurzCheckDone: false,
    kurzCheckResults: {},
    erklaerungRead: false,
    musterRead: false,
    drillResults: {},
    needsExtraTask: false,
    gatePassed: false,
  };
}

export function createInitialBootcampState(defaultStepId = 'lb-2-1'): BootcampState {
  return {
    started: false,
    orderMode: 'recommended',
    strictGate: true,
    selectedWahlbereiche: {
      jg11: null,
      jg12: null,
    },
    currentStepId: defaultStepId,
    stepProgress: {},
  };
}

function getStorageKey(userKey: string): string {
  return `${STORAGE_PREFIX}${userKey.trim().toLowerCase()}`;
}

export function loadBootcampState(userKey: string): BootcampState {
  try {
    const raw = localStorage.getItem(getStorageKey(userKey));
    if (!raw) return createInitialBootcampState();
    const parsed = JSON.parse(raw) as Partial<BootcampState>;
    return {
      started: Boolean(parsed.started),
      orderMode: parsed.orderMode === 'curriculum' ? 'curriculum' : 'recommended',
      strictGate: parsed.strictGate !== false,
      selectedWahlbereiche: {
        jg11: parsed.selectedWahlbereiche?.jg11 ?? null,
        jg12: parsed.selectedWahlbereiche?.jg12 ?? null,
      },
      currentStepId:
        typeof parsed.currentStepId === 'string' && parsed.currentStepId.length > 0
          ? parsed.currentStepId
          : 'lb-2-1',
      stepProgress:
        parsed.stepProgress && typeof parsed.stepProgress === 'object' ? parsed.stepProgress : {},
    };
  } catch {
    return createInitialBootcampState();
  }
}

export function saveBootcampState(userKey: string, state: BootcampState): void {
  try {
    localStorage.setItem(getStorageKey(userKey), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function getStepProgress(state: BootcampState, stepId: string): StepProgress {
  return state.stepProgress[stepId] ?? createEmptyStepProgress();
}

export function unlockPhase(progress: StepProgress, target: BootcampPhase): StepProgress {
  const nextMax = target > progress.maxUnlockedPhase ? target : progress.maxUnlockedPhase;
  return {
    ...progress,
    phase: target,
    maxUnlockedPhase: nextMax,
  };
}

export function isStepUnlocked(
  state: BootcampState,
  orderedStepIds: string[],
  stepId: string
): boolean {
  if (!state.strictGate) return true;
  const idx = orderedStepIds.indexOf(stepId);
  if (idx <= 0) return true;
  const prevStepId = orderedStepIds[idx - 1];
  return Boolean(state.stepProgress[prevStepId]?.gatePassed);
}
