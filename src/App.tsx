import { useEffect, useMemo, useState } from 'react';
import {
  getDayChecklist,
  getDayMeta,
  HINT_COST_XP,
  isDayVerified,
  XP_PER_LAB,
} from './data/curriculum';
import type {
  AllLabsState,
  ConsoleLogEntry,
  DayNumber,
  StudentProgress,
} from './types/lab';
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { TopBar, type MobileViewTab } from './components/layout/TopBar';
import { Footer } from './components/layout/Footer';
import { OnboardingModal } from './components/modals/OnboardingModal';
import { DashboardModal } from './components/modals/DashboardModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { CertificateModal } from './components/modals/CertificateModal';
import { VirtualComputerFrame } from './components/os/VirtualComputerFrame';
import { MissionPanel } from './components/os/MissionPanel';
import { AIMentorWidget } from './components/os/AIMentorWidget';
import { Day1Lab } from './components/labs/Day1Lab';
import { Day2Lab } from './components/labs/Day2Lab';
import { Day3Lab } from './components/labs/Day3Lab';
import { Day4Lab } from './components/labs/Day4Lab';
import { Day5Lab } from './components/labs/Day5Lab';
import { Day6Lab } from './components/labs/Day6Lab';
import { Day7Lab } from './components/labs/Day7Lab';

