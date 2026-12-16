import {
  Award,
  Check,
  ClipboardList,
  LayoutDashboard,
  Lock,
  Monitor,
  Settings,
  Terminal,
} from 'lucide-react';
import { COMPANY_NAME, DAYS_META } from '../../data/curriculum';
import type { DayNumber, StudentProgress } from '../../types/lab';
import { BrandLogo } from '../common/BrandLogo';

export type MobileViewTab = 'pc' | 'mission';

interface TopBarProps {
  progress: StudentProgress;
  mobileTab: MobileViewTab;
  readyToVerify: boolean;
  onChangeMobileTab: (tab: MobileViewTab) => void;
  onSelectDay: (day: DayNumber) => void;
  onOpenDashboard: () => void;
  onOpenSettings: () => void;
  onOpenCertificate: () => void;
}

export function TopBar({
  progress,
  mobileTab,
  readyToVerify,
  onChangeMobileTab,
  onSelectDay,
  onOpenDashboard,
  onOpenSettings,
  onOpenCertificate,
}: TopBarProps) {
  const activeMeta =
    DAYS_META.find((d) => d.day === progress.activeDay) ?? DAYS_META[0];
  const isKali = activeMeta.osTheme === 'kali';
  const completedCount = progress.completedDays.length;
  const allSevenCompleted = completedCount === 7;

  return (
    <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur-md sticky top-0 z-30">
      {/* Row 1: Brand, OS Badge, Profile Pill & Action Buttons */}
      <div className="px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandLogo className="h-9 w-9" />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-bold tracking-tight text-white truncate">
                {COMPANY_NAME}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                  isKali
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                    : 'bg-sky-500/15 text-sky-300 border-sky-500/35'
                }`}
              >
                {isKali ? (
                  <Terminal className="w-3 h-3" />
                ) : (
                  <Monitor className="w-3 h-3" />
                )}
                EV-OS · {activeMeta.osLabel}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 truncate">
              7-Day Ethical Hacking Foundation Program · Interactive Cyber Range
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 ml-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900 px-3 py-1 text-xs">
            <span className="font-medium text-slate-200 max-w-[100px] sm:max-w-[160px] truncate">
              {progress.studentName}
            </span>
            <span className="h-3 w-px bg-slate-700" />
            <span className="font-bold text-amber-400">
              {progress.totalScore} XP
            </span>
          </div>

          <button
            type="button"
            disabled={!allSevenCompleted}
            onClick={onOpenCertificate}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              allSevenCompleted
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                : 'border border-slate-800 bg-slate-900/70 text-slate-500 cursor-not-allowed'
            }`}
            title={
              allSevenCompleted
                ? 'Certificate Edukalam!'
                : `7 labs-um mudicha Certificate unlock aagum (${completedCount}/7)`
            }
          >
            {allSevenCompleted ? (
              <Award className="w-3.5 h-3.5" />
            ) : (
              <Lock className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">
              {allSevenCompleted
                ? 'Certificate Edukalam!'
                : `Certificate (${completedCount}/7)`}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenDashboard}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 px-2.5 py-1.5 text-xs font-medium transition cursor-pointer"
            title="Student Dashboard"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 px-2.5 py-1.5 text-xs font-medium transition cursor-pointer"
            title="Settings & Backup"
          >
            <Settings className="w-3.5 h-3.5 text-slate-300" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </div>

      {/* Row 2: Free Day 1–7 Switcher Tabs */}
      <nav
        aria-label="Lab Days"
        className="px-3 sm:px-5 pb-2 flex items-center gap-1.5 overflow-x-auto custom-scrollbar"
      >
        {DAYS_META.map((d) => {
          const active = progress.activeDay === d.day;
          const completed = progress.completedDays.includes(d.day);
          const isDayKali = d.osTheme === 'kali';

          return (
            <button
              key={d.day}
              type="button"
              onClick={() => onSelectDay(d.day)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition border cursor-pointer ${
                active
                  ? isDayKali
                    ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-sm'
                    : 'bg-sky-500/20 border-sky-400/60 text-sky-100 shadow-sm'
                  : completed
                    ? 'bg-slate-900/90 border-emerald-500/35 text-emerald-300 hover:bg-slate-800'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <span className="font-bold">Day {d.day}</span>
              <span className="hidden sm:inline text-[11px] opacity-85">
                · {d.shortTitle}
              </span>
              {completed && (
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/25 text-emerald-300">
                  <Check className="w-2.5 h-2.5" />
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Row 3: Mobile (<768px) Sticky 2-Tab Toggle Bar */}
      <div className="md:hidden border-t border-slate-800/90 bg-slate-950 px-3 py-2 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChangeMobileTab('pc')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-semibold border transition cursor-pointer ${
            mobileTab === 'pc'
              ? isKali
                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                : 'bg-sky-500/20 border-sky-400/60 text-sky-100'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Virtual PC Screen</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeMobileTab('mission')}
          className={`relative inline-flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-semibold border transition cursor-pointer ${
            mobileTab === 'mission'
              ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-100'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5" />
          <span>Mission & Verify</span>
          {readyToVerify && (
            <span
              className="relative flex h-2.5 w-2.5"
              title="Tasks mudinjiduchu! Verify pannalam"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
          )}
        </button>
      </div>
    </header>
  );
}