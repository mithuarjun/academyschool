import {
  AlertCircle,
  BookText,
  Clock,
  LayoutDashboard,
  Settings,
  Upload,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AppTab } from '../types/exam';
import { InstallAppButton } from './InstallAppButton';

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  mistakeCount: number;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'notes', label: 'Notes', icon: BookText },
  { id: 'import', label: 'Import & AI', icon: Upload },
  { id: 'mistakes', label: 'Mistakes', icon: AlertCircle },
  { id: 'history', label: 'History', icon: Clock },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Navbar({ activeTab, onTabChange, mistakeCount }: NavbarProps) {
  const [online, setOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return (
    <>
      <header className="safe-top sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onTabChange('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src="/logo.png"
              alt="Academy School logo"
              className="h-10 w-10 rounded-xl bg-white object-contain p-0.5 shadow-sm ring-1 ring-slate-200"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-slate-900">
                  Academy School
                </span>
                <span className="hidden rounded-md bg-orange-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-700 sm:inline-block">
                  BPSC Prep
                </span>
              </div>
              <p className="text-[11px] text-slate-500">BPSC TRE CS &amp; GK/GS • Offline</p>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onTabChange(id)}
                  className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  {id === 'mistakes' && mistakeCount > 0 && (
                    <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1.5 text-[11px] font-semibold text-white">
                      {mistakeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Install + Offline status pill */}
          <div className="flex items-center gap-2">
            <InstallAppButton />
            <div
              className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex ${
                online
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-amber-200 bg-amber-50 text-amber-700'
              }`}
              title={
                online
                  ? 'Online — Gemini AI MCQ generation available. All study data stays local.'
                  : 'Offline mode — Study, Exam, Mistakes Review, and JSON imports work fully offline.'
              }
            >
              {online ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span>{online ? 'Local Ready' : 'Offline Mode'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab bar */}
      <nav
        className="safe-bottom fixed right-0 bottom-0 left-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-1 py-1.5 backdrop-blur md:hidden"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              className={`relative flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1 text-[10px] font-medium transition-colors ${
                isActive ? 'text-indigo-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {id === 'mistakes' && mistakeCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white">
                    {mistakeCount > 99 ? '99+' : mistakeCount}
                  </span>
                )}
              </div>
              <span>
                {label === 'Import & AI' ? 'Import' : label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
