import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Lightbulb,
  Lock,
  MessageSquareQuote,
  TerminalSquare,
} from 'lucide-react';
import { HINT_COST_XP } from '../../data/curriculum';
import type {
  ConsoleLogEntry,
  DayMeta,
  DayNumber,
  DayTaskCheck,
} from '../../types/lab';

interface MissionPanelProps {
  dayMeta: DayMeta;
  checklist: DayTaskCheck[];
  logs: ConsoleLogEntry[];
  isCompleted: boolean;
  allTasksDone: boolean;
  completedCount: number;
  hintUnlocked: boolean;
  feedbackError: string;
  onUnlockHint: () => void;
  onVerifySubmit: () => void;
  onNextDay: (nextDay: DayNumber) => void;
  onOpenCertificate: () => void;
}

export function MissionPanel({
  dayMeta,
  checklist,
  logs,
  isCompleted,
  allTasksDone,
  completedCount,
  hintUnlocked,
  feedbackError,
  onUnlockHint,
  onVerifySubmit,
  onNextDay,
  onOpenCertificate,
}: MissionPanelProps) {
  const dayLogs = logs.filter((l) => l.day === dayMeta.day).slice(-12);
  const allSevenCompleted = completedCount === 7;

  return (
    <aside className="flex flex-col h-full rounded-2xl border border-slate-800 bg-slate-900/95 overflow-hidden shadow-xl">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
            Corporate Mission Panel
          </p>
          <h2 className="text-sm font-bold text-white truncate">
            Day {dayMeta.day}: {dayMeta.title}
          </h2>
        </div>
        {isCompleted ? (
          <span className="shrink-0 rounded-full bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
            +100 XP Mudichachu
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-amber-500/15 border border-amber-500/35 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
            Reward: +100 XP
          </span>
        )}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {/* Thanglish Manager Dialogue */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold mb-1.5">
            <MessageSquareQuote className="w-4 h-4 shrink-0" />
            <span>Reporting Manager · Lab Briefing</span>
          </div>
          <p className="text-xs sm:text-[13px] text-amber-100 leading-relaxed font-medium">
            “{dayMeta.managerDialogue}”
          </p>
          <p className="text-[11px] text-slate-300 mt-2 border-t border-amber-500/20 pt-2">
            {dayMeta.objectiveSummary}
          </p>
        </div>

        {/* Gamified Hint System (-10 XP) */}
        {!hintUnlocked ? (
          <button
            type="button"
            onClick={onUnlockHint}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 font-semibold py-2 px-3 text-xs transition cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Hint Venuma? (-{HINT_COST_XP} XP)</span>
          </button>
        ) : (
          <div className="rounded-xl border border-cyan-500/35 bg-cyan-500/10 p-3 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-cyan-300">
              <span className="inline-flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-cyan-400" />
                Manager Hint (Open Aayiduchu)
              </span>
              <span className="text-slate-400">-{HINT_COST_XP} XP</span>
            </div>
            <p className="text-xs text-cyan-100 leading-relaxed">
              {dayMeta.hint}
            </p>
          </div>
        )}

        {/* Step-by-Step Task Checklist */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Task Checklist
          </h3>
          <ul className="space-y-2">
            {checklist.map((task) => (
              <li
                key={task.id}
                className={`rounded-xl border px-3 py-2 flex items-start gap-2.5 text-xs transition ${
                  task.completed
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                    : 'border-slate-800 bg-slate-950/50 text-slate-300'
                }`}
              >
                {task.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                )}
                <span>{task.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Live Console Logs */}
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            <TerminalSquare className="w-3.5 h-3.5 text-cyan-400" />
            <span>Live Console Logs</span>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar">
            {dayLogs.length === 0 ? (
              <p className="text-slate-500">
                [ready] EV-OS-la lab steps start pannunga, inga live logs varum...
              </p>
            ) : (
              dayLogs.map((entry) => (
                <div
                  key={entry.id}
                  className={
                    entry.level === 'success'
                      ? 'text-emerald-400'
                      : entry.level === 'warn'
                        ? 'text-amber-300'
                        : entry.level === 'error'
                          ? 'text-rose-400'
                          : 'text-slate-300'
                  }
                >
                  <span className="text-slate-500">[{entry.timestamp}]</span>{' '}
                  {entry.message}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Verification Footer */}
      <div className="border-t border-slate-800 p-3.5 bg-slate-950/80 space-y-2.5">
        {feedbackError && (
          <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
            {feedbackError}
          </p>
        )}

        {!isCompleted ? (
          <button
            type="button"
            onClick={onVerifySubmit}
            className={`w-full rounded-xl py-2.5 px-4 text-sm font-semibold transition cursor-pointer ${
              allTasksDone
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
            }`}
          >
            Verify & Submit Pannu (+100 XP)
          </button>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2 px-3 text-xs font-semibold text-emerald-300 text-center">
                Day {dayMeta.day} Pass Aayiduchu (+100 XP)
              </div>
              {dayMeta.day < 7 && (
                <button
                  type="button"
                  onClick={() => onNextDay((dayMeta.day + 1) as DayNumber)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold py-2 px-3.5 text-xs transition cursor-pointer"
                >
                  Day {dayMeta.day + 1} Po
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {dayMeta.day === 7 && (
              <button
                type="button"
                disabled={!allSevenCompleted}
                onClick={onOpenCertificate}
                className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3.5 text-xs font-semibold transition ${
                  allSevenCompleted
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                    : 'border border-slate-800 bg-slate-900 text-slate-500 cursor-not-allowed'
                }`}
              >
                {allSevenCompleted ? (
                  <Award className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
                <span>
                  {allSevenCompleted
                    ? 'Certificate Generate Pannu!'
                    : `7 Labs-um Mudicha Certificate Unlock Aagum (${completedCount}/7)`}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
