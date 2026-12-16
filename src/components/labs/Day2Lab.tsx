import { Cpu, HardDrive, MemoryStick, Plus, Power, XCircle } from 'lucide-react';
import { calculateDay2RamPercent } from '../../data/curriculum';
import type { Day2State } from '../../types/lab';

interface Day2LabProps {
  state: Day2State;
  onChange: (next: Day2State) => void;
  onLog: (level: 'info' | 'success' | 'warn' | 'error', message: string) => void;
}

export function Day2Lab({ state, onChange, onLog }: Day2LabProps) {
  const ramPercent = calculateDay2RamPercent(state.processes, state.ramUpgraded);
  const totalRamGb = state.ramUpgraded ? 16 : 8;
  const usedGb = state.processes
    .filter((p) => !p.terminated)
    .reduce((sum, p) => sum + p.ramGb, 0)
    .toFixed(2);

  const handleEndTask = (procId: string, procName: string) => {
    const updated = state.processes.map((p) =>
      p.id === procId ? { ...p, terminated: true } : p
    );
    onChange({
      ...state,
      processes: updated,
    });
    onLog('info', `${procName} process-a End Task panni close panniyachu.`);
  };

  const handleInstallRam = () => {
    if (state.ramUpgraded) return;
    onChange({
      ...state,
      ramUpgraded: true,
    });
    onLog('success', 'Motherboard Slot B1-la +8GB DDR4 RAM install aayiduchu (Total: 16GB).');
  };

  const handlePowerCycle = () => {
    onChange({
      ...state,
      powerCycled: true,
    });
    onLog(
      'warn',
      'Power Cut test mudinjiduchu: RAM data erase aayiduchu; SSD/Disk data safe-a irukku.'
    );
  };

  const handleVolatilityChoice = (choice: 'ram-volatile' | 'disk-volatile') => {
    onChange({
      ...state,
      volatilityAnswer: choice,
    });
    onLog(
      choice === 'ram-volatile' ? 'success' : 'warn',
      choice === 'ram-volatile'
        ? 'Correct! RAM volatile (power pona azhinjidum); Disk/SSD non-volatile.'
        : 'Innoru vaati Power Cut result paarunga—RAM thaan wipe aachu!'
    );
  };

  const barColor =
    ramPercent >= 75
      ? 'bg-rose-500'
      : ramPercent >= 40
        ? 'bg-amber-400'
        : 'bg-emerald-400';

  return (
    <div className="space-y-4">
      {/* Interactive RAM Load Meter */}
      <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-white">
              Physical Memory (RAM) Load Meter
            </h3>
          </div>
          <div className="text-right font-mono text-xs">
            <span
              className={`font-bold text-sm ${
                ramPercent < 40
                  ? 'text-emerald-400'
                  : ramPercent >= 75
                    ? 'text-rose-400'
                    : 'text-amber-300'
              }`}
            >
              {ramPercent}%
            </span>{' '}
            <span className="text-slate-400">
              ({usedGb} GB / {totalRamGb}.00 GB)
            </span>
          </div>
        </div>
        <div className="h-3.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${barColor}`}
            style={{ width: `${ramPercent}%` }}
          />
        </div>
        <p className="text-[11px] text-slate-400 mt-2">
          Target: Heavy dummy apps-ku End Task kuduthu, +8GB RAM install panni load-a 40%-ku keezha kondu vanga!
        </p>
      </div>

      {/* Process List + Virtual Motherboard Slot */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Processes */}
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-3.5 space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Running Apps & Processes
          </h4>
          <div className="space-y-2">
            {state.processes.map((proc) => (
              <div
                key={proc.id}
                className={`rounded-lg border px-3 py-2 flex items-center justify-between gap-2 text-xs ${
                  proc.terminated
                    ? 'border-slate-800 bg-slate-900/40 opacity-50'
                    : 'border-slate-800 bg-slate-900/90'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-mono font-semibold text-slate-100 truncate">
                    {proc.name}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {proc.terminated
                      ? 'Close Aayiduchu'
                      : `${proc.ramGb.toFixed(2)} GB (${proc.ramPercent}% of 8GB)`}
                  </p>
                </div>
                {proc.isSystem ? (
                  <span className="rounded bg-sky-500/15 border border-sky-500/30 px-2 py-1 text-[10px] font-semibold text-sky-300 shrink-0">
                    OS Core (Safe)
                  </span>
                ) : proc.terminated ? (
                  <span className="text-[11px] font-semibold text-emerald-400 shrink-0">
                    Ended
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleEndTask(proc.id, proc.name)}
                    className="inline-flex items-center gap-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 px-2.5 py-1 text-[11px] font-semibold text-rose-300 shrink-0 cursor-pointer"
                  >
                    <XCircle className="w-3 h-3" />
                    End Task
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Motherboard RAM Slots */}
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-3.5 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <MemoryStick className="w-4 h-4 text-sky-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Virtual Motherboard DIMM Slots
              </h4>
            </div>

            <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-2.5 flex items-center justify-between text-xs">
              <span className="font-mono text-emerald-200">SLOT A1</span>
              <span className="font-semibold text-emerald-300">
                8GB DDR4 Irukku
              </span>
            </div>

            <div
              className={`rounded-lg border p-2.5 flex items-center justify-between text-xs ${
                state.ramUpgraded
                  ? 'border-emerald-500/35 bg-emerald-500/10'
                  : 'border-dashed border-amber-500/45 bg-amber-500/5'
              }`}
            >
              <span className="font-mono text-slate-300">SLOT B1</span>
              {state.ramUpgraded ? (
                <span className="font-semibold text-emerald-300">
                  8GB DDR4 Podiyachu!
                </span>
              ) : (
                <span className="text-amber-300 font-medium">Empty Slot (Kaali)</span>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={state.ramUpgraded}
            onClick={handleInstallRam}
            className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-semibold transition ${
              state.ramUpgraded
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 cursor-default'
                : 'bg-sky-500 hover:bg-sky-400 text-slate-950 cursor-pointer'
            }`}
          >
            <Plus className="w-4 h-4" />
            {state.ramUpgraded ? '8GB RAM Stick Install Aayiduchu' : '+ Install 8GB RAM Stick'}
          </button>
        </div>
      </div>

      {/* RAM vs Disk Volatility Test */}
      <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-sky-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              RAM vs Disk Volatility Lab Test
            </h4>
          </div>
          <button
            type="button"
            onClick={handlePowerCycle}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-3 py-1.5 text-xs transition cursor-pointer"
          >
            <Power className="w-3.5 h-3.5" />
            {state.powerCycled ? 'Power Cut Test Mudinjiduchu' : 'Simulate Power Cut'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[11px]">
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-2.5">
            <p className="text-slate-400 mb-1">RAM (0x7FA2)</p>
            <p className={state.powerCycled ? 'text-rose-400' : 'text-cyan-300'}>
              {state.powerCycled
                ? '[EMPTY] Power pona udane wipe aayiduchu!'
                : 'session_token=EV_ACTIVE_991'}
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-2.5">
            <p className="text-slate-400 mb-1">SSD Disk (/data/config.db)</p>
            <p className="text-emerald-300">
              {state.powerCycled
                ? '[PERSISTED] Power ponalum data safe-a irukku!'
                : 'lab_records=INTACT'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-slate-300 mr-1">Enna purinjithu?</span>
          <button
            type="button"
            onClick={() => handleVolatilityChoice('ram-volatile')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
              state.volatilityAnswer === 'ram-volatile'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            RAM = Volatile (Erase aagum) · Disk = Non-Volatile
          </button>
          <button
            type="button"
            onClick={() => handleVolatilityChoice('disk-volatile')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
              state.volatilityAnswer === 'disk-volatile'
                ? 'bg-rose-500 text-white border-rose-400'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            Disk = Volatile · RAM = Non-Volatile
          </button>
        </div>
      </div>
    </div>
  );
}
