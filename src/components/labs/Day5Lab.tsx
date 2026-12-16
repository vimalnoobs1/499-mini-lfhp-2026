import { useState, type FormEvent } from 'react';
import { CheckCircle2, Flag, KeyRound } from 'lucide-react';
import { DAY5_LAB_FLAG } from '../../data/curriculum';
import type { Day5State } from '../../types/lab';
import { CommandChipsTerminal } from './CommandChips';

interface Day5LabProps {
  state: Day5State;
  onChange: (next: Day5State) => void;
  onLog: (level: 'info' | 'success' | 'warn' | 'error', message: string) => void;
}

export function Day5Lab({ state, onChange, onLog }: Day5LabProps) {
  const [flagInput, setFlagInput] = useState(state.submittedFlag);
  const [flagError, setFlagError] = useState('');

  const handleRunCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim();
    const lower = cmd.toLowerCase();
    let output = '';
    const nextState = { ...state };

    if (lower === 'ls -la' || lower === 'ls -l') {
      const perms = state.chmodApplied ? '-rw-------' : '-rwxrwxrwx';
      output = [
        `analyst@ev-kali:~/lab5$ ${cmd}`,
        'total 16',
        'drwxr-xr-x 3 analyst analyst 4096 Dec 16 09:00 .',
        'drwxr-xr-x 5 analyst analyst 4096 Dec 16 09:00 ..',
        'drwxr-x--- 2 analyst analyst 4096 Dec 16 09:02 notes',
        `${perms} 1 analyst analyst 2048 Dec 16 09:05 salary_2026.txt`,
      ].join('\n');
      nextState.ranLs = true;
      onLog(
        state.chmodApplied ? 'success' : 'warn',
        state.chmodApplied
          ? 'Super! salary_2026.txt ippo -rw------- (600)-la lock aayirukku.'
          : 'Pathingala! salary_2026.txt -rwxrwxrwx (777) open-a irukku!'
      );
    } else if (lower === 'chmod 600 salary_2026.txt') {
      output = [
        `analyst@ev-kali:~/lab5$ ${cmd}`,
        'Permissions updated: salary_2026.txt -> -rw------- (600, owner read/write only)',
      ].join('\n');
      nextState.chmodApplied = true;
      onLog('success', 'chmod 600 salary_2026.txt pottu lock panniyachu!');
    } else if (
      cmd === 'grep -rn "FLAG" notes/' ||
      lower === 'grep -rn flag notes/' ||
      lower === 'grep -rn "flag" notes/'
    ) {
      output = [
        `analyst@ev-kali:~/lab5$ ${cmd}`,
        `notes/incident_memo.txt:4:${DAY5_LAB_FLAG}`,
      ].join('\n');
      nextState.ranGrep = true;
      onLog('success', `notes/incident_memo.txt-la FLAG maatikuchu: ${DAY5_LAB_FLAG}`);
    } else {
      output = `analyst@ev-kali:~/lab5$ ${cmd}\nbash: hint — ls -la, chmod 600 salary_2026.txt, illa grep -rn "FLAG" notes/ run pannu`;
    }

    onChange({
      ...nextState,
      commandHistory: [...state.commandHistory, output],
    });
  };

  const handleSubmitFlag = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = flagInput.trim();
    if (cleaned !== DAY5_LAB_FLAG) {
      setFlagError('Flag thappu bro! grep -rn "FLAG" notes/ run panni exact FLAG{...} podunga.');
      onLog('error', 'Thappana flag submit pannitanga.');
      return;
    }
    setFlagError('');
    onChange({
      ...state,
      submittedFlag: cleaned,
      flagVerified: true,
    });
    onLog('success', `Semma! Flag verify aayiduchu: ${cleaned}`);
  };

  return (
    <div className="space-y-4">
      <CommandChipsTerminal
        title="Kali Linux Bash Terminal"
        prompt="analyst@ev-kali:~/lab5$"
        variant="kali"
        history={state.commandHistory}
        onRunCommand={handleRunCommand}
        chips={[
          { label: 'ls -la', command: 'ls -la' },
          { label: 'chmod 600 salary_2026.txt', command: 'chmod 600 salary_2026.txt' },
          { label: 'grep -rn "FLAG" notes/', command: 'grep -rn "FLAG" notes/' },
        ]}
      />

      {/* File Permission Status + Flag Submission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="rounded-xl border border-emerald-500/25 bg-slate-950/80 p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <KeyRound className="w-4 h-4" />
            <span>File Permission Nilamai</span>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs flex items-center justify-between">
            <span className="text-slate-200">salary_2026.txt</span>
            <span
              className={`px-2 py-0.5 rounded font-bold ${
                state.chmodApplied
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              }`}
            >
              {state.chmodApplied ? '-rw------- (600)' : '-rwxrwxrwx (777)'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            {state.chmodApplied
              ? 'Safe: Ippo owner mattum thaan intha file-a open panna mudiyum.'
              : 'Danger: Yaaru venalum intha salary file-a read/edit panna mudiyum!'}
          </p>
        </div>

        <form
          onSubmit={handleSubmitFlag}
          className="rounded-xl border border-emerald-500/25 bg-slate-950/80 p-3.5 space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Flag className="w-4 h-4" />
              Lab Flag Submit Pannu
            </span>
            {state.ranGrep && !state.flagVerified && (
              <button
                type="button"
                onClick={() => setFlagInput(DAY5_LAB_FLAG)}
                className="text-[11px] text-cyan-400 hover:text-cyan-300 underline cursor-pointer"
              >
                Kidaicha flag auto-fill pannu
              </button>
            )}
          </div>

          <input
            type="text"
            value={flagInput}
            onChange={(e) => {
              setFlagInput(e.target.value);
              if (flagError) setFlagError('');
            }}
            placeholder="FLAG{...} inga paste pannu"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-white focus:border-emerald-500 focus:outline-none"
          />
          {flagError && <p className="text-[11px] text-rose-400">{flagError}</p>}

          {state.flagVerified ? (
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              Flag Verify Aayiduchu!
            </div>
          ) : (
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-2 px-3 text-xs transition cursor-pointer"
            >
              Flag Submit Pannu
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
