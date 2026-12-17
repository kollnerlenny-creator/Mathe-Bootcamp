import React, { useState } from 'react';
import { ArrowRight, AlertCircle, Lock, Mail, Sparkles, Terminal } from 'lucide-react';
import { authService } from '../services/authService';
import { UserProgress } from '../types';

interface AuthScreenProps {
  onAuthenticated: (user: UserProgress) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);

    const result =
      mode === 'login'
        ? authService.login(email, password)
        : authService.register(email, password);

    if (!result.ok || !result.user) {
      setError(result.error ?? 'Anmeldung fehlgeschlagen.');
      return;
    }

    onAuthenticated(result.user);
  };

  const handleDemoLogin = () => {
    setError(null);
    setStatusMessage('Demo-Profil wird geladen...');
    const result = authService.loginDemo();
    if (result.ok && result.user) {
      onAuthenticated(result.user);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F7F8F8] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px]">
        {/* Brand Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-[#121316] border border-[#222327] mb-5">
            <Terminal className="w-4 h-4 text-[#5E6AD2]" />
            <span className="font-mono text-xs font-medium tracking-wider text-[#F7F8F8]">
              ABI27 // MATHE-LK
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#F7F8F8] mb-2">
            Sachsen Gymnasium · Abitur 2027
          </h1>
          <p className="text-sm text-[#8A8F98] leading-relaxed">
            Strukturiertes Theorie-Lehrbuch, Teil A & B Trainingscenter und persönliches Lernstands-Tracking.
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-[#121316] border border-[#222327] rounded-xl p-6">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#08090A] border border-[#222327] rounded-lg mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
                setStatusMessage(null);
              }}
              className={`py-2 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                  : 'text-[#8A8F98] hover:text-[#F7F8F8]'
              }`}
            >
              Anmelden
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
                setStatusMessage(null);
              }}
              className={`py-2 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'register'
                  ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                  : 'text-[#8A8F98] hover:text-[#F7F8F8]'
              }`}
            >
              Registrieren
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium text-[#8A8F98] mb-1.5">
                E-Mail-Adresse
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8A8F98] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="schueler@gymnasium-sachsen.de"
                  className="w-full bg-[#08090A] border border-[#222327] focus:border-[#5E6AD2] focus:outline-none rounded-lg pl-9 pr-3 py-2.5 text-sm text-[#F7F8F8] placeholder:text-[#4A4C52] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-medium text-[#8A8F98] mb-1.5">
                Passwort <span className="text-[#4A4C52] font-mono">(min. 6 Zeichen)</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8A8F98] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-password"
                  type="password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#08090A] border border-[#222327] focus:border-[#5E6AD2] focus:outline-none rounded-lg pl-9 pr-3 py-2.5 text-sm text-[#F7F8F8] placeholder:text-[#4A4C52] transition-colors"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-lg bg-[#EB5757]/10 border border-[#EB5757]/30 text-xs text-[#EB5757]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {statusMessage && (
              <div className="p-3 rounded-lg bg-[#26B562]/10 border border-[#26B562]/30 text-xs text-[#26B562]">
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-sm font-medium text-[#F7F8F8] transition-colors cursor-pointer"
            >
              <span>{mode === 'login' ? 'Zum Lernbereich anmelden' : 'Profil erstellen & starten'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#222327]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#121316] px-2.5 text-[#8A8F98]">oder direkt testen</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#1A1C21] hover:bg-[#222327] border border-[#222327] text-xs font-medium text-[#F7F8F8] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5E6AD2]" />
            <span>Als Gast / Demo-Abiturient testen</span>
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-[#8A8F98]">
          Lernstand, gelöste Aufgaben und Streaks werden lokal im Browser gespeichert.
        </p>
      </div>
    </div>
  );
};
