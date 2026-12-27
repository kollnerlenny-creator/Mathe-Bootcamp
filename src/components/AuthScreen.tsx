import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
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
import { getMandatoryStepCount, PFLICHT_LERNBEREICHE } from '../data/bootcamp';
import { QUESTIONS } from '../data/questions';
import { getDaysUntilAbitur2027 } from '../utils/formatters';
import { MathBlock } from './MathText';

interface AuthScreenProps {
  onAuthenticated: (user: UserProgress) => void;
}

type AuthMode = 'login' | 'register';
type FormulaTab = 'analysis' | 'geometrie' | 'stochastik';

const FORMULA_PREVIEW: Record<FormulaTab, { label: string; latex: string }> = {
  analysis: {
    label: 'Analysis',
    latex: "f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0+h)-f(x_0)}{h} \\quad\\cdot\\quad \\int_a^b f(x)\\,dx = F(b) - F(a)",
  },
  geometrie: {
    label: 'Geometrie',
    latex: '\\cos(\\varphi) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}',
  },
  stochastik: {
    label: 'Stochastik',
    latex:
      '\\varphi_{\\mu;\\sigma}(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}',
  },
};

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [formulaTab, setFormulaTab] = useState<FormulaTab>('analysis');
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
  const daysLeft = getDaysUntilAbitur2027();
  const lbCount = PFLICHT_LERNBEREICHE.length;
  const stepCount = getMandatoryStepCount();
  const questionCount = QUESTIONS.length;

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
    <div className="relative min-h-screen w-full overflow-hidden bg-[#14110E] text-[#F4EDE0] flex flex-col justify-between">
      {/* Full-screen obsidian math drafting backdrop */}
      <img
        src="/src/assets/images/math_editorial_backdrop_1798370991700.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 w-full h-full object-cover scale-110 opacity-50"
      />
      <div className="pointer-events-none fixed inset-0 math-drafting-grid opacity-80" />
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(20,17,14,0.28) 0%, rgba(17,14,11,0.72) 62%, rgba(13,10,8,0.96) 100%)',
        }}
      />

      {/* Minimal full-width top bar (unboxed, zero pills) */}
      <header className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between gap-4 px-6 sm:px-10 pt-6 pb-3">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <span className="font-mono-math text-xs tracking-[0.14em] uppercase text-[#E9A37F]">
            ABI27
          </span>
          <span className="text-[#F4EDE0]/28" aria-hidden="true">
            ·
          </span>
          <span className="text-xs font-medium tracking-wide text-[#F4EDE0]/90">
            Mathe-LK Sachsen
          </span>
        </div>
        <div className="font-mono-math text-xs text-[#CFC5B6] tabular-nums whitespace-nowrap shrink-0">
          {daysLeft > 0 ? `Noch ${daysLeft} Tage bis 04.05.2027` : 'Abitur 2027'}
        </div>
      </header>

      {/* Single centered obsidian layout */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 sm:px-6 py-8 animate-view-enter">
        <div className="w-full max-w-[460px] flex flex-col items-center gap-6">
          {/* Headline & live formula accent */}
          <div className="text-center space-y-2.5 w-full">
            <h1
              className="font-display-editorial text-3xl sm:text-[38px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#FAF5EB]"
              style={{ textWrap: 'balance' }}
            >
              Mathematik auf Prüfungsniveau.
            </h1>
            <p className="text-sm text-[#CFC5B6] leading-relaxed max-w-[42ch] mx-auto">
              Geführtes Bootcamp durch alle {lbCount} Pflichtbereiche des sächsischen Leistungskurses.
            </p>
          </div>

          {/* Auth Card — dark translucent glass over the full-bleed geometry */}
          <div className="w-full bg-[#191512]/84 backdrop-blur-xl border border-[#F4EDE0]/14 rounded-2xl p-6 sm:p-7 shadow-[0_28px_90px_-24px_rgba(0,0,0,0.88)] space-y-5">
            {/* Underline mode switcher (zero pills) */}
            <div
              role="tablist"
              aria-label="Anmeldeart wählen"
              className="grid grid-cols-2 border-b border-[#F4EDE0]/14"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => handleModeSwitch('login')}
                className={`relative pb-3 text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  mode === 'login'
                    ? 'text-[#FAF5EB]'
                    : 'text-[#9F9384] hover:text-[#F4EDE0]'
                }`}
              >
                Anmelden
                {mode === 'login' && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#E07845]"
                  />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => handleModeSwitch('register')}
                className={`relative pb-3 text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  mode === 'register'
                    ? 'text-[#FAF5EB]'
                    : 'text-[#9F9384] hover:text-[#F4EDE0]'
                }`}
              >
                Registrieren
                {mode === 'register' && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#E07845]"
                  />
                )}
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="flex flex-col gap-2 p-3.5 rounded-lg bg-[#3A1614]/88 border border-[#E06C5E]/35 text-xs text-[#F6B8B0] animate-slide-down"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#F08A7D]" />
                  <span>{error}</span>
                </div>
                {typeof window !== 'undefined' && window.self !== window.top && (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start ml-6 font-medium underline underline-offset-2 text-[#F3B091] hover:text-[#FAF5EB]"
                  >
                    App direkt in neuem Tab öffnen →
                  </a>
                )}
              </div>
            )}

            {infoMessage && (
              <div
                role="status"
                className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#132B20]/88 border border-[#59B98A]/35 text-xs text-[#AEE4C7] animate-slide-down"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#6ED29E]" />
                <span>{infoMessage}</span>
              </div>
            )}

            {/* Email & Password Form */}
            <form
              key={mode}
              onSubmit={(e) => void handleEmailSubmit(e)}
              style={{ colorScheme: 'dark' }}
              className={`space-y-4 ${
                mode === 'register' ? 'animate-slide-right' : 'animate-slide-left'
              }`}
            >
              {mode === 'register' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-display-name"
                    className="block text-xs font-medium text-[#E9E0D2]"
                  >
                    Name <span className="text-[#9F9384] font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#9F9384] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-display-name"
                      type="text"
                      autoComplete="name"
                      maxLength={120}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="z. B. Max Mustermann"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#120F0C]/90 border border-[#F4EDE0]/16 focus:border-[#E07845] focus:ring-2 focus:ring-[#E07845]/25 focus:outline-none text-sm text-[#FAF5EB] placeholder:text-[#7D7265] transition-colors"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="auth-email" className="block text-xs font-medium text-[#E9E0D2]">
                  E-Mail-Adresse
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9F9384] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={200}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@beispiel.de"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#120F0C]/90 border border-[#F4EDE0]/16 focus:border-[#E07845] focus:ring-2 focus:ring-[#E07845]/25 focus:outline-none text-sm text-[#FAF5EB] placeholder:text-[#7D7265] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="auth-password" className="block text-xs font-medium text-[#E9E0D2]">
                    Passwort
                  </label>
                  {mode === 'login' ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handlePasswordReset()}
                      className="text-xs font-medium text-[#E9A37F] hover:text-[#F5C5AC] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {loadingReset ? 'Wird gesendet...' : 'Passwort vergessen?'}
                    </button>
                  ) : (
                    <span className="text-xs text-[#9F9384]">Mind. 6 Zeichen</span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#9F9384] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-2.5 rounded-lg bg-[#120F0C]/90 border border-[#F4EDE0]/16 focus:border-[#E07845] focus:ring-2 focus:ring-[#E07845]/25 focus:outline-none text-sm text-[#FAF5EB] placeholder:text-[#7D7265] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#9F9384] hover:text-[#FAF5EB] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#C45826] hover:bg-[#D66632] disabled:opacity-60 text-sm font-medium text-[#FAF5EB] transition-all duration-150 active:scale-[0.99] cursor-pointer mt-1"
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
            <div className="flex items-center gap-3 text-xs text-[#9F9384]">
              <div className="flex-1 h-px bg-[#F4EDE0]/12" />
              <span>oder</span>
              <div className="flex-1 h-px bg-[#F4EDE0]/12" />
            </div>

            {/* Secondary sign-in buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleGoogleLogin()}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg bg-[#F4EDE0]/8 hover:bg-[#F4EDE0]/14 border border-[#F4EDE0]/18 disabled:opacity-60 text-sm font-medium text-[#FAF5EB] transition-all duration-150 active:scale-[0.99] cursor-pointer"
              >
                {loadingGoogle ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#E9A37F]" />
                ) : (
                  <svg
                    className="w-4 h-4 shrink-0 text-[#E9A37F]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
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
                  {loadingGoogle ? 'Google-Anmeldung läuft...' : 'Mit Google fortfahren'}
                </span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={handleDemoLogin}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-transparent hover:bg-[#F4EDE0]/8 border border-transparent hover:border-[#F4EDE0]/12 disabled:opacity-60 text-xs font-medium text-[#C8BCAE] hover:text-[#FAF5EB] transition-all duration-150 cursor-pointer"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Als Gast lokal testen (nur dieser Browser)</span>
              </button>
            </div>
          </div>

          {/* Subtle interactive KaTeX formula switcher below the card */}
          <div className="w-full text-center space-y-2 pt-1">
            <div
              role="tablist"
              aria-label="Formelbereich anzeigen"
              className="inline-flex items-center gap-5 text-[11px] font-mono-math uppercase tracking-[0.12em]"
            >
              {(['analysis', 'geometrie', 'stochastik'] as FormulaTab[]).map((tab) => {
                const active = formulaTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFormulaTab(tab)}
                    className={`pb-1 border-b transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-[#E9A37F] border-[#E07845]'
                        : 'text-[#9F9384] border-transparent hover:text-[#E9E0D2]'
                    }`}
                  >
                    {FORMULA_PREVIEW[tab].label}
                  </button>
                );
              })}
            </div>
            <div className="katex-on-dark text-xs sm:text-sm min-h-[2.6rem] flex items-center justify-center opacity-90">
              <MathBlock latex={FORMULA_PREVIEW[formulaTab].latex} />
            </div>
          </div>
        </div>
      </main>

      {/* Quiet bottom metadata line */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-6 pb-6 text-xs text-[#9F9384] font-mono-math tabular-nums">
        <span>{lbCount} Lernbereiche</span>
        <span className="text-[#F4EDE0]/20" aria-hidden="true">
          ·
        </span>
        <span>{stepCount} Unterthemen</span>
        <span className="text-[#F4EDE0]/20" aria-hidden="true">
          ·
        </span>
        <span>{questionCount} Teil A &amp; B Übungen</span>
      </footer>
    </div>
  );
};
