import { ShieldAlert, UserCheck } from 'lucide-react';
import {
  DAY1_HAT_SCENARIOS,
  DAY1_INCIDENTS,
} from '../../data/curriculum';
import type { CIACategory, Day1State, HackerHat } from '../../types/lab';

interface Day1LabProps {
  state: Day1State;
  onChange: (next: Day1State) => void;
  onLog: (level: 'info' | 'success' | 'warn' | 'error', message: string) => void;
}

const CIA_OPTIONS: CIACategory[] = [
  'Confidentiality',
  'Integrity',
  'Availability',
];

const HAT_OPTIONS: HackerHat[] = ['White Hat', 'Black Hat', 'Grey Hat'];

export function Day1Lab({ state, onChange, onLog }: Day1LabProps) {
  const handleSelectIncident = (incidentId: string, code: string, category: CIACategory) => {
    onChange({
      ...state,
      incidents: {
        ...state.incidents,
        [incidentId]: category,
      },
    });
    onLog('info', `${code} incident-a ${category}-nu mark panniyachu.`);
  };

  const handleSelectHat = (hatId: string, role: HackerHat) => {
    onChange({
      ...state,
      hats: {
        ...state.hats,
        [hatId]: role,
      },
    });
    onLog('info', `Profile ${hatId.toUpperCase()}-ku ${role} select panniyachu.`);
  };

  return (
    <div className="space-y-5">
      {/* Section 1: CIA Triad Incident Triage */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-white">
              1. CIA Triad Incident Triage
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">
            Entha security pillar breach aayirukku-nu select pannu
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {DAY1_INCIDENTS.map((inc) => {
            const selected = state.incidents[inc.id] ?? '';
            return (
              <div
                key={inc.id}
                className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-sky-500/20 border border-sky-500/35 px-2 py-0.5 text-[10px] font-mono font-semibold text-sky-300">
                    {inc.code}
                  </span>
                  {selected && (
                    <span className="text-[11px] font-medium text-cyan-300">
                      Select Pannathu: {selected}
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white">
                    {inc.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {inc.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {CIA_OPTIONS.map((option) => {
                    const isActive = selected === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectIncident(inc.id, inc.code, option)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                          isActive
                            ? 'bg-sky-500 text-slate-950 border-sky-400'
                            : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Hacker Roles Matching */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-bold text-white">
            2. Hacker Roles Match Pannu
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {DAY1_HAT_SCENARIOS.map((item, idx) => {
            const selected = state.hats[item.id] ?? '';
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-700/80 bg-slate-950/70 p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Role Case #{idx + 1}
                  </span>
                  {selected && (
                    <span className="text-[11px] font-medium text-cyan-300">
                      Select Pannathu: {selected}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {item.scenario}
                </p>
                <div className="flex flex-wrap gap-2">
                  {HAT_OPTIONS.map((hat) => {
                    const isActive = selected === hat;
                    return (
                      <button
                        key={hat}
                        type="button"
                        onClick={() => handleSelectHat(item.id, hat)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                          isActive
                            ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                            : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {hat}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
