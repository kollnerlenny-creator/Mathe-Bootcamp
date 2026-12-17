import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Cloud,
  Laptop,
  Loader2,
} from 'lucide-react';
import { authService } from '../services/authService';
import { UserProgress } from '../types';

interface AuthScreenProps {
  onAuthenticated: (user: UserProgress) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthenticated }) => {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setError(null);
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
    setError(null);
    const result = authService.loginDemo();
    if (result.ok && result.user) {
      onAuthenticated(result.user);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#241E18] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[440px] animate-view-enter">
        {/* Brand Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#FFFDF8] border border-[#E2D9C8] mb-5 shadow-2xs">
            <BookOpen className="w-4 h-4 text-[#B85021]" />
            <span className="font-mono text-xs font-semibold tracking-wider text-[#241E18]">
              ABI27 · MATHE-LK
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#241E18] mb-2">
            Sachsen Gymnasium · Abitur 2027
          </h1>
          <p className="text-sm text-[#5B5146] leading-relaxed">
            Theorie-Lehrbuch, persönlicher Monatskalender-Lernplan, Teil A & B Training und geräteübergreifende Cloud-Speicherung.
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-6 shadow-xs space-y-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B85021]">
              <Cloud className="w-4 h-4 shrink-0" />
              <span>Browser- & geräteübergreifendes Konto</span>
            </div>
            <p className="text-xs text-[#5B5146] leading-relaxed">
              Melde dich mit deinem Google-Konto an, damit Lernstand, Streak und dein Monatskalender-Lernplan in jedem Browser und auf jedem Gerät erhalten bleiben.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FDF0EE] border border-[#F2C0BA] text-xs text-[#B93829] animate-panel-enter"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="button"
            disabled={loadingGoogle}
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg bg-[#B85021] hover:bg-[#9C4118] disabled:opacity-60 text-sm font-medium text-[#FFFDF8] transition-all duration-150 active:scale-[0.985] cursor-pointer"
          >
            {loadingGoogle ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
            {!loadingGoogle && <ArrowRight className="w-4 h-4" />}
          </button>

          <div className="grid grid-cols-2 gap-2.5 pt-1 text-[11px] text-[#5B5146]">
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
          <div className="relative py-1">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2D9C8]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#FFFDF8] px-2.5 text-[#837769]">oder ohne Konto ansehen</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs font-medium text-[#241E18] transition-all duration-150 active:scale-[0.985] cursor-pointer"
          >
            <Laptop className="w-3.5 h-3.5 text-[#5B5146]" />
            <span>Als Gast lokal testen (nur dieser Browser)</span>
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-[#837769]">
          Cloud-Konten speichern Lernstand und Monatsplan verschlüsselt in deinem persönlichen Bereich.
        </p>
      </div>
    </div>
  );
};
