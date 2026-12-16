import { useState, type FormEvent } from 'react';
import { CheckSquare, ClipboardCheck, Lock, ShieldCheck } from 'lucide-react';
import type { Day6State } from '../../types/lab';
import { CommandChipsTerminal } from './CommandChips';

interface Day6LabProps {
  state: Day6State;
  onChange: (next: Day6State) => void;
  onLog: (level: 'info' | 'success' | 'warn' | 'error', message: string) => void;
}

const PORT_CHOICES = [
  { port: 21, label: '21/tcp (FTP)' },
  { port: 22, label: '22/tcp (SSH)' },
  { port: 80, label: '80/tcp (HTTP)' },
  { port: 3306, label: '3306/tcp (MySQL)' },
];

const REMEDIATION_OPTIONS = [
  {
    value: '',
    label: '-- Sariyana Remediation Select Pannu --',
  },
  {
    value: 'disable-ftp-enforce-https',
    label: 'Legacy FTP (21) stop panni SFTP podanum + HTTPS (443) & Apache patch pannanum',
  },
  {
    value: 'open-all-ports',
    label: 'FTP & HTTP fast-a odurathuku innum neraya ports open pannanum',
  },
  {
    value: 'ignore-banner',
    label: 'Ports maathama banner text mattum hide pannanum',
  },
];

