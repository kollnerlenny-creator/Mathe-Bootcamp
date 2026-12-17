import React from 'react';
import {
  BarChart3,
  BookOpen,
  Dumbbell,
  Flame,
  LayoutDashboard,
  LogOut,
  Search,
  Terminal,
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
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: NavRoute; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'theory', label: 'Theorie-Lehrbuch', icon: BookOpen },
  { id: 'training', label: 'Trainingscenter', icon: Dumbbell },
  { id: 'analytics', label: 'Fortschritt', icon: BarChart3 },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  onNavigate,
  onOpenSearch,
  user,
  onLogout,
  mobileOpen,
  onCloseMobile,
}) => {
  const handleSelect = (route: NavRoute) => {
    onNavigate(route);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#121316] border-r border-[#222327] w-64 select-none">
      {/* Top Brand */}
      <div className="px-4 pt-5 pb-4 flex items-center justify-between border-b border-[#222327]">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <div className="w-7 h-7 rounded-md bg-[#5E6AD2]/15 border border-[#5E6AD2]/35 flex items-center justify-center shrink-0">
            <Terminal className="w-3.5 h-3.5 text-[#5E6AD2]" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-xs font-semibold tracking-tight text-[#F7F8F8] whitespace-nowrap">
              ABI27 // MATHE-LK
            </div>
            <div className="text-[11px] text-[#8A8F98] whitespace-nowrap">Sachsen Gymnasium</div>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Menü schließen"
          className="lg:hidden p-1.5 rounded-md text-[#8A8F98] hover:text-[#F7F8F8] hover:bg-[#1A1C21]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Global Search Button */}
      <div className="px-3 pt-4 pb-2">
        <button
          type="button"
          onClick={() => {
            onOpenSearch();
            onCloseMobile();
          }}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#08090A] hover:bg-[#1A1C21] border border-[#222327] text-xs text-[#8A8F98] hover:text-[#F7F8F8] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            <span>Suche...</span>
          </span>
          <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#121316] border border-[#222327] text-[#8A8F98]">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto" aria-label="Hauptnavigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#1A1C21] text-[#F7F8F8] border border-[#222327]'
                  : 'text-[#8A8F98] hover:text-[#F7F8F8] hover:bg-[#1A1C21]/60 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#5E6AD2]' : 'text-[#8A8F98]'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom User & Streak Footer */}
      <div className="p-3 border-t border-[#222327] space-y-2.5">
        <div className="px-2.5 py-2 rounded-lg bg-[#08090A] border border-[#222327] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Flame className="w-4 h-4 text-[#F2C94C] shrink-0" />
            <span className="text-xs text-[#8A8F98]">Lern-Streak</span>
          </div>
          <span className="font-mono text-xs font-medium text-[#F7F8F8] tabular-nums whitespace-nowrap">
            {user.streakDays} {user.streakDays === 1 ? 'Tag' : 'Tage'}
          </span>
        </div>

        <div className="px-1 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] text-[#8A8F98]">Angemeldet</div>
            <div className="text-xs text-[#F7F8F8] font-medium truncate" title={user.email}>
              {user.email}
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Abmelden"
            className="p-2 rounded-lg text-[#8A8F98] hover:text-[#EB5757] hover:bg-[#1A1C21] border border-transparent hover:border-[#222327] transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-64">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
};
