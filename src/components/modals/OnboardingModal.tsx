import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, KeyRound, Shield, Terminal } from 'lucide-react';
import { COMPANY_NAME, PROGRAM_TITLE } from '../../data/curriculum';
import { BrandLogo } from '../common/BrandLogo';

const LAB_PASSCODE = 'mini-lfhp-batch-2';

interface OnboardingModalProps {
  onCreateProfile: (fullName: string) => void;
}

export function OnboardingModal({ onCreateProfile }: OnboardingModalProps) {
  const [fullName, setFullName] = useState('');
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError('Unnoda Full Name enter pannu bro (at least 2 letters irukkanum).');
      return;
    }

    if (passcode.trim() !== LAB_PASSCODE) {
      setError('Batch Passcode thappu bro! Correct passcode potta thaan lab open aagum.');
      return;
    }

    onCreateProfile(trimmedName);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/70 px-6 py-5 flex items-center gap-3.5">
          <BrandLogo className="h-12 w-12" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              {COMPANY_NAME}
            </p>
            <h1 className="text-base font-bold text-white leading-snug">
              {PROGRAM_TITLE}
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="rounded-xl bg-slate-800/70 border border-slate-700/60 p-3.5 flex items-start gap-3">
            <Terminal className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
            <p className="text-xs text-slate-300 leading-relaxed">
              Vanakkam! <span className="font-semibold text-white">EV-OS</span> 7-day virtual cyber range-ku welcome. Unnoda{' '}
              <span className="text-cyan-300 font-medium">Junior Security Analyst</span> profile start panna Full Name matrum Batch Passcode enter pannu.
            </p>
          </div>

          <div>
            <label
              htmlFor="student-full-name"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              Unnoda Full Name
            </label>
            <input
              id="student-full-name"
              type="text"
              autoFocus
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Certificate-la varra mathiri Full Name type pannu"
              className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
            />
          </div>

          <div>
            <label
              htmlFor="batch-passcode"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              Batch Passcode
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="batch-passcode"
                type={showPasscode ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Batch passcode enter pannu"
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 pl-10 pr-10 py-2.5 text-sm font-mono text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
              />
              <button
                type="button"
                onClick={() => setShowPasscode((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                aria-label={showPasscode ? 'Passcode hide pannu' : 'Passcode show pannu'}
              >
                {showPasscode ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold py-2.5 px-4 text-sm transition cursor-pointer"
          >
            <Shield className="w-4 h-4" />
            Verify Panni Lab Open Pannu
          </button>
        </form>
      </div>
    </div>
  );
}