export function Day6Lab({ state, onChange, onLog }: Day6LabProps) {
  const [formError, setFormError] = useState('');

  const handleToggleScope = () => {
    const nextAuth = !state.scopeAuthorized;
    onChange({
      ...state,
      scopeAuthorized: nextAuth,
    });
    onLog(
      nextAuth ? 'success' : 'warn',
      nextAuth
        ? '10.10.20.5 target-ku Authorized Scope Permission confirm aayiduchu.'
        : 'Scope permission eduthutanga — scan marubadiyum lock aayiduchu.'
    );
  };

  const handleRunCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim();
    const lower = cmd.toLowerCase();

    if (!state.scopeAuthorized) {
      const blockedMsg = `root@ev-kali:~# ${cmd}\n[BLOCKED] Scan pannurathuku munnaadi "Authorized Scope Permission" checkbox tick pannunga!`;
      onLog('error', 'Scan block aayiduchu: Scope authorization tick pannama scan panna koodathu.');
      onChange({
        ...state,
        commandHistory: [...state.commandHistory, blockedMsg],
      });
      return;
    }

    let output = '';
    const nextState = { ...state };

    if (lower === 'nmap -sv 10.10.20.5') {
      output = [
        `root@ev-kali:~# ${cmd}`,
        'Starting Nmap 7.94SVN — Authorized Training Scope (10.10.20.5)',
        'Nmap scan report for evbank-staging.local (10.10.20.5)',
        'Host is up (0.0021s latency).',
        'Not shown: 998 closed tcp ports (reset)',
        'PORT   STATE SERVICE VERSION',
        '21/tcp open  ftp     vsftpd 2.3.4 (plaintext auth / legacy daemon)',
        '80/tcp open  http    Apache httpd 2.4.49 (unencrypted HTTP)',
        '',
        'Nmap done: 1 IP address (1 host up) scanned in 1.42 seconds',
      ].join('\n');
      nextState.ranNmap = true;
      onLog('success', 'Nmap scan mudinjiduchu: Open ports 21 (FTP) & 80 (HTTP) therinjiduchu!');
    } else {
      output = `root@ev-kali:~# ${cmd}\nCommand Chip: nmap -sV 10.10.20.5 tap pannunga.`;
    }

    onChange({
      ...nextState,
      commandHistory: [...state.commandHistory, output],
    });
  };

  const togglePort = (port: number) => {
    const exists = state.selectedPorts.includes(port);
    const nextPorts = exists
      ? state.selectedPorts.filter((p) => p !== port)
      : [...state.selectedPorts, port].sort((a, b) => a - b);
    onChange({
      ...state,
      selectedPorts: nextPorts,
      reportSubmitted: false,
    });
    if (formError) setFormError('');
  };

  const handleSubmitReport = (e: FormEvent) => {
    e.preventDefault();
    if (!state.ranNmap) {
      setFormError('First nmap -sV 10.10.20.5 run panni open ports paarunga bro.');
      return;
    }

    const portsMatch =
      state.selectedPorts.length === 2 &&
      state.selectedPorts.includes(21) &&
      state.selectedPorts.includes(80);

    if (!portsMatch) {
      setFormError('Nmap-la kidaicha exact 2 open ports-a select pannunga: 21 and 80.');
      return;
    }

    if (state.riskLevel !== 'High') {
      setFormError('Outdated FTP (vsftpd 2.3.4) + unencrypted HTTP irukkurathala Risk Level "High" select pannunga.');
      return;
    }

    if (state.remediation !== 'disable-ftp-enforce-https') {
      setFormError('Legacy FTP disable panni HTTPS/Apache patch panra correct remediation select pannunga.');
      return;
    }

    setFormError('');
    onChange({
      ...state,
      reportSubmitted: true,
    });
    onLog('success', 'Semma! Audit Pad Vulnerability Report save aayiduchu.');
  };

  return (
    <div className="space-y-4">
      {/* Authorization Scope Gate */}
      <div
        className={`rounded-xl border p-3.5 transition ${
          state.scopeAuthorized
            ? 'border-emerald-500/45 bg-emerald-500/10'
            : 'border-amber-500/45 bg-amber-500/10'
        }`}
      >
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={state.scopeAuthorized}
            onChange={handleToggleScope}
            className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
          />
          <div>
            <p className="text-xs font-bold text-white flex items-center gap-1.5">
              {state.scopeAuthorized ? (
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ) : (
                <Lock className="w-4 h-4 text-amber-400" />
              )}
              Authorized Scope Permission
            </p>
            <p className="text-[11px] text-slate-300 mt-0.5">
              Intha controlled training lab-la <span className="font-mono text-emerald-300">10.10.20.5</span> target-a scan panna permission irukku-nu confirm panren.
            </p>
          </div>
        </label>
      </div>

      {/* Nmap Terminal */}
      <CommandChipsTerminal
        title="Nmap Recon Console"
        prompt="root@ev-kali:~#"
        variant="kali"
        history={state.commandHistory}
        onRunCommand={handleRunCommand}
        chips={[
          {
            label: state.scopeAuthorized
              ? 'nmap -sV 10.10.20.5'
              : 'nmap -sV 10.10.20.5 (Locked)',
            command: 'nmap -sV 10.10.20.5',
            disabled: !state.scopeAuthorized,
          },
        ]}
      />

      {/* Audit Pad Vulnerability Report */}
      <form
        onSubmit={handleSubmitReport}
        className="rounded-xl border border-emerald-500/25 bg-slate-950/85 p-4 space-y-3.5"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
            <ClipboardCheck className="w-4 h-4" />
            Audit Pad — Vulnerability Report
          </h3>
          {state.reportSubmitted && (
            <span className="text-[11px] font-semibold text-emerald-400">
              Report Submit Aayiduchu
            </span>
          )}
        </div>

        {/* Open Ports */}
        <div>
          <p className="text-xs font-medium text-slate-200 mb-2">
            1. 10.10.20.5-la Open-a Irukkura Ports Enna?
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PORT_CHOICES.map((item) => {
              const checked = state.selectedPorts.includes(item.port);
              return (
                <button
                  key={item.port}
                  type="button"
                  onClick={() => togglePort(item.port)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-mono flex items-center gap-1.5 transition cursor-pointer ${
                    checked
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <CheckSquare className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Risk Level & Remediation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-200 mb-1.5">
              2. Risk Level Enna?
            </label>
            <select
              value={state.riskLevel}
              onChange={(e) => {
                onChange({
                  ...state,
                  riskLevel: e.target.value as Day6State['riskLevel'],
                  reportSubmitted: false,
                });
                if (formError) setFormError('');
              }}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
            >
              <option value="">-- Risk Level Select Pannu --</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-200 mb-1.5">
              3. Fix / Remediation Plan
            </label>
            <select
              value={state.remediation}
              onChange={(e) => {
                onChange({
                  ...state,
                  remediation: e.target.value,
                  reportSubmitted: false,
                });
                if (formError) setFormError('');
              }}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
            >
              {REMEDIATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {formError && <p className="text-xs text-rose-400">{formError}</p>}

        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-2.5 px-4 text-xs transition cursor-pointer"
        >
          {state.reportSubmitted
            ? 'Vulnerability Report Save Aayiduchu'
            : 'Vulnerability Report Submit Pannu'}
        </button>
      </form>
    </div>
  );
}
