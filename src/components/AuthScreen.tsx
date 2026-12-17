import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Cloud,
  Eye,
  EyeOff,
  Laptop,
  Loader2,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { authService } from '../services/authService';
import { UserProgress } from '../types';

interface AuthScreenProps {
  onAuthenticated: (user: UserProgress) => void;
}

type AuthMode = 'login' | 'register';

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingReset, setLoadingReset] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const busy = loadingEmail || loadingGoogle || loadingReset;

  const handleModeSwitch = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
    setInfoMessage(null);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setInfoMessage(null);
    setLoadingEmail(true);

    const result =
      mode === 'login'
        ? await authService.loginWithEmail(email, password)
        : await authService.registerWithEmail(email, password, displayName);

    setLoadingEmail(false);

    if (!result.ok || !result.user) {
      setError(result.error ?? 'Anmeldung fehlgeschlagen.');
      return;
    }
    onAuthenticated(result.user);
  };

  const handlePasswordReset = async () => {
    if (busy) return;
    setError(null);
    setInfoMessage(null);
    setLoadingReset(true);

    const result = await authService.sendPasswordReset(email);
    setLoadingReset(false);

    if (!result.ok) {
      setError(result.error ?? 'Zurücksetzen fehlgeschlagen.');
      return;
    }
    setInfoMessage(
      result.message ??
        'Falls ein E-Mail-Konto existiert, wurde ein Link zum Zurücksetzen gesendet.'
    );
  };

  const handleGoogleLogin = async () => {
    if (busy) return;
    setError(null);
    setInfoMessage(null);
    setLoadingGoogle(true);

    const result = await authService.loginWithGoogle();
    setLoadingGoogle(false);

    if (!result.ok || !result.user) {
      setError(result.error ?? 'Anmeldung fehlgeschlagen.');
      return;
    }
    onAuthenticated(result.user);
  };

  const handleDemoLogin = () => {
    if (busy) return;
    setError(null);
    setInfoMessage(null);
    const result = authService.loginDemo();
    if (result.ok && result.user) {
      onAuthenticated(result.user);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#241E18] flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-[450px] animate-view-enter">
        {/* Brand Header */}
        <div className="mb-7 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] mb-4 shadow-2xs">
            <BookOpen className="w-4 h-4 text-[#B85021]" />
            <span className="text-xs font-semibold tracking-tight text-[#241E18]">
              ABI27 · Mathe-LK
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#241E18] mb-2">
            Sachsen Gymnasium · Abitur 2027
          </h1>
          <p className="text-sm text-[#5B5146] leading-relaxed">
            Theorie-Lehrbuch, persönlicher Monatskalender-Lernplan, Teil A &amp; B Training und geräteübergreifende Cloud-Speicherung.
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-6 shadow-xs space-y-5 overflow-hidden">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B85021]">
              <Cloud className="w-4 h-4 shrink-0" />
              <span>Browser- &amp; geräteübergreifendes Konto</span>
            </div>
            <p className="text-xs text-[#5B5146] leading-relaxed">
              Melde dich per E-Mail &amp; Passwort oder mit Google an, damit Lernstand, Streak und dein Monatskalender-Lernplan überall synchron bleiben.
            </p>
          </div>

          {/* Login / Register Mode Switch */}
          <div
            role="tablist"
            aria-label="Anmeldeart wählen"
            className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#ECE4D6] border border-[#E2D9C8]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => handleModeSwitch('login')}
              className={`py-1.5 px-3 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                  : 'text-[#5B5146] hover:text-[#241E18]'
              }`}
            >
              Anmelden
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => handleModeSwitch('register')}
              className={`py-1.5 px-3 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#FFFDF8] text-[#241E18] shadow-2xs'
                  : 'text-[#5B5146] hover:text-[#241E18]'
              }`}
            >
              Registrieren
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="flex flex-col gap-2 p-3 rounded-lg bg-[#FDF0EE] border border-[#F2C0BA] text-xs text-[#B93829] animate-slide-down"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
              {typeof window !== 'undefined' && window.self !== window.top && (
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start ml-6 font-medium underline underline-offset-2 text-[#9C4118] hover:text-[#241E18]"
                >
                  App direkt in neuem Tab öffnen →
                </a>
              )}
            </div>
          )}

          {infoMessage && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 rounded-lg bg-[#EEF7F1] border border-[#BFE0CA] text-xs text-[#26734D] animate-slide-down"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{infoMessage}</span>
            </div>
          )}

          {/* Email & Password Form */}
          <form
            key={mode}
            onSubmit={(e) => void handleEmailSubmit(e)}
            className={`space-y-3.5 ${
              mode === 'register' ? 'animate-slide-right' : 'animate-slide-left'
            }`}
          >
            {mode === 'register' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-display-name"
                  className="block text-xs font-medium text-[#241E18]"
                >
                  Name <span className="text-[#837769] font-normal">(optional)</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#837769] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-display-name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="z. B. Max Mustermann"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] focus:border-[#B85021] focus:outline-none text-sm text-[#241E18] placeholder:text-[#A49787] transition-colors"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="auth-email" className="block text-xs font-medium text-[#241E18]">
                E-Mail-Adresse
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#837769] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={200}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@beispiel.de"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] focus:border-[#B85021] focus:outline-none text-sm text-[#241E18] placeholder:text-[#A49787] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="auth-password" className="block text-xs font-medium text-[#241E18]">
                  Passwort
                </label>
                {mode === 'login' ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handlePasswordReset()}
                    className="text-[11px] font-medium text-[#B85021] hover:text-[#9C4118] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {loadingReset ? 'Wird gesendet...' : 'Passwort vergessen?'}
                  </button>
                ) : (
                  <span className="text-[11px] text-[#837769]">Mind. 6 Zeichen</span>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#837769] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] focus:border-[#B85021] focus:outline-none text-sm text-[#241E18] placeholder:text-[#A49787] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#837769] hover:text-[#241E18] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#B85021] hover:bg-[#9C4118] disabled:opacity-60 text-sm font-medium text-[#FFFDF8] transition-all duration-150 active:scale-[0.985] cursor-pointer"
            >
              {loadingEmail && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {loadingEmail
                  ? mode === 'login'
                    ? 'Anmeldung läuft...'
                    : 'Konto wird erstellt...'
                  : mode === 'login'
                    ? 'Mit E-Mail anmelden'
                    : 'E-Mail-Konto erstellen'}
              </span>
              {!loadingEmail && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {/* Divider */}
          <div className="relative py-0.5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2D9C8]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#FFFDF8] px-2.5 text-[#837769]">oder</span>
            </div>
          </div>

          {/* Google Sign-In Button */}
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleGoogleLogin()}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg bg-[#FFFDF8] hover:bg-[#F3EDE2] border border-[#D4C7B2] disabled:opacity-60 text-sm font-medium text-[#241E18] transition-all duration-150 active:scale-[0.985] cursor-pointer"
          >
            {loadingGoogle ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#B85021]" />
            ) : (
              <svg className="w-4 h-4 shrink-0 text-[#B85021]" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.17v2.98h5.27c-.23 1.25-.92 2.31-1.97 3.01v2.5h3.18c1.86-1.71 2.93-4.24 2.93-7.21 0-.43-.04-.86-.24-1.28Z"
                />
                <path
                  fill="currentColor"
                  d="M12.18 22c2.67 0 4.91-.88 6.55-2.41l-3.18-2.5c-.88.6-2.02.96-3.37.96-2.59 0-4.79-1.75-5.58-4.1H3.32v2.57A9.85 9.85 0 0 0 12.18 22Z"
                />
                <path
                  fill="currentColor"
                  d="M6.6 13.95a5.9 5.9 0 0 1 0-3.9V7.48H3.32a9.85 9.85 0 0 0 0 9.04l3.28-2.57Z"
                />
                <path
                  fill="currentColor"
                  d="M12.18 5.95c1.45 0 2.75.5 3.78 1.48l2.83-2.83C17.08 2.99 14.84 2 12.18 2A9.85 9.85 0 0 0 3.32 7.48l3.28 2.57c.79-2.35 2.99-4.1 5.58-4.1Z"
                />
              </svg>
            )}
            <span>
              {loadingGoogle ? 'Google-Anmeldung läuft...' : 'Mit Google-Konto anmelden'}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5 pt-0.5 text-[11px] text-[#5B5146]">
            <div className="p-2.5 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] flex items-center gap-2">
              <Cloud className="w-3.5 h-3.5 text-[#26734D] shrink-0" />
              <span>Cloud-Sync aktiv</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F3EDE2] border border-[#E2D9C8] flex items-center gap-2">
              <CalendarDays className="w-3.5 h-3.5 text-[#B85021] shrink-0" />
              <span>Kalender-Lernplan</span>
            </div>
          </div>

          {/* Divider */}
          <div className="relative py-0.5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2D9C8]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#FFFDF8] px-2.5 text-[#837769]">oder ohne Konto ansehen</span>
            </div>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={handleDemoLogin}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] disabled:opacity-60 text-xs font-medium text-[#241E18] transition-all duration-150 active:scale-[0.985] cursor-pointer"
          >
            <Laptop className="w-3.5 h-3.5 text-[#5B5146]" />
            <span>Als Gast lokal testen (nur dieser Browser)</span>
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-[#837769]">
          Cloud-Konten speichern Lernstand und Monatsplan sicher in deinem persönlichen Bereich.
        </p>
      </div>
    </div>
  );
};
