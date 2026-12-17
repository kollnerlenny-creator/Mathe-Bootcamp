import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  AuthResult,
  Category,
  SolvedQuestionRecord,
  StudyPlanDay,
  UserProgress,
} from '../types';

const STORAGE_DEMO_USER_KEY = 'abi27_mathe_lk_demo_user_v2';
const STORAGE_DEMO_SESSION_KEY = 'abi27_mathe_lk_demo_active_v2';
const DEMO_EMAIL = 'gast@gymnasium-sachsen.de';

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getOffsetIsoDate(daysOffset: number): string {
  const now = new Date();
  now.setDate(now.getDate() + daysOffset);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidIsoDate(val: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(val);
}

function readDemoUser(): UserProgress | null {
  try {
    const active = localStorage.getItem(STORAGE_DEMO_SESSION_KEY);
    if (active !== 'true') return null;
    const raw = localStorage.getItem(STORAGE_DEMO_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserProgress;
    return {
      ...parsed,
      studyPlan: parsed.studyPlan ?? {},
      isCloudAccount: false,
    };
  } catch {
    return null;
  }
}

function writeDemoUser(user: UserProgress): void {
  localStorage.setItem(STORAGE_DEMO_SESSION_KEY, 'true');
  localStorage.setItem(STORAGE_DEMO_USER_KEY, JSON.stringify(user));
}

function createInitialProgress(
  email: string,
  options?: { uid?: string; displayName?: string; isCloudAccount?: boolean }
): UserProgress {
  return {
    uid: options?.uid,
    email: email.trim().toLowerCase(),
    displayName: options?.displayName?.slice(0, 120),
    isCloudAccount: Boolean(options?.isCloudAccount),
    streakDays: 1,
    lastActiveDate: getTodayIsoDate(),
    completedTopics: [],
    weakTopics: [],
    solvedQuestions: {},
    studyMinutes: 0,
    studyPlan: {},
  };
}

function createDemoProgress(): UserProgress {
  const today = getTodayIsoDate();
  const tomorrow = getOffsetIsoDate(1);
  return {
    email: DEMO_EMAIL,
    displayName: 'Gast-Abiturient',
    isCloudAccount: false,
    startTrack: 'analysis',
    streakDays: 4,
    lastActiveDate: today,
    completedTopics: ['ana-1', 'geo-1'],
    weakTopics: ['sto-3'],
    solvedQuestions: {
      'q-ana-1': {
        correct: true,
        confidence: 'leicht',
        difficulty: 1,
        timestamp: Date.now() - 3600_000 * 5,
      },
      'q-geo-1': {
        correct: true,
        confidence: 'mittel',
        difficulty: 1,
        timestamp: Date.now() - 3600_000 * 3,
      },
      'q-sto-3': {
        correct: false,
        confidence: 'schwer',
        difficulty: 2,
        timestamp: Date.now() - 3600_000 * 1,
      },
    },
    studyMinutes: 145,
    studyPlan: {
      [today]: {
        date: today,
        topicIds: ['ana-2', 'geo-2'],
        completedTopicIds: [],
        note: 'Ableitungsregeln festigen und Lineare Gleichungssysteme mit Gauß rechnen.',
      },
      [tomorrow]: {
        date: tomorrow,
        topicIds: ['sto-1'],
        completedTopicIds: [],
        note: 'Vierfeldertafel & Satz von Bayes wiederholen.',
      },
    },
  };
}

function syncStreak(progress: UserProgress): { updated: UserProgress; changed: boolean } {
  const today = getTodayIsoDate();
  const yesterday = getOffsetIsoDate(-1);

  if (progress.lastActiveDate === today) {
    const clampedStreak = Math.max(1, Math.round(progress.streakDays || 1));
    return {
      updated: { ...progress, streakDays: clampedStreak },
      changed: clampedStreak !== progress.streakDays,
    };
  }

  if (progress.lastActiveDate === yesterday) {
    return {
      updated: {
        ...progress,
        streakDays: Math.max(1, Math.round((progress.streakDays || 1) + 1)),
        lastActiveDate: today,
      },
      changed: true,
    };
  }

  return {
    updated: {
      ...progress,
      streakDays: 1,
      lastActiveDate: today,
    },
    changed: true,
  };
}

function clampTopicArray(ids: string[], max = 30): string[] {
  return Array.from(new Set(ids.filter((id) => typeof id === 'string' && id.length <= 64))).slice(
    0,
    max
  );
}

const pendingUserLoads = new Map<string, Promise<UserProgress>>();
let pendingRegistrationName: { email: string; displayName: string } | null = null;

function extractFirebaseErrorCode(error: unknown): string {
  return typeof error === 'object' && error !== null && 'code' in error
    ? String((error as { code?: unknown }).code)
    : '';
}

function extractErrorDetail(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code?: unknown }).code);
  }
  if (error instanceof Error) {
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed?.error) return parsed.error.slice(0, 120);
    } catch {
      return error.message.slice(0, 120);
    }
  }
  return '';
}

