import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Bug,
  Code2,
  Landmark,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import type { Day7State } from '../../types/lab';

interface Day7LabProps {
  state: Day7State;
  onChange: (next: Day7State) => void;
  onLog: (level: 'info' | 'success' | 'warn' | 'error', message: string) => void;
}

const SIMULATED_ACCOUNTS: Record<
  string,
  { holder: string; balance: string; note: string }
> = {
  '1001': {
    holder: 'Trainee Account (student_01)',
    balance: 'INR 25,000.00',
    note: 'Unnoda own session.accountId = 1001 record ithu.',
  },
  '1002': {
    holder: 'Simulated Customer B (demo_user_02)',
    balance: 'INR 1,84,500.00',
    note: 'Server-side ownership check illathathala vera customer account open aayiduchu!',
  },
};

export function Day7Lab({ state, onChange, onLog }: Day7LabProps) {
  const [username, setUsername] = useState('student_01');
  const [password, setPassword] = useState('EVLab2026!');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    onChange({
      ...state,
      loggedIn: true,
      activeTab: 'dashboard',
      inspectedAccountId: '1001',
    });
    onLog('success', 'evbank.local-la student_01 (Account #1001) login aayiduchu.');
  };

  const handleQueryAccount = (targetId: string) => {
    const isForeign = targetId !== '1001';
    const nextState: Day7State = {
      ...state,
      inspectedAccountId: targetId,
      activeTab: 'dashboard',
    };

    if (isForeign && !state.patchDeployed) {
      nextState.idorObserved = true;
      onLog(
        'error',
        `IDOR bug maatikuchu! ?accountId=${targetId} pottathum HTTP 200 OK-la vera user data vanthuduchu!`
      );
    } else if (isForeign && state.patchDeployed) {
      nextState.postPatchTested = true;
      onLog(
        'success',
        `Patch work aaguthu! ?accountId=${targetId} ippo HTTP 403 Forbidden-nu block aayiduchu.`
      );
    } else {
      onLog('info', 'Unnoda own account #1001 load aayiduchu.');
    }

    onChange(nextState);
  };

  const handleOpenDevTools = () => {
    onChange({
      ...state,
      activeTab: 'devtools',
      devtoolsInspected: true,
    });
    onLog('info', 'DevTools Inspector-la /api/v1/account endpoint open panniyachu.');
  };

  const handleDeployPatch = () => {
    onChange({
      ...state,
      patchDeployed: true,
      devtoolsInspected: true,
    });
    onLog(
      'success',
      'Security Patch deploy aayiduchu! Server-la session.accountId === req.query.accountId check add panniyachu.'
    );
  };

  const currentAccount =
    SIMULATED_ACCOUNTS[state.inspectedAccountId] ?? SIMULATED_ACCOUNTS['1001'];
  const isForeign = state.inspectedAccountId !== '1001';
  const accessBlockedByPatch = isForeign && state.patchDeployed;

  return (
    <div className="space-y-3.5">
      {/* Training App Notice */}
      <div className="rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-cyan-200 font-semibold">
          <Landmark className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>http://evbank.local — Controlled Local Training App</span>
        </div>
        <span className="text-[11px] text-slate-300">
          Dummy Practice Data Mattum
        </span>
      </div>

      {/* Browser Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-2">
        <button
          type="button"
          onClick={() => onChange({ ...state, activeTab: 'login' })}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            state.activeTab === 'login'
              ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/45'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
          }`}
        >
          1. Login
        </button>

        <button
          type="button"
          disabled={!state.loggedIn}
          onClick={() => onChange({ ...state, activeTab: 'dashboard' })}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            !state.loggedIn
              ? 'bg-slate-900/50 text-slate-600 border border-slate-800/60 cursor-not-allowed'
              : state.activeTab === 'dashboard'
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/45 cursor-pointer'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 cursor-pointer'
          }`}
        >
          2. Account Dashboard
        </button>

        <button
          type="button"
          disabled={!state.loggedIn}
          onClick={handleOpenDevTools}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            !state.loggedIn
              ? 'bg-slate-900/50 text-slate-600 border border-slate-800/60 cursor-not-allowed'
              : state.activeTab === 'devtools'
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/45 cursor-pointer'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 cursor-pointer'
          }`}
        >
          3. DevTools Inspector
        </button>
      </div>

      {/* Tab 1: Login */}
      {state.activeTab === 'login' && (
        <form
          onSubmit={handleLogin}
          className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 max-w-md space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <User className="w-4 h-4 text-emerald-400" />
            <span>EV Bank Training Login</span>
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Trainee Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Training Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-2 px-4 text-xs transition cursor-pointer"
          >
            {state.loggedIn ? 'Account Dashboard Open Pannu' : 'EV Bank-la Login Pannu'}
          </button>
        </form>
      )}

      {/* Tab 2: Account Dashboard */}
      {state.activeTab === 'dashboard' && (
        <div className="space-y-3.5">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2.5">
            <p className="text-[11px] font-mono text-slate-400">
              URL Parameter:{' '}
              <span className="text-emerald-300">
                http://evbank.local/account?accountId={state.inspectedAccountId}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleQueryAccount('1001')}
                className={`rounded-lg px-3 py-1.5 text-xs font-mono border transition cursor-pointer ${
                  state.inspectedAccountId === '1001'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}
              >
                ?accountId=1001 (Unnodu)
              </button>
              <button
                type="button"
                onClick={() => handleQueryAccount('1002')}
                className={`rounded-lg px-3 py-1.5 text-xs font-mono border transition cursor-pointer ${
                  state.inspectedAccountId === '1002'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}
              >
                ?accountId=1002 (IDOR Test Pannu)
              </button>
            </div>
          </div>

          {/* Account Response Card */}
          {accessBlockedByPatch ? (
            <div className="rounded-xl border border-emerald-500/45 bg-emerald-500/10 p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>HTTP 403 Forbidden — Access Blocked!</span>
              </div>
              <p className="text-xs text-slate-200">
                Super! Session ownership verify aaguthu. Account <span className="font-mono">1001</span> vera user record <span className="font-mono">1002</span>-a ippo paaka mudiyathu.
              </p>
            </div>
          ) : (
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                isForeign
                  ? 'border-rose-500/50 bg-rose-950/30'
                  : 'border-slate-800 bg-slate-950/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-400">
                  Account ID: #{state.inspectedAccountId}
                </span>
                {isForeign ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 text-[11px] font-bold text-rose-300">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    IDOR Bug Maatikuchu (200 OK)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Authorized Session
                  </span>
                )}
              </div>
              <p className="text-sm font-bold text-white">
                {currentAccount.holder}
              </p>
              <p className="text-lg font-mono font-bold text-cyan-300">
                {currentAccount.balance}
              </p>
              <p className="text-xs text-slate-300">{currentAccount.note}</p>

              {isForeign && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleOpenDevTools}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-3 py-1.5 text-xs transition cursor-pointer"
                  >
                    <Bug className="w-3.5 h-3.5" />
                    DevTools-la Request Inspect Pannu
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: DevTools Inspector & Patch Deployment */}
      {state.activeTab === 'devtools' && (
        <div className="space-y-3.5">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-[11px] space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                <Code2 className="w-4 h-4" />
                DevTools Network & Security Audit
              </span>
              <span
                className={`px-2 py-0.5 rounded font-bold ${
                  state.patchDeployed
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {state.patchDeployed ? 'PATCHED (403 Enforced)' : 'VULNERABLE (IDOR)'}
              </span>
            </div>

            <p className="text-slate-300">
              Request: <span className="text-cyan-300">GET /api/v1/account?id={state.inspectedAccountId}</span>
            </p>
            <p className="text-slate-300">
              Session Cookie: <span className="text-slate-200">ev_session=student_01 (accountId: 1001)</span>
            </p>

            <div className="rounded-lg border border-slate-800 bg-slate-900 p-2.5 text-xs">
              {!state.patchDeployed ? (
                <pre className="text-rose-300 whitespace-pre-wrap">
{`// Vulnerable handler (Ownership check miss aayirukku)
app.get('/api/v1/account', (req, res) => {
  return res.json(db.findAccount(req.query.id));
});`}
                </pre>
              ) : (
                <pre className="text-emerald-300 whitespace-pre-wrap">
{`// Patched handler (Session ownership enforced)
app.get('/api/v1/account', (req, res) => {
  if (req.query.id !== req.session.accountId) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  return res.json(db.findAccount(req.session.accountId));
});`}
                </pre>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {!state.patchDeployed ? (
              <button
                type="button"
                onClick={handleDeployPatch}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-2.5 px-4 text-xs transition cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                Deploy Security Patch
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleQueryAccount('1002')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold py-2.5 px-4 text-xs transition cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                {state.postPatchTested
                  ? 'Re-test Mudinjiduchu (403 Verified!)'
                  : 'Patch Check Panna ?accountId=1002 Test Pannu'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
