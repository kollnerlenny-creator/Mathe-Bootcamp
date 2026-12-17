import { AuthResult, Category, SolvedQuestionRecord, UserProgress } from '../types';

/**
 * Auth & Persistence Service (`localStorage`-backed).
 *
 * Architektonische Trennung:
 * Alle Lese-/Schreiboperationen für Authentifizierung und Lernstand laufen
 * ausschließlich über dieses Modul. Für eine spätere Anbindung an
 * Firebase (`firebase/auth` + `firebase/firestore`) oder Supabase
 * (`@supabase/supabase-js`) müssen lediglich die Methoden in diesem
 * Service durch asynchrone SDK-Aufrufe ersetzt werden.
 */

const STORAGE_USERS_KEY = 'abi27_mathe_lk_users_v1';
const STORAGE_CREDENTIALS_KEY = 'abi27_mathe_lk_credentials_v1';
const STORAGE_SESSION_KEY = 'abi27_mathe_lk_session_email_v1';

const DEMO_EMAIL = 'demo@gymnasium-sachsen.de';

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayIsoDate(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function createInitialProgress(email: string): UserProgress {
  return {
    email: email.trim().toLowerCase(),
    streakDays: 1,
    lastActiveDate: getTodayIsoDate(),
    completedTopics: [],
    weakTopics: [],
    solvedQuestions: {},
    studyMinutes: 0,
  };
}

function createDemoProgress(): UserProgress {
  return {
    email: DEMO_EMAIL,
    startTrack: 'analysis',
    streakDays: 4,
    lastActiveDate: getTodayIsoDate(),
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
  };
}

function syncStreak(progress: UserProgress): UserProgress {
  const today = getTodayIsoDate();
  const yesterday = getYesterdayIsoDate();

  if (progress.lastActiveDate === today) {
    return {
      ...progress,
      streakDays: Math.max(1, progress.streakDays),
    };
  }

  if (progress.lastActiveDate === yesterday) {
    return {
      ...progress,
      streakDays: Math.max(1, progress.streakDays + 1),
      lastActiveDate: today,
    };
  }

  return {
    ...progress,
    streakDays: 1,
    lastActiveDate: today,
  };
}

export const authService = {
  getSessionEmail(): string | null {
    return localStorage.getItem(STORAGE_SESSION_KEY);
  },

  getCurrentUser(): UserProgress | null {
    const email = this.getSessionEmail();
    if (!email) return null;
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const existing = users[email];
    if (!existing) return null;
    const updated = syncStreak(existing);
    if (
      updated.lastActiveDate !== existing.lastActiveDate ||
      updated.streakDays !== existing.streakDays
    ) {
      users[email] = updated;
      writeJson(STORAGE_USERS_KEY, users);
    }
    return updated;
  },

  /**
   * Anmeldung mit E-Mail und Passwort.
   * Firebase-Migration: signInWithEmailAndPassword(auth, email, password)
   * Supabase-Migration: supabase.auth.signInWithPassword({ email, password })
   */
  login(email: string, password: string): AuthResult {
    const normalizedEmail = email.trim().toLowerCase();

    if (!isValidEmail(normalizedEmail)) {
      return { ok: false, error: 'Bitte gib eine gültige E-Mail-Adresse ein.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Das Passwort muss mindestens 6 Zeichen lang sein.' };
    }

    const credentials = readJson<Record<string, string>>(STORAGE_CREDENTIALS_KEY, {});
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});

    const storedPassword = credentials[normalizedEmail];
    if (!storedPassword) {
      return {
        ok: false,
        error: 'Kein Konto für diese E-Mail gefunden. Bitte zuerst registrieren.',
      };
    }

    if (storedPassword !== password) {
      return { ok: false, error: 'Das eingegebene Passwort ist nicht korrekt.' };
    }

    const rawProgress = users[normalizedEmail] ?? createInitialProgress(normalizedEmail);
    const synced = syncStreak(rawProgress);
    users[normalizedEmail] = synced;

    writeJson(STORAGE_USERS_KEY, users);
    localStorage.setItem(STORAGE_SESSION_KEY, normalizedEmail);

    return { ok: true, user: synced };
  },

  /**
   * Registrierung eines neuen Profils im localStorage.
   * Firebase-Migration: createUserWithEmailAndPassword(auth, email, password) + setDoc(...)
   * Supabase-Migration: supabase.auth.signUp({ email, password })
   */
  register(email: string, password: string): AuthResult {
    const normalizedEmail = email.trim().toLowerCase();

    if (!isValidEmail(normalizedEmail)) {
      return { ok: false, error: 'Bitte gib eine gültige E-Mail-Adresse ein.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Das Passwort muss mindestens 6 Zeichen lang sein.' };
    }

    const credentials = readJson<Record<string, string>>(STORAGE_CREDENTIALS_KEY, {});
    if (credentials[normalizedEmail]) {
      return {
        ok: false,
        error: 'Für diese E-Mail existiert bereits ein Konto. Bitte melde dich an.',
      };
    }

    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const freshProgress = createInitialProgress(normalizedEmail);

    credentials[normalizedEmail] = password;
    users[normalizedEmail] = freshProgress;

    writeJson(STORAGE_CREDENTIALS_KEY, credentials);
    writeJson(STORAGE_USERS_KEY, users);
    localStorage.setItem(STORAGE_SESSION_KEY, normalizedEmail);

    return { ok: true, user: freshProgress };
  },

  loginDemo(): AuthResult {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const existing = users[DEMO_EMAIL];
    const profile = existing ? syncStreak(existing) : createDemoProgress();

    users[DEMO_EMAIL] = profile;
    writeJson(STORAGE_USERS_KEY, users);
    localStorage.setItem(STORAGE_SESSION_KEY, DEMO_EMAIL);

    return { ok: true, user: profile };
  },

  /**
   * Abmeldung.
   * Firebase-Migration: signOut(auth)
   * Supabase-Migration: supabase.auth.signOut()
   */
  logout(): void {
    localStorage.removeItem(STORAGE_SESSION_KEY);
  },

  saveUserProgress(progress: UserProgress): UserProgress {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const synced = syncStreak(progress);
    users[synced.email] = synced;
    writeJson(STORAGE_USERS_KEY, users);
    return synced;
  },

  toggleTopicCompleted(email: string, topicId: string): UserProgress | null {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const current = users[email];
    if (!current) return null;

    const isCompleted = current.completedTopics.includes(topicId);
    const completedTopics = isCompleted
      ? current.completedTopics.filter((id) => id !== topicId)
      : [...current.completedTopics, topicId];

    // Wenn ein Thema gemeistert wurde, optional aus Schwachstellen entfernen
    const weakTopics = !isCompleted
      ? current.weakTopics.filter((id) => id !== topicId)
      : current.weakTopics;

    const updated = syncStreak({
      ...current,
      completedTopics,
      weakTopics,
    });

    users[email] = updated;
    writeJson(STORAGE_USERS_KEY, users);
    return updated;
  },

  toggleTopicWeak(email: string, topicId: string): UserProgress | null {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const current = users[email];
    if (!current) return null;

    const isWeak = current.weakTopics.includes(topicId);
    const weakTopics = isWeak
      ? current.weakTopics.filter((id) => id !== topicId)
      : [...current.weakTopics, topicId];

    const updated = syncStreak({
      ...current,
      weakTopics,
    });

    users[email] = updated;
    writeJson(STORAGE_USERS_KEY, users);
    return updated;
  },

  saveQuestionAttempt(
    email: string,
    questionId: string,
    record: SolvedQuestionRecord,
    relatedTopicId?: string
  ): UserProgress | null {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const current = users[email];
    if (!current) return null;

    let weakTopics = [...current.weakTopics];
    if (relatedTopicId) {
      if ((!record.correct || record.confidence === 'schwer') && !weakTopics.includes(relatedTopicId)) {
        weakTopics.push(relatedTopicId);
      }
    }

    const updated = syncStreak({
      ...current,
      solvedQuestions: {
        ...current.solvedQuestions,
        [questionId]: record,
      },
      weakTopics,
      studyMinutes: current.studyMinutes + 4,
    });

    users[email] = updated;
    writeJson(STORAGE_USERS_KEY, users);
    return updated;
  },

  addStudyMinutes(email: string, minutes: number): UserProgress | null {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const current = users[email];
    if (!current) return null;

    const updated = syncStreak({
      ...current,
      studyMinutes: current.studyMinutes + minutes,
    });
    users[email] = updated;
    writeJson(STORAGE_USERS_KEY, users);
    return updated;
  },

  setStartTrack(email: string, category: Category): UserProgress | null {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const current = users[email];
    if (!current) return null;

    const updated = syncStreak({
      ...current,
      startTrack: category,
    });
    users[email] = updated;
    writeJson(STORAGE_USERS_KEY, users);
    return updated;
  },

  resetProgress(email: string): UserProgress {
    const users = readJson<Record<string, UserProgress>>(STORAGE_USERS_KEY, {});
    const fresh = createInitialProgress(email);
    users[email] = fresh;
    writeJson(STORAGE_USERS_KEY, users);
    return fresh;
  },
};