function mapFirebaseAuthError(
  error: unknown,
  context: 'google' | 'login' | 'register' | 'reset'
): string {
  const code = extractFirebaseErrorCode(error);
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  console.error('[Auth Error]', context, code || error);

  switch (code) {
    case 'auth/operation-not-allowed':
      return context === 'google'
        ? 'Die Google-Anmeldung ist in Firebase Authentication noch nicht aktiviert. Bitte aktiviere den Anbieter „Google“ in der Firebase Console.'
        : 'Die E-Mail/Passwort-Anmeldung ist in Firebase Authentication noch nicht aktiviert. Bitte aktiviere den Anbieter „E-Mail/Passwort“ in der Firebase Console.';
    case 'auth/unauthorized-domain':
      return `Diese Domain (${host || 'aktueller Host'}) ist in Firebase noch nicht für die Google-Anmeldung freigegeben. Füge sie in der Firebase Console unter Authentication → Einstellungen → Autorisierte Domains hinzu oder melde dich per E-Mail an.`;
    case 'auth/internal-error':
      return 'Der Browser hat das Google-Anmeldefenster blockiert (häufig wegen Drittanbieter-Cookies im eingebetteten Fenster). Bitte Drittanbieter-Cookies zulassen, die App in einem eigenen Tab öffnen oder per E-Mail anmelden.';
    case 'auth/cancelled-popup-request':
      return 'Anfrage abgebrochen, da bereits ein Anmeldefenster geöffnet war. Bitte versuche es noch einmal.';
    case 'auth/web-storage-unsupported':
      return 'Cookies oder Web-Speicher sind in diesem Browser deaktiviert. Bitte aktiviere sie für die Anmeldung.';
    case 'auth/account-exists-with-different-credential':
      return 'Für diese E-Mail-Adresse existiert bereits ein Konto mit einer anderen Anmeldeart (z. B. E-Mail & Passwort).';
    case 'auth/email-already-in-use':
      return 'Für diese E-Mail-Adresse existiert bereits ein Konto. Melde dich direkt an oder nutze „Passwort vergessen?“ (falls du dich zuvor mit Google angemeldet hast).';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-Mail-Adresse oder Passwort ist falsch. Falls du dein Konto über Google erstellt hast, melde dich bitte über Google an.';
    case 'auth/weak-password':
      return 'Das Passwort muss mindestens 6 Zeichen lang sein.';
    case 'auth/invalid-email':
      return 'Bitte gib eine gültige E-Mail-Adresse ein.';
    case 'auth/too-many-requests':
      return 'Zu viele Versuche in kurzer Zeit. Bitte warte einen Moment und versuche es erneut.';
    case 'auth/network-request-failed':
      return 'Netzwerkfehler bei der Verbindung zu Firebase. Bitte prüfe deine Internetverbindung.';
    case 'auth/user-disabled':
      return 'Dieses Konto wurde deaktiviert.';
    case 'auth/popup-closed-by-user':
      return 'Anmeldung abgebrochen. Bitte schließe das Anmeldefenster erst nach der Bestätigung.';
    case 'auth/popup-blocked':
      return 'Das Anmelde-Popup wurde vom Browser blockiert. Bitte Popups für diese Seite zulassen und erneut versuchen.';
    default: {
      const detail = extractErrorDetail(error);
      const suffix = detail ? ` (${detail})` : '';
      if (context === 'register') {
        return `Registrierung fehlgeschlagen. Bitte prüfe deine Eingaben und versuche es erneut.${suffix}`;
      }
      if (context === 'reset') {
        return `E-Mail zum Zurücksetzen konnte nicht gesendet werden. Bitte prüfe die Adresse.${suffix}`;
      }
      if (context === 'google') {
        return `Google-Anmeldung fehlgeschlagen.${suffix}`;
      }
      return `Anmeldung fehlgeschlagen. Bitte prüfe deine Zugangsdaten und versuche es erneut.${suffix}`;
    }
  }
}

