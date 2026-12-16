import type { ReactNode } from 'react';
import { Monitor, Shield, Terminal, Wifi } from 'lucide-react';
import type { DayMeta } from '../../types/lab';

interface VirtualComputerFrameProps {
  dayMeta: DayMeta;
  children: ReactNode;
}

export function VirtualComputerFrame({
  dayMeta,
  children,
}: VirtualComputerFrameProps) {
  const isKali = dayMeta.osTheme === 'kali';

  if (!isKali) {
    // Windows 11 Corporate Desktop Theme (Days 1-4)
    return (
      <div className="flex flex-col h-full rounded-2xl overflow-hidden border border-sky-400/25 bg-gradient-to-br from-sky-950 via-slate-900 to-indigo-950 shadow-xl">
        {/* Simulated Win11 Corporate Desktop Wallpaper Area + Active App Window */}
        <div className="flex-1 p-2 sm:p-3.5 flex flex-col min-h-0">
          {/* App Window */}
          <div className="flex-1 flex flex-col min-h-0 rounded-xl overflow-hidden border border-white/15 bg-slate-900/95 backdrop-blur-md shadow-2xl">
            {/* Win11 Window Title Bar */}
            <div className="flex items-center justify-between px-3.5 py-2 bg-slate-800/90 border-b border-white/10 select-none">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-5 h-5 rounded bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
                  <Monitor className="w-3 h-3" />
                </div>
                <span className="text-xs font-semibold text-slate-100 truncate">
                  {dayMeta.appName} — Day {dayMeta.day}: {dayMeta.title}
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-xs shrink-0">
                <span className="px-1.5 py-0.5 rounded bg-slate-700/60 text-[10px] text-sky-300 font-medium hidden sm:inline">
                  CORP-WORKSTATION
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
              </div>
            </div>

            {/* Active App Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 sm:p-4">
              {children}
            </div>
          </div>
        </div>

        {/* Simulated Windows 11 Taskbar */}
        <div className="h-9 px-3 bg-slate-950/90 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300 shrink-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-sky-500/20 text-sky-400 font-bold text-[10px]">
              EV
            </span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-sky-200 font-medium truncate max-w-[180px] sm:max-w-none">
              {dayMeta.appName}
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Wifi className="w-3.5 h-3.5 text-sky-400" />
              CorpNet
            </span>
            <span className="hidden sm:inline">Windows 11 Corporate</span>
          </div>
        </div>
      </div>
    );
  }

  // Kali Linux Dark Hacker Desktop Theme (Days 5-7)
  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden border border-emerald-500/30 bg-[#050811] shadow-xl">
      {/* Simulated Kali XFCE Top Panel */}
      <div className="h-8 px-3 bg-slate-950 border-b border-emerald-500/25 flex items-center justify-between text-[11px] text-emerald-300 shrink-0">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-400">
            <Shield className="w-3.5 h-3.5" />
            KALI-EV
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-300 truncate max-w-[180px] sm:max-w-none">
            {dayMeta.appName}
          </span>
        </div>
        <div className="flex items-center gap-2.5 text-[10px] font-mono text-slate-400">
          <span className="text-emerald-400">eth0: 10.10.20.45</span>
          <span className="hidden sm:inline">Kali Linux Security</span>
        </div>
      </div>

      {/* Kali Desktop + Active Window */}
      <div className="flex-1 p-2 sm:p-3.5 flex flex-col min-h-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.08),transparent_55%)]">
        <div className="flex-1 flex flex-col min-h-0 rounded-xl overflow-hidden border border-emerald-500/25 bg-[#0b101b]/95 shadow-2xl">
          {/* Kali Window Title Bar */}
          <div className="flex items-center justify-between px-3.5 py-2 bg-[#111827] border-b border-emerald-500/20 select-none">
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-xs font-mono font-semibold text-emerald-100 truncate">
                root@ev-kali — {dayMeta.appName} (Day {dayMeta.day})
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 sm:p-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
