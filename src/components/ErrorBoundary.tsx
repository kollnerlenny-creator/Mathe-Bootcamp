import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Ein unerwarteter Fehler ist aufgetreten.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage =
        'Beim Laden oder Speichern deiner Lerndaten ist ein Fehler aufgetreten. Bitte lade die Seite neu.';
      try {
        const parsed = JSON.parse(this.state.errorMessage) as { error?: string };
        if (parsed?.error?.includes('Quota exceeded')) {
          friendlyMessage =
            'Das tägliche Datenbank-Kontingent wurde vorübergehend erreicht. Bitte versuche es später erneut.';
        } else if (parsed?.error?.includes('Missing or insufficient permissions')) {
          friendlyMessage =
            'Keine ausreichende Berechtigung für diese Aktion. Bitte melde dich erneut an.';
        }
      } catch {
        // Use generic friendly message
      }

      return (
        <div className="min-h-screen bg-[#F7F3EA] text-[#241E18] flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#FFFDF8] border border-[#E2D9C8] rounded-xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#FDF0EE] border border-[#F2C0BA] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-[#B93829]" />
              </div>
              <div>
                <h1 className="text-base font-semibold text-[#241E18]">
                  Verbindungsproblem aufgetreten
                </h1>
                <p className="text-xs text-[#5B5146]">ABI27 · Mathe-LK</p>
              </div>
            </div>

            <p className="text-xs text-[#5B5146] leading-relaxed">{friendlyMessage}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#B85021] hover:bg-[#9C4118] text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Seite neu laden</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
