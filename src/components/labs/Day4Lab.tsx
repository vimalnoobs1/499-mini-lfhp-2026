import { useState, type FormEvent } from 'react';
import { Globe, Lock, LockOpen, Radio } from 'lucide-react';
import type { Day4State } from '../../types/lab';
import { CommandChipsTerminal } from './CommandChips';

interface Day4LabProps {
  state: Day4State;
  onChange: (next: Day4State) => void;
  onLog: (level: 'info' | 'success' | 'warn' | 'error', message: string) => void;
}

export function Day4Lab({ state, onChange, onLog }: Day4LabProps) {
  const [username, setUsername] = useState(state.lastUsername || 'analyst_demo');
  const [password, setPassword] = useState('TrainingPass2026');

  const handleRunCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim();
    const lower = cmd.toLowerCase();
    let output = '';
    const nextState = { ...state };

    if (lower === 'netstat -ano' || lower === 'netstat') {
      output = [
        `C:\\Users\\Analyst> ${cmd}`,
        'Active Connections',
        '  Proto  Local Address          Foreign Address        State           PID',
        '  TCP    0.0.0.0:80             0.0.0.0:0              LISTENING       4120  (HTTP)',
        `  TCP    0.0.0.0:443            0.0.0.0:0              ${
          state.httpsEnabled ? 'LISTENING' : 'DISABLED '
        }       4120  (HTTPS/TLS)`,
        '  TCP    192.168.10.45:51422    10.10.20.5:80          ESTABLISHED     6812',
      ].join('\n');
      nextState.ranNetstat = true;
      onLog('info', 'netstat -ano run aayiduchu — Port 80 (HTTP) & Port 443 (HTTPS) therinjiduchu.');
    } else {
      output = `C:\\Users\\Analyst> ${cmd}\nCommand thappu bro. Command Chip: netstat -ano tap pannu.`;
    }

    onChange({
      ...nextState,
      commandHistory: [...state.commandHistory, output],
    });
  };

  const handleToggleHttps = () => {
    const nextEnabled = !state.httpsEnabled;
    onChange({
      ...state,
      httpsEnabled: nextEnabled,
    });
    onLog(
      nextEnabled ? 'success' : 'warn',
      nextEnabled
        ? 'Port 443 SSL/TLS encryption ON panniyachu!'
        : 'Port 443 SSL/TLS OFF aayiduchu — marubadiyum HTTP Port 80 open!'
    );
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!state.httpsEnabled) {
      onChange({
        ...state,
        lastUsername: username,
        testedHttpLogin: true,
      });
      onLog(
        'error',
        `AYYO! Port 80 HTTP-la plain-text password leak aayiduchu (${username}:${password})!`
      );
    } else {
      onChange({
        ...state,
        lastUsername: username,
        testedHttpsLogin: true,
      });
      onLog(
        'success',
        'Mass! Port 443 TLSv1.3 encryption-la packet safe-a encrypt aayiduchu.'
      );
    }
  };

  return (
    <div className="space-y-4">
      <CommandChipsTerminal
        title="Network Diagnostics (CMD)"
        prompt="C:\Users\Analyst>"
        variant="win11"
        history={state.commandHistory}
        onRunCommand={handleRunCommand}
        chips={[{ label: 'netstat -ano', command: 'netstat -ano' }]}
      />

      {/* MiniBrowser + PacketSniffer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* MiniBrowser */}
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/80 overflow-hidden flex flex-col">
          <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-mono truncate">
              {state.httpsEnabled ? (
                <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <LockOpen className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              )}
              <span
                className={
                  state.httpsEnabled ? 'text-emerald-300' : 'text-rose-300'
                }
              >
                {state.httpsEnabled ? 'https://' : 'http://'}
                portal.evbank.local/login
              </span>
            </div>
            <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </div>

          <form onSubmit={handleLoginSubmit} className="p-3.5 space-y-3 flex-1">
            {/* HTTPS Toggle */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-white">
                  HTTPS (Port 443 SSL/TLS)
                </p>
                <p className="text-[10px] text-slate-400">
                  {state.httpsEnabled
                    ? 'ON: Port 443-la traffic safe-a encrypt aagum'
                    : 'OFF: Port 80-la password apdiye leak aagum!'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleHttps}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition cursor-pointer ${
                  state.httpsEnabled
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                }`}
              >
                {state.httpsEnabled ? 'ON (443)' : 'OFF (80)'}
              </button>
            </div>

            <div className="space-y-2">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  Demo Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  Demo Password
                </label>
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold py-2 px-3 text-xs transition cursor-pointer"
            >
              Dummy Login Anuppu ({state.httpsEnabled ? 'Port 443' : 'Port 80'})
            </button>
          </form>
        </div>

        {/* PacketSniffer */}
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/80 overflow-hidden flex flex-col">
          <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200">
              <Radio className="w-3.5 h-3.5 text-sky-400" />
              PacketSniffer Live Capture
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              eth0 · promisc
            </span>
          </div>

          <div className="p-3.5 space-y-2.5 font-mono text-[11px] flex-1">
            {!state.testedHttpLogin && !state.testedHttpsLogin && (
              <p className="text-slate-500">
                Traffic-kaga wait pannuthu... First MiniBrowser-la Port 80 (HTTP) login anuppi paarunga!
              </p>
            )}

            {state.testedHttpLogin && (
              <div className="rounded-lg border border-rose-500/60 bg-rose-950/50 p-2.5 space-y-1">
                <p className="text-rose-300 font-bold">
                  [CAPTURE #1 · TCP Port 80 · HTTP PLAINTEXT]
                </p>
                <p className="text-rose-200 break-all">
                  POST /login HTTP/1.1 →{' '}
                  <span className="bg-rose-500/30 px-1 rounded font-bold text-white">
                    user={state.lastUsername}&pass={password}
                  </span>
                </p>
                <p className="text-[10px] text-rose-300">
                  ALERT: Password apdiye plain-text-la theriyuthu! Udane HTTPS ON pannunga.
                </p>
              </div>
            )}

            {state.testedHttpsLogin && (
              <div className="rounded-lg border border-emerald-500/50 bg-emerald-950/40 p-2.5 space-y-1">
                <p className="text-emerald-300 font-bold">
                  [CAPTURE #2 · TCP Port 443 · TLSv1.3 ENCRYPTED]
                </p>
                <p className="text-emerald-200 break-all">
                  Application Data → [0x8f4c19a2e7b04491d3a8c5019f77e2b4]
                </p>
                <p className="text-[10px] text-emerald-300">
                  SAFE: SSL/TLS tunnel-la password full-a encrypt aayiduchu!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
