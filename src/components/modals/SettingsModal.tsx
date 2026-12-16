import { useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { COMPANY_NAME } from '../../data/curriculum';
import type { StudentProgress } from '../../types/lab';
import {
  EXPORT_FILENAME,
  exportProgressToFile,
  validateImportedProgress,
} from '../../utils/storage';

interface SettingsModalProps {
  progress: StudentProgress;
  onClose: () => void;
  onImportProgress: (imported: StudentProgress) => void;
  onResetProgress: () => void;
}

export function SettingsModal({
  progress,
  onClose,
  onImportProgress,
  onResetProgress,
}: SettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    exportProgressToFile(progress);
    setStatusMessage({
      type: 'success',
      text: `Super! "${EXPORT_FILENAME}" backup file download aayiduchu.`,
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result));
        const validation = validateImportedProgress(parsed);
        if (!validation.valid) {
          setStatusMessage({
            type: 'error',
            text: `Schema check fail aayiduchu: ${validation.error}`,
          });
          return;
        }
        onImportProgress(validation.data);
        setStatusMessage({
          type: 'success',
          text: `Semma! ${validation.data.studentName} progress restore aayiduchu (${validation.data.completedDays.length}/7 labs, ${validation.data.totalScore} XP).`,
        });
      } catch {
        setStatusMessage({
          type: 'error',
          text: 'JSON file thappa irukku bro! Valid EV Cyber Academy backup file upload pannunga.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
              {COMPANY_NAME}
            </p>
            <h2 className="text-base font-bold text-white">
              Settings & Data Backup
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
            aria-label="Settings close pannu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {statusMessage && (
            <div
              className={`rounded-xl border p-3 flex items-start gap-2.5 text-xs ${
                statusMessage.type === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          {/* Export */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Progress Export Pannu (.json)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Unnoda profile, XP, mudicha labs & hint state-a JSON file-a save panniko.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-4 py-2 text-xs shrink-0 transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export Progress (.json)
            </button>
          </div>

          {/* Import */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Progress Import Pannu (.json)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Mobile or desktop-la save panna JSON backup file-a upload panni restore pannu.
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 text-xs shrink-0 transition cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Import Progress (.json)
            </button>
          </div>

          {/* Reset */}
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
            {!confirmReset ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-rose-300">
                    Progress Reset Pannu
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Browser localStorage ellaame clear panni fresh-a start pannum.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/50 bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 font-semibold px-4 py-2 text-xs shrink-0 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Pannu
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-rose-200 font-medium">
                  Sure-a Reset Pannalama? Intha browser-la save aana ella progress-um delete aagidum. Venumna first JSON Export eduthuko!
                </p>
                <div className="flex items-center gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-700 cursor-pointer"
                  >
                    Venaam, Cancel
                  </button>
                  <button
                    type="button"
                    onClick={onResetProgress}
                    className="rounded-lg bg-rose-600 hover:bg-rose-500 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Aama, Clear Pannidu
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