export function App() {
  const [progress, setProgress] = useState<StudentProgress | null>(() =>
    loadProgress()
  );
  const [showDashboard, setShowDashboard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileViewTab>('pc');
  const [verifyError, setVerifyError] = useState('');

  useEffect(() => {
    if (progress) {
      saveProgress(progress);
    }
  }, [progress]);

  const activeDay: DayNumber = progress?.activeDay ?? 1;
  const activeMeta = useMemo(() => getDayMeta(activeDay), [activeDay]);

  const checklist = useMemo(() => {
    if (!progress) return [];
    return getDayChecklist(activeDay, progress.labs);
  }, [progress, activeDay]);

  const allTasksDone = useMemo(() => {
    if (!progress) return false;
    return isDayVerified(activeDay, progress.labs);
  }, [progress, activeDay]);

  const appendLog = (
    day: DayNumber,
    level: ConsoleLogEntry['level'],
    message: string
  ) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const entry: ConsoleLogEntry = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        day,
        level,
        message,
      };
      return {
        ...prev,
        logs: [...prev.logs.slice(-60), entry],
      };
    });
  };

  const updateLabState = <D extends DayNumber>(
    day: D,
    nextDayState: AllLabsState[D]
  ) => {
    setVerifyError('');
    setProgress((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        labs: {
          ...prev.labs,
          [day]: nextDayState,
        },
      };
    });
  };

  const handleSelectDay = (day: DayNumber) => {
    setVerifyError('');
    setMobileTab('pc');
    setProgress((prev) => (prev ? { ...prev, activeDay: day } : prev));
  };

  const handleUnlockHint = () => {
    if (!progress) return;
    if (progress.unlockedHints.includes(activeDay)) return;

    setProgress((prev) => {
      if (!prev || prev.unlockedHints.includes(activeDay)) return prev;
      const nextScore = Math.max(0, prev.totalScore - HINT_COST_XP);
      const entry: ConsoleLogEntry = {
        id: `log-hint-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        day: activeDay,
        level: 'warn',
        message: `Day ${activeDay} hint open aayiduchu (-${HINT_COST_XP} XP). Score: ${nextScore} XP.`,
      };
      return {
        ...prev,
        totalScore: nextScore,
        unlockedHints: [...prev.unlockedHints, activeDay].sort((a, b) => a - b),
        logs: [...prev.logs.slice(-60), entry],
      };
    });
  };

  const handleVerifySubmit = () => {
    if (!progress) return;
    const checks = getDayChecklist(activeDay, progress.labs);
    const incomplete = checks.filter((c) => !c.completed);

    if (incomplete.length > 0) {
      const msg = `First ella mission steps-um mudinga bro (${incomplete[0].label}).`;
      setVerifyError(msg);
      appendLog(activeDay, 'warn', `Verify fail aayiduchu: ${incomplete[0].label}`);
      return;
    }

    setVerifyError('');
    const alreadyCompleted = progress.completedDays.includes(activeDay);
    const todayStr = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    const nextCompletedDays = alreadyCompleted
      ? progress.completedDays
      : [...progress.completedDays, activeDay].sort((a, b) => a - b);

    const nextScore = alreadyCompleted
      ? progress.totalScore
      : progress.totalScore + XP_PER_LAB;

    setProgress((prev) => {
      if (!prev) return prev;
      const entry: ConsoleLogEntry = {
        id: `log-verify-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        day: activeDay,
        level: 'success',
        message: alreadyCompleted
          ? `Day ${activeDay} marubadiyum verify aayiduchu.`
          : `Semma! Day ${activeDay} pass aayiduchu! +${XP_PER_LAB} XP kidaichirukku (Total: ${nextScore} XP).`,
      };
      return {
        ...prev,
        completedDays: nextCompletedDays,
        totalScore: nextScore,
        completionDates: {
          ...prev.completionDates,
          [activeDay]: prev.completionDates[activeDay] ?? todayStr,
        },
        logs: [...prev.logs.slice(-60), entry],
      };
    });

    if (nextCompletedDays.length === 7) {
      setShowCertificate(true);
    }
  };

  const handleCreateProfile = (fullName: string) => {
    const fresh = createInitialProgress(fullName);
    setProgress(fresh);
  };

  const handleImportProgress = (imported: StudentProgress) => {
    setVerifyError('');
    setProgress(imported);
  };

  const handleResetProgress = () => {
    clearProgress();
    setShowSettings(false);
    setShowDashboard(false);
    setShowCertificate(false);
    setVerifyError('');
    setMobileTab('pc');
    setProgress(null);
  };

  const handleOpenCertificate = () => {
    if (progress && progress.completedDays.length === 7) {
      setShowCertificate(true);
    }
  };

  if (!progress) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <OnboardingModal onCreateProfile={handleCreateProfile} />
      </div>
    );
  }

  const isCurrentDayCompleted = progress.completedDays.includes(activeDay);
  const readyToVerify = allTasksDone && !isCurrentDayCompleted;
  const hintUnlocked = progress.unlockedHints.includes(activeDay);
  const completedCount = progress.completedDays.length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <TopBar
        progress={progress}
        mobileTab={mobileTab}
        readyToVerify={readyToVerify}
        onChangeMobileTab={setMobileTab}
        onSelectDay={handleSelectDay}
        onOpenDashboard={() => setShowDashboard(true)}
        onOpenSettings={() => setShowSettings(true)}
        onOpenCertificate={handleOpenCertificate}
      />

      {/* Responsive EV-OS Workspace: 2-tab switch on <768px, split-screen on >=768px */}
      <main className="flex-1 p-3 sm:p-4 lg:p-5 flex flex-col md:flex-row gap-4 min-h-0">
        {/* Left: Virtual Computer Screen */}
        <section
          className={`flex-1 min-w-0 min-h-[460px] md:min-h-[600px] ${
            mobileTab === 'pc' ? 'block' : 'hidden md:block'
          }`}
        >
          <VirtualComputerFrame dayMeta={activeMeta}>
            {activeDay === 1 && (
              <Day1Lab
                state={progress.labs[1]}
                onChange={(next) => updateLabState(1, next)}
                onLog={(lvl, msg) => appendLog(1, lvl, msg)}
              />
            )}
            {activeDay === 2 && (
              <Day2Lab
                state={progress.labs[2]}
                onChange={(next) => updateLabState(2, next)}
                onLog={(lvl, msg) => appendLog(2, lvl, msg)}
              />
            )}
            {activeDay === 3 && (
              <Day3Lab
                state={progress.labs[3]}
                onChange={(next) => updateLabState(3, next)}
                onLog={(lvl, msg) => appendLog(3, lvl, msg)}
              />
            )}
            {activeDay === 4 && (
              <Day4Lab
                state={progress.labs[4]}
                onChange={(next) => updateLabState(4, next)}
                onLog={(lvl, msg) => appendLog(4, lvl, msg)}
              />
            )}
            {activeDay === 5 && (
              <Day5Lab
                state={progress.labs[5]}
                onChange={(next) => updateLabState(5, next)}
                onLog={(lvl, msg) => appendLog(5, lvl, msg)}
              />
            )}
            {activeDay === 6 && (
              <Day6Lab
                state={progress.labs[6]}
                onChange={(next) => updateLabState(6, next)}
                onLog={(lvl, msg) => appendLog(6, lvl, msg)}
              />
            )}
            {activeDay === 7 && (
              <Day7Lab
                state={progress.labs[7]}
                onChange={(next) => updateLabState(7, next)}
                onLog={(lvl, msg) => appendLog(7, lvl, msg)}
              />
            )}
          </VirtualComputerFrame>
        </section>

        {/* Right: Corporate Mission Panel */}
        <div
          className={`md:w-[340px] lg:w-[390px] xl:w-[420px] shrink-0 ${
            mobileTab === 'mission' ? 'block' : 'hidden md:block'
          }`}
        >
          <MissionPanel
            dayMeta={activeMeta}
            checklist={checklist}
            logs={progress.logs}
            isCompleted={isCurrentDayCompleted}
            allTasksDone={allTasksDone}
            completedCount={completedCount}
            hintUnlocked={hintUnlocked}
            feedbackError={verifyError}
            onUnlockHint={handleUnlockHint}
            onVerifySubmit={handleVerifySubmit}
            onNextDay={handleSelectDay}
            onOpenCertificate={handleOpenCertificate}
          />
        </div>
      </main>

      <Footer />

      <AIMentorWidget
        activeDay={activeDay}
        checklist={checklist}
        completedDaysCount={completedCount}
      />

      {showDashboard && (
        <DashboardModal
          progress={progress}
          onClose={() => setShowDashboard(false)}
          onSelectDay={handleSelectDay}
          onOpenCertificate={handleOpenCertificate}
        />
      )}

      {showSettings && (
        <SettingsModal
          progress={progress}
          onClose={() => setShowSettings(false)}
          onImportProgress={handleImportProgress}
          onResetProgress={handleResetProgress}
        />
      )}

      {showCertificate && progress.completedDays.length === 7 && (
        <CertificateModal
          progress={progress}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
}

export default App;
