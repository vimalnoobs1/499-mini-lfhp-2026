import { COMPANY_NAME, PROGRAM_TITLE } from '../../data/curriculum';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-4 py-2.5 text-center text-[11px] text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-1">
      <span className="font-semibold text-slate-300">{COMPANY_NAME}</span>
      <span>
        {PROGRAM_TITLE} · Controlled Local Practice Lab Environment
      </span>
    </footer>
  );
}
