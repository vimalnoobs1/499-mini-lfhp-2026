import { Award, CheckCircle2, Clock, Lock, Play, Shield, X } from 'lucide-react';
import {
  COMPANY_NAME,
  DAYS_META,
  MAX_TOTAL_XP,
} from '../../data/curriculum';
import type { DayNumber, StudentProgress } from '../../types/lab';
import { BrandLogo } from '../common/BrandLogo';

interface DashboardModalProps {
  progress: StudentProgress;
  onClose: () => void;
  onSelectDay: (day: DayNumber) => void;
  onOpenCertificate: () => void;
}

function getRankTitle(completedCount: number, baseBadge: string): string {
  if (completedCount === 7) return 'EV Cyber Foundation Graduate';
  if (completedCount >= 5) return 'Kali Security Trainee';
  if (completedCount >= 2) return 'SOC L1 Analyst Trainee';
  return baseBadge || 'Junior Security Analyst';
}

export function DashboardModal({
  progress,
  onClose,
  onSelectDay,
  onOpenCertificate,
}: DashboardModalProps) {
  const completedCount = progress.completedDays.length;
  const percent = Math.round((completedCount / 7) * 100);
  const nextIncompleteDay =
    DAYS_META.find((d) => !progress.completedDays.includes(d.day))?.day ??
    progress.activeDay;
  const allSevenCompleted = completedCount === 7;
  const rankTitle = getRankTitle(completedCount, progress.roleBadge);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-4">
      <div className="w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4 bg-slate-900/95">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-10 w-10" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                {COMPANY_NAME}
              </p>
              <h2 className="text-base font-bold text-white">
                Student Analyst Dashboard
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
            aria-label="Dashboard close pannu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-5">
          {/* Profile Summary Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">Registered Analyst</p>
                <p className="text-lg font-bold text-white mt-0.5">
                  {progress.studentName}
                </p>
                <span className="inline-flex items-center gap-1.5 mt-2 rounded-full bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
                  <Shield className="w-3.5 h-3.5" />
                  Rank: {rankTitle}
                </span>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Lab Progress</p>
                <p className="text-2xl font-bold text-emerald-400">{percent}%</p>
                <p className="text-[11px] text-slate-400">
                  {completedCount} / 7 Labs Mudichachu
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 flex flex-col justify-between">
              <p className="text-xs text-slate-400">Motha XP Score</p>
              <p className="text-2xl font-bold text-amber-400 mt-1">
                {progress.totalScore}{' '}
                <span className="text-xs font-normal text-slate-400">
                  / {MAX_TOTAL_XP} XP
                </span>
              </p>
              <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-amber-400 h-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (progress.totalScore / MAX_TOTAL_XP) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Completed Labs Grid (Day 1-7) */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Day 1–7 Labs Status (Free Jump Available)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DAYS_META.map((dayMeta) => {
                const isCompleted = progress.completedDays.includes(dayMeta.day);
                const completionDate = progress.completionDates[dayMeta.day];
                const isCurrent = progress.activeDay === dayMeta.day;

                return (
                  <button
                    key={dayMeta.day}
                    type="button"
                    onClick={() => {
                      onSelectDay(dayMeta.day);
                      onClose();
                    }}
                    className={`text-left rounded-xl border p-3.5 transition cursor-pointer ${
                      isCompleted
                        ? 'border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/15'
                        : isCurrent
                          ? 'border-cyan-500/50 bg-cyan-500/10 hover:bg-cyan-500/15'
                          : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-300">
                        Day {dayMeta.day} · {dayMeta.osTheme === 'win11' ? 'Win11' : 'Kali'}
                      </span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Mudichachu
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                          <Clock className="w-3.5 h-3.5" />
                          Pending
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-white mt-1.5">
                      {dayMeta.title}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {dayMeta.appName}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-2">
                      {isCompleted && completionDate
                        ? `Mudicha Date: ${completionDate}`
                        : 'Open panna click pannunga'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-slate-800 px-5 py-3.5 bg-slate-900/95 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!allSevenCompleted}
            onClick={() => {
              onClose();
              onOpenCertificate();
            }}
            className={`inline-flex items-center gap-2 rounded-xl font-semibold px-4 py-2 text-xs sm:text-sm transition ${
              allSevenCompleted
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                : 'border border-slate-800 bg-slate-950/70 text-slate-500 cursor-not-allowed'
            }`}
            title={
              allSevenCompleted
                ? 'Certificate Generate & Download Pannu'
                : '7 labs-um mudicha Certificate unlock aagum'
            }
          >
            {allSevenCompleted ? (
              <Award className="w-4 h-4" />
            ) : (
              <Lock className="w-4 h-4" />
            )}
            <span>
              {allSevenCompleted
                ? 'Certificate Generate Pannu'
                : `Certificate Lock (${completedCount}/7 Labs)`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectDay(nextIncompleteDay);
              onClose();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-5 py-2 text-sm transition cursor-pointer ml-auto"
          >
            <Play className="w-4 h-4" />
            Lab Continue Pannu (Day {nextIncompleteDay})
          </button>
        </div>
      </div>
    </div>
  );
}
