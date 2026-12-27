import React from 'react';
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Cloud,
  Compass,
  Dumbbell,
  Flame,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { NavRoute, UserProgress } from '../types';

interface SidebarProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
  onOpenSearch: () => void;
  user: UserProgress;
  onLogout: () => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS: {
  id: NavRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'bootcamp', label: 'Bootcamp', icon: Compass },
  { id: 'dashboard', label: 'Übersicht', icon: LayoutDashboard },
  { id: 'theory', label: 'Theorie', icon: BookOpen },
  { id: 'plan', label: 'Lernplan', icon: CalendarDays },
  { id: 'training', label: 'Training', icon: Dumbbell },
  { id: 'analytics', label: 'Fortschritt', icon: BarChart3 },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  onNavigate,
  onOpenSearch,
  user,
  onLogout,
  mobileOpen,
  onToggleMobile,
  onCloseMobile,
}) => {
  const handleSelect = (route: NavRoute) => {
    onNavigate(route);
    onCloseMobile();
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FFFDF8]/95 backdrop-blur-xs border-b border-[#E2D9C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 group"
        >
          <div className="w-7 h-7 rounded-lg bg-[#FDF1E9] border border-[#F0C9B5] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <GraduationCap className="w-4 h-4 text-[#B85021]" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-[#241E18] whitespace-nowrap">
            ABI27 · Mathe-LK
          </span>
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Hauptnavigation"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#FDF1E9] text-[#B85021] font-semibold border border-[#F0C9B5]/80'
                    : 'text-[#5B5146] hover:text-[#241E18] hover:bg-[#EFE8DA] border border-transparent'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#B85021]' : 'text-[#837769]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search + Account Utilities */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenSearch();
              onCloseMobile();
            }}
            aria-label="Schnellsuche öffnen"
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-xs text-[#5B5146] hover:text-[#241E18] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#837769]" />
            <span className="hidden sm:inline">Suche</span>
            <kbd className="hidden lg:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#FFFDF8] border border-[#E2D9C8] text-[#837769]">
              ⌘K
            </kbd>
          </button>

          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FDF5E6] border border-[#F2D69B] text-xs font-medium text-[#8A4F09] tabular-nums whitespace-nowrap"
            title={`Aktueller Lern-Streak von ${user.email}`}
          >
            <Flame className="w-3.5 h-3.5 text-[#B4690E] shrink-0" />
            <span>{user.streakDays}d</span>
          </div>

          {user.isCloudAccount ? (
            <div
              className="hidden xl:inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-[#EEF7F1] border border-[#B8DFC7] text-[11px] font-medium text-[#26734D] whitespace-nowrap"
              title={`Cloud-Sync aktiv (${user.email})`}
            >
              <Cloud className="w-3.5 h-3.5 shrink-0" />
              <span>Cloud</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onLogout}
              title="Mit Google-Konto anmelden, um über alle Browser zu synchronisieren"
              className="hidden xl:inline-flex items-center px-2 py-1.5 rounded-lg bg-[#F3EDE2] hover:bg-[#EFE8DA] border border-[#E2D9C8] text-[11px] font-medium text-[#5B5146] hover:text-[#241E18] whitespace-nowrap cursor-pointer"
            >
              Lokal · Konto wechseln
            </button>
          )}

          <button
            type="button"
            onClick={onLogout}
            title={`Abmelden (${user.email})`}
            aria-label="Abmelden"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#837769] hover:text-[#B93829] hover:bg-[#FDF0EE] border border-transparent hover:border-[#F2C0BA] transition-colors whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Abmelden</span>
          </button>

          <button
            type="button"
            onClick={onToggleMobile}
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileOpen}
            className="md:hidden p-1.5 rounded-lg text-[#5B5146] hover:text-[#241E18] hover:bg-[#EFE8DA] border border-[#E2D9C8] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2D9C8] bg-[#FFFDF8] px-4 py-3 space-y-1.5 shadow-sm animate-slide-down">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FDF1E9] text-[#B85021] font-semibold'
                    : 'text-[#5B5146] hover:text-[#241E18] hover:bg-[#EFE8DA]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#B85021]' : 'text-[#837769]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t border-[#E2D9C8] flex items-center justify-between gap-2 px-1">
            <div className="text-xs text-[#837769] truncate">
              {user.isCloudAccount ? `Cloud: ${user.email}` : `Lokal: ${user.email}`}
            </div>
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onLogout();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#B93829] bg-[#FDF0EE] border border-[#F2C0BA] shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Abmelden</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