function isValidEmailFormat(email: string): boolean {
  return email.length >= 3 && email.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function fetchOrInitializeCloudUser(fbUser: FirebaseUser): Promise<UserProgress> {
  const uid = fbUser.uid;
  const existingPromise = pendingUserLoads.get(uid);
  if (existingPromise) {
    return existingPromise;
  }

  const loadPromise = loadOrCreateCloudUser(fbUser).finally(() => {
    pendingUserLoads.delete(uid);
  });
  pendingUserLoads.set(uid, loadPromise);
  return loadPromise;
}

async function loadOrCreateCloudUser(fbUser: FirebaseUser): Promise<UserProgress> {
  const uid = fbUser.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  const normalizedEmail = (fbUser.email || '').trim().toLowerCase();

  let resolvedDisplayName = fbUser.displayName?.trim() || undefined;
  if (
    !resolvedDisplayName &&
    pendingRegistrationName &&
    pendingRegistrationName.email === normalizedEmail
  ) {
    resolvedDisplayName = pendingRegistrationName.displayName;
  }
  if (pendingRegistrationName && pendingRegistrationName.email === normalizedEmail) {
    pendingRegistrationName = null;
  }

  let userData: UserProgress;

  try {
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
      const initial = createInitialProgress(normalizedEmail || `${uid}@cloud-user.local`, {
        uid,
        displayName: resolvedDisplayName,
        isCloudAccount: true,
      });

      const createPayload: Record<string, unknown> = {
        uid,
        email: initial.email.slice(0, 200),
        streakDays: 1,
        lastActiveDate: initial.lastActiveDate,
        completedTopics: [],
        weakTopics: [],
        solvedQuestions: {},
        studyMinutes: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (initial.displayName) {
        createPayload.displayName = initial.displayName;
      }

      await setDoc(userRef, createPayload);
      userData = initial;
    } else {
      const raw = snap.data() as Record<string, unknown>;
      const base: UserProgress = {
        uid,
        email: typeof raw.email === 'string' ? raw.email : fbUser.email || '',
        displayName:
          typeof raw.displayName === 'string'
            ? raw.displayName
            : fbUser.displayName || undefined,
        isCloudAccount: true,
        startTrack:
          raw.startTrack === 'analysis' ||
          raw.startTrack === 'geometrie' ||
          raw.startTrack === 'stochastik'
            ? raw.startTrack
            : undefined,
        streakDays: typeof raw.streakDays === 'number' ? raw.streakDays : 1,
        lastActiveDate:
          typeof raw.lastActiveDate === 'string' && isValidIsoDate(raw.lastActiveDate)
            ? raw.lastActiveDate
            : getTodayIsoDate(),
        completedTopics: Array.isArray(raw.completedTopics)
          ? clampTopicArray(raw.completedTopics as string[], 30)
          : [],
        weakTopics: Array.isArray(raw.weakTopics)
          ? clampTopicArray(raw.weakTopics as string[], 30)
          : [],
        solvedQuestions:
          raw.solvedQuestions && typeof raw.solvedQuestions === 'object'
            ? (raw.solvedQuestions as Record<string, SolvedQuestionRecord>)
            : {},
        studyMinutes:
          typeof raw.studyMinutes === 'number' ? Math.max(0, Math.round(raw.studyMinutes)) : 0,
        studyPlan: {},
      };

      const { updated, changed } = syncStreak(base);
      if (changed) {
        await updateDoc(userRef, {
          streakDays: updated.streakDays,
          lastActiveDate: updated.lastActiveDate,
          updatedAt: serverTimestamp(),
        });
      }
      userData = updated;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  // Load bounded monthly study plan entries
  const studyPlanPath = `users/${uid}/studyPlan`;
  try {
    const planQuery = query(
      collection(db, studyPlanPath),
      where('uid', '==', uid),
      limit(180)
    );
    const planSnap = await getDocs(planQuery);
    const planMap: Record<string, StudyPlanDay> = {};
    planSnap.forEach((docSnap) => {
      const data = docSnap.data() as Record<string, unknown>;
      const dateStr = typeof data.date === 'string' ? data.date : docSnap.id;
      if (isValidIsoDate(dateStr)) {
        planMap[dateStr] = {
          date: dateStr,
          topicIds: Array.isArray(data.topicIds)
            ? clampTopicArray(data.topicIds as string[], 20)
            : [],
          completedTopicIds: Array.isArray(data.completedTopicIds)
            ? clampTopicArray(data.completedTopicIds as string[], 20)
            : [],
          note: typeof data.note === 'string' ? data.note.slice(0, 400) : undefined,
        };
      }
    });
    userData.studyPlan = planMap;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, studyPlanPath);
  }

  return userData;
}

async function persistUserFieldsToCloud(
  uid: string,
  fields: Record<string, unknown>
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...fields,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

async function persistStudyPlanDayToCloud(
  uid: string,
  day: StudyPlanDay
): Promise<void> {
  if (!isValidIsoDate(day.date)) return;
  const path = `users/${uid}/studyPlan/${day.date}`;
  const dayRef = doc(db, 'users', uid, 'studyPlan', day.date);

  const cleanTopicIds = clampTopicArray(day.topicIds, 20);
  const cleanCompletedIds = clampTopicArray(
    day.completedTopicIds.filter((id) => cleanTopicIds.includes(id)),
    20
  );
  const cleanNote = (day.note ?? '').trim().slice(0, 400);

  try {
    const existingSnap = await getDoc(dayRef);

    if (cleanTopicIds.length === 0 && cleanNote.length === 0) {
      if (existingSnap.exists()) {
        await deleteDoc(dayRef);
      }
      return;
    }

    if (!existingSnap.exists()) {
      const payload: Record<string, unknown> = {
        uid,
        date: day.date,
        topicIds: cleanTopicIds,
        completedTopicIds: cleanCompletedIds,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (cleanNote.length > 0) {
        payload.note = cleanNote;
      }
      await setDoc(dayRef, payload);
    } else {
      const updatePayload: Record<string, unknown> = {
        topicIds: cleanTopicIds,
        completedTopicIds: cleanCompletedIds,
        note: cleanNote,
        updatedAt: serverTimestamp(),
      };
      await updateDoc(dayRef, updatePayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export const authService = {
  /**
   * Abonniert den zentralen Auth-Status (Firebase Cloud oder lokaler Gast-Modus).
   */
  subscribeAuth(
    onUserResolved: (user: UserProgress | null) => void,
    onError?: (err: Error) => void
  ): () => void {
    return onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        localStorage.removeItem(STORAGE_DEMO_SESSION_KEY);
        try {
          const loaded = await fetchOrInitializeCloudUser(fbUser);
          onUserResolved(loaded);
        } catch (err) {
          if (onError) onError(err instanceof Error ? err : new Error(String(err)));
          onUserResolved(null);
        }
        return;
      }

      const demoUser = readDemoUser();
      if (demoUser) {
        const { updated, changed } = syncStreak(demoUser);
        if (changed) writeDemoUser(updated);
        onUserResolved(updated);
      } else {
        onUserResolved(null);
      }
    });
  },

  async loginWithGoogle(): Promise<AuthResult> {
    let credentialUser: FirebaseUser;
    try {
      auth.languageCode = 'de';
      const credential = await signInWithPopup(auth, googleProvider);
      credentialUser = credential.user;
    } catch (error: unknown) {
      return {
        ok: false,
        error: mapFirebaseAuthError(error, 'google'),
      };
    }

    try {
      localStorage.removeItem(STORAGE_DEMO_SESSION_KEY);
      const user = await fetchOrInitializeCloudUser(credentialUser);
      return { ok: true, user };
    } catch (error: unknown) {
      const detail = extractErrorDetail(error);
      return {
        ok: false,
        error: `Google-Anmeldung erfolgreich, aber das Laden deines Cloud-Profils ist fehlgeschlagen${detail ? ` (${detail})` : ''}.`,
      };
    }
  },

  async loginWithEmail(email: string, password: string): Promise<AuthResult> {
    const cleanEmail = email.trim().toLowerCase();
    if (!isValidEmailFormat(cleanEmail)) {
      return { ok: false, error: 'Bitte gib eine gültige E-Mail-Adresse ein.' };
    }
    if (!password) {
      return { ok: false, error: 'Bitte gib dein Passwort ein.' };
    }

    let credentialUser: FirebaseUser;
    try {
      auth.languageCode = 'de';
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      credentialUser = credential.user;
    } catch (error: unknown) {
      return {
        ok: false,
        error: mapFirebaseAuthError(error, 'login'),
      };
    }

    try {
      localStorage.removeItem(STORAGE_DEMO_SESSION_KEY);
      const user = await fetchOrInitializeCloudUser(credentialUser);
      return { ok: true, user };
    } catch (error: unknown) {
      const detail = extractErrorDetail(error);
      return {
        ok: false,
        error: `Anmeldung erfolgreich, aber dein Cloud-Profil konnte nicht geladen werden${detail ? ` (${detail})` : ''}.`,
      };
    }
  },

  async registerWithEmail(
    email: string,
    password: string,
    displayName?: string
  ): Promise<AuthResult> {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = (displayName ?? '').trim().slice(0, 120);

    if (!isValidEmailFormat(cleanEmail)) {
      return { ok: false, error: 'Bitte gib eine gültige E-Mail-Adresse ein.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Das Passwort muss mindestens 6 Zeichen lang sein.' };
    }

    if (cleanName) {
      pendingRegistrationName = { email: cleanEmail, displayName: cleanName };
    }

    let credentialUser: FirebaseUser;
    try {
      auth.languageCode = 'de';
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      if (cleanName) {
        await updateProfile(credential.user, { displayName: cleanName });
      }
      credentialUser = credential.user;
    } catch (error: unknown) {
      pendingRegistrationName = null;
      return {
        ok: false,
        error: mapFirebaseAuthError(error, 'register'),
      };
    }

    try {
      localStorage.removeItem(STORAGE_DEMO_SESSION_KEY);
      const user = await fetchOrInitializeCloudUser(credentialUser);
      return { ok: true, user };
    } catch (error: unknown) {
      const detail = extractErrorDetail(error);
      return {
        ok: false,
        error: `Konto erstellt, aber das Cloud-Profil konnte nicht gespeichert werden${detail ? ` (${detail})` : ''}.`,
      };
    }
  },

  async sendPasswordReset(email: string): Promise<AuthResult> {
    const cleanEmail = email.trim().toLowerCase();
    if (!isValidEmailFormat(cleanEmail)) {
      return {
        ok: false,
        error: 'Bitte gib zuerst deine E-Mail-Adresse oben ein, um ein neues Passwort anzufordern.',
      };
    }

    try {
      auth.languageCode = 'de';
      await sendPasswordResetEmail(auth, cleanEmail);
      return {
        ok: true,
        message:
          'Link zum Zurücksetzen wurde gesendet (falls ein E-Mail-Konto existiert). Bitte prüfe auch deinen Spam-Ordner.',
      };
    } catch (error: unknown) {
      return {
        ok: false,
        error: mapFirebaseAuthError(error, 'reset'),
      };
    }
  },

  loginDemo(): AuthResult {
    const existing = readDemoUser();
    const base = existing ?? createDemoProgress();
    const { updated } = syncStreak(base);
    writeDemoUser(updated);
    return { ok: true, user: updated };
  },

  async logout(): Promise<void> {
    localStorage.removeItem(STORAGE_DEMO_SESSION_KEY);
    if (auth.currentUser) {
      await signOut(auth);
    }
  },

  async toggleTopicCompleted(
    current: UserProgress,
    topicId: string
  ): Promise<UserProgress> {
    const isCompleted = current.completedTopics.includes(topicId);
    const completedTopics = clampTopicArray(
      isCompleted
        ? current.completedTopics.filter((id) => id !== topicId)
        : [...current.completedTopics, topicId],
      30
    );
    const weakTopics = !isCompleted
      ? current.weakTopics.filter((id) => id !== topicId)
      : current.weakTopics;

    const { updated } = syncStreak({
      ...current,
      completedTopics,
      weakTopics,
    });

    if (current.isCloudAccount && current.uid) {
      await persistUserFieldsToCloud(current.uid, {
        completedTopics: updated.completedTopics,
        weakTopics: updated.weakTopics,
        streakDays: updated.streakDays,
        lastActiveDate: updated.lastActiveDate,
      });
    } else {
      writeDemoUser(updated);
    }

    return updated;
  },

  async toggleTopicWeak(current: UserProgress, topicId: string): Promise<UserProgress> {
    const isWeak = current.weakTopics.includes(topicId);
    const weakTopics = clampTopicArray(
      isWeak
        ? current.weakTopics.filter((id) => id !== topicId)
        : [...current.weakTopics, topicId],
      30
    );

    const { updated } = syncStreak({
      ...current,
      weakTopics,
    });

    if (current.isCloudAccount && current.uid) {
      await persistUserFieldsToCloud(current.uid, {
        weakTopics: updated.weakTopics,
        streakDays: updated.streakDays,
        lastActiveDate: updated.lastActiveDate,
      });
    } else {
      writeDemoUser(updated);
    }

    return updated;
  },

  async saveQuestionAttempt(
    current: UserProgress,
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId?: string
  ): Promise<UserProgress> {
    let weakTopics = [...current.weakTopics];
    if (relatedTopicId) {
      if (
        (!record.correct || record.confidence === 'schwer') &&
        !weakTopics.includes(relatedTopicId)
      ) {
        weakTopics.push(relatedTopicId);
      }
    }
    weakTopics = clampTopicArray(weakTopics, 30);

    const solvedQuestions = {
      ...current.solvedQuestions,
      [questionId]: record,
    };
    const studyMinutes = Math.min(1000000, Math.max(0, Math.round(current.studyMinutes + 4)));

    const { updated } = syncStreak({
      ...current,
      solvedQuestions,
      weakTopics,
      studyMinutes,
    });

    if (current.isCloudAccount && current.uid) {
      await persistUserFieldsToCloud(current.uid, {
        solvedQuestions: updated.solvedQuestions,
        weakTopics: updated.weakTopics,
        studyMinutes: updated.studyMinutes,
        streakDays: updated.streakDays,
        lastActiveDate: updated.lastActiveDate,
      });
    } else {
      writeDemoUser(updated);
    }

    return updated;
  },

  async setStartTrack(current: UserProgress, category: Category): Promise<UserProgress> {
    const { updated } = syncStreak({
      ...current,
      startTrack: category,
    });

    if (current.isCloudAccount && current.uid) {
      await persistUserFieldsToCloud(current.uid, {
        startTrack: category,
        streakDays: updated.streakDays,
        lastActiveDate: updated.lastActiveDate,
      });
    } else {
      writeDemoUser(updated);
    }

    return updated;
  },

  async saveStudyPlanDay(
    current: UserProgress,
    day: StudyPlanDay
  ): Promise<UserProgress> {
    if (!isValidIsoDate(day.date)) return current;

    const cleanTopicIds = clampTopicArray(day.topicIds, 20);
    const cleanCompletedIds = clampTopicArray(
      day.completedTopicIds.filter((id) => cleanTopicIds.includes(id)),
      20
    );
    const cleanNote = (day.note ?? '').trim().slice(0, 400);

    const nextPlan = { ...current.studyPlan };
    if (cleanTopicIds.length === 0 && cleanNote.length === 0) {
      delete nextPlan[day.date];
    } else {
      nextPlan[day.date] = {
        date: day.date,
        topicIds: cleanTopicIds,
        completedTopicIds: cleanCompletedIds,
        ...(cleanNote ? { note: cleanNote } : {}),
      };
    }

    const updated: UserProgress = {
      ...current,
      studyPlan: nextPlan,
    };

    if (current.isCloudAccount && current.uid) {
      await persistStudyPlanDayToCloud(current.uid, {
        date: day.date,
        topicIds: cleanTopicIds,
        completedTopicIds: cleanCompletedIds,
        note: cleanNote,
      });
    } else {
      writeDemoUser(updated);
    }

    return updated;
  },

  async resetProgress(current: UserProgress): Promise<UserProgress> {
    const fresh: UserProgress = {
      ...createInitialProgress(current.email, {
        uid: current.uid,
        displayName: current.displayName,
        isCloudAccount: current.isCloudAccount,
      }),
      studyPlan: current.studyPlan,
    };

    if (current.isCloudAccount && current.uid) {
      await persistUserFieldsToCloud(current.uid, {
        streakDays: 1,
        lastActiveDate: fresh.lastActiveDate,
        completedTopics: [],
        weakTopics: [],
        solvedQuestions: {},
        studyMinutes: 0,
      });
    } else {
      writeDemoUser(fresh);
    }

    return fresh;
  },
};
