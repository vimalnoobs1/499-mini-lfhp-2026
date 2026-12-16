import { useState, type FormEvent } from 'react';
import { CornerDownLeft, Terminal } from 'lucide-react';

export interface TerminalChip {
  label: string;
  command: string;
  disabled?: boolean;
}

interface CommandChipsTerminalProps {
  title: string;
  prompt: string;
  history: string[];
  chips: TerminalChip[];
  onRunCommand: (command: string) => void;
  variant?: 'win11' | 'kali';
  placeholder?: string;
}

export function CommandChipsTerminal({
  title,
  prompt,
  history,
  chips,
  onRunCommand,
  variant = 'win11',
  placeholder = 'Command type pannu illa keezha irukura chip-a tap pannu...',
}: CommandChipsTerminalProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;
    onRunCommand(cmd);
    setInput('');
  };

  const isKali = variant === 'kali';

  return (
    <div
      className={`rounded-xl border overflow-hidden ${
        isKali
          ? 'border-emerald-500/30 bg-[#050811]'
          : 'border-slate-700 bg-slate-950'
      }`}
    >
      {/* Terminal Header */}
      <div
        className={`px-3 py-2 border-b flex items-center justify-between text-xs font-mono ${
          isKali
            ? 'bg-slate-900/90 border-emerald-500/20 text-emerald-300'
            : 'bg-slate-900 border-slate-800 text-sky-300'
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Terminal className="w-3.5 h-3.5" />
          {title}
        </span>
        <span className="text-[10px] text-slate-400">Interactive Shell</span>
      </div>

      {/* Terminal Output */}
      <div className="p-3 font-mono text-[11px] sm:text-xs space-y-1.5 max-h-56 overflow-y-auto custom-scrollbar text-slate-200">
        {history.length === 0 ? (
          <p className="text-slate-500">
            {prompt} Ready! Keezha irukura Command Chip tap pannu illa type pannu.
          </p>
        ) : (
          history.map((line, idx) => (
            <pre
              key={idx}
              className="whitespace-pre-wrap break-words leading-relaxed font-mono"
            >
              {line}
            </pre>
          ))
        )}
      </div>

      {/* Command Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-800/90 bg-slate-900/50 px-3 py-2 flex items-center gap-2"
      >
        <span
          className={`font-mono text-xs shrink-0 ${
            isKali ? 'text-emerald-400' : 'text-sky-400'
          }`}
        >
          {prompt}
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none min-w-0"
        />
        <button
          type="submit"
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
            isKali
              ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40'
              : 'bg-sky-500/20 text-sky-200 hover:bg-sky-500/30 border border-sky-500/40'
          }`}
        >
          Run Pannu
          <CornerDownLeft className="w-3 h-3" />
        </button>
      </form>

      {/* Mobile-First Clickable Command Chips */}
      <div className="border-t border-slate-800/80 bg-slate-950/90 px-3 py-2.5">
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
          Tap Panna Command Chips
        </p>
        <div className="flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <button
              key={chip.command}
              type="button"
              onClick={() => onRunCommand(chip.command)}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition cursor-pointer ${
                chip.disabled
                  ? 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                  : isKali
                    ? 'border-emerald-500/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200'
                    : 'border-sky-500/40 bg-sky-500/15 hover:bg-sky-500/25 text-sky-200'
              }`}
            >
              $ {chip.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
