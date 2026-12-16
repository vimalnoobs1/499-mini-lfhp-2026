import type {
  AllLabsState,
  DayNumber,
  StudentProgress,
} from '../types/lab';

export const STORAGE_KEY = 'ev_cyber_academy_progress_v1';
export const EXPORT_FILENAME = 'ev-cyber-academy-progress.json';

export function createInitialLabsState(): AllLabsState {
  return {
    1: {
      incidents: {},
      hats: {},
    },
    2: {
      processes: [
        {
          id: 'proc-sys',
          name: 'ev_kernel_core.sys',
          ramPercent: 16,
          ramGb: 1.28,
          isSystem: true,
          terminated: false,
        },
        {
          id: 'proc-1',
          name: 'RenderEngine_Temp.exe',
          ramPercent: 34,
          ramGb: 2.72,
          terminated: false,
        },
        {
          id: 'proc-2',
          name: 'BrowserTab_Flood.exe',
          ramPercent: 28,
          ramGb: 2.24,
          terminated: false,
        },
        {
          id: 'proc-3',
          name: 'Telemetry_Dump.exe',
          ramPercent: 20,
          ramGb: 1.6,
          terminated: false,
        },
      ],
      ramUpgraded: false,
      powerCycled: false,
      volatilityAnswer: '',
    },
    3: {
      ranIpconfig: false,
      ranNslookup: false,
      ranArp: false,
      blockedRogueMac: false,
      commandHistory: [],
    },
    4: {
      ranNetstat: false,
      testedHttpLogin: false,
      httpsEnabled: false,
      testedHttpsLogin: false,
      lastUsername: 'analyst_demo',
      commandHistory: [],
    },
    5: {
      ranLs: false,
      chmodApplied: false,
      ranGrep: false,
      submittedFlag: '',
      flagVerified: false,
      commandHistory: [],
    },
    6: {
      scopeAuthorized: false,
      ranNmap: false,
      selectedPorts: [],
      riskLevel: '',
      remediation: '',
      reportSubmitted: false,
      commandHistory: [],
    },
    7: {
      loggedIn: false,
      activeTab: 'login',
      inspectedAccountId: '1001',
      idorObserved: false,
      devtoolsInspected: false,
      patchDeployed: false,
      postPatchTested: false,
    },
  };
}

export function createInitialProgress(studentName: string): StudentProgress {
  return {
    schemaVersion: 1,
    studentName: studentName.trim(),
    roleBadge: 'Junior Security Analyst',
    totalScore: 0,
    activeDay: 1,
    completedDays: [],
    unlockedHints: [],
    completionDates: {},
    labs: createInitialLabsState(),
    logs: [
      {
        id: `log-init-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        day: 1,
        level: 'info',
        message: `${studentName.trim()} profile ready aayiduchu (Junior Security Analyst)!`,
      },
    ],
  };
}

export function loadProgress(): StudentProgress | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    const validated = validateImportedProgress(parsed);
    return validated.valid ? validated.data : null;
  } catch {
    return null;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function exportProgressToFile(progress: StudentProgress): void {
  const payload = JSON.stringify(progress, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = EXPORT_FILENAME;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

const VALID_DAYS = new Set<number>([1, 2, 3, 4, 5, 6, 7]);

export function validateImportedProgress(
  input: unknown
): { valid: true; data: StudentProgress } | { valid: false; error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, error: 'Backup file JSON object-a irukkanum bro.' };
  }

  const obj = input as Record<string, unknown>;

  if (
    typeof obj.studentName !== 'string' ||
    obj.studentName.trim().length < 2
  ) {
    return {
      valid: false,
      error: '"studentName" miss aaguthu illa 2 letters-ku kammiya irukku.',
    };
  }

  if (typeof obj.totalScore !== 'number' || obj.totalScore < 0) {
    return { valid: false, error: '"totalScore" value invalid-a irukku.' };
  }

  if (!Array.isArray(obj.completedDays)) {
    return { valid: false, error: '"completedDays" array miss aaguthu.' };
  }

  const sanitizedCompletedDays: DayNumber[] = [];
  for (const d of obj.completedDays) {
    if (typeof d !== 'number' || !VALID_DAYS.has(d)) {
      return {
        valid: false,
        error: `"completedDays"-la day number "${String(d)}" thappa irukku.`,
      };
    }
    if (!sanitizedCompletedDays.includes(d as DayNumber)) {
      sanitizedCompletedDays.push(d as DayNumber);
    }
  }

  if (!obj.labs || typeof obj.labs !== 'object' || Array.isArray(obj.labs)) {
    return { valid: false, error: '"labs" state object miss aaguthu.' };
  }

  const rawLabs = obj.labs as Record<string, unknown>;
  for (const dayKey of ['1', '2', '3', '4', '5', '6', '7']) {
    if (!rawLabs[dayKey] || typeof rawLabs[dayKey] !== 'object') {
      return {
        valid: false,
        error: `Day ${dayKey} lab state file-la illa.`,
      };
    }
  }

  const defaults = createInitialLabsState();
  const mergedLabs: AllLabsState = {
    1: { ...defaults[1], ...(rawLabs['1'] as Partial<AllLabsState[1]>) },
    2: {
      ...defaults[2],
      ...(rawLabs['2'] as Partial<AllLabsState[2]>),
      processes: Array.isArray((rawLabs['2'] as Partial<AllLabsState[2]>).processes)
        ? (rawLabs['2'] as AllLabsState[2]).processes
        : defaults[2].processes,
    },
    3: { ...defaults[3], ...(rawLabs['3'] as Partial<AllLabsState[3]>) },
    4: { ...defaults[4], ...(rawLabs['4'] as Partial<AllLabsState[4]>) },
    5: { ...defaults[5], ...(rawLabs['5'] as Partial<AllLabsState[5]>) },
    6: { ...defaults[6], ...(rawLabs['6'] as Partial<AllLabsState[6]>) },
    7: { ...defaults[7], ...(rawLabs['7'] as Partial<AllLabsState[7]>) },
  };

  const activeDayRaw =
    typeof obj.activeDay === 'number' && VALID_DAYS.has(obj.activeDay)
      ? (obj.activeDay as DayNumber)
      : 1;

  const sanitizedUnlockedHints: DayNumber[] = [];
  if (obj.unlockedHints !== undefined) {
    if (!Array.isArray(obj.unlockedHints)) {
      return {
        valid: false,
        error: '"unlockedHints" field array-a irukkanum.',
      };
    }
    for (const h of obj.unlockedHints) {
      if (typeof h !== 'number' || !VALID_DAYS.has(h)) {
        return {
          valid: false,
          error: `"unlockedHints"-la day number "${String(h)}" thappa irukku.`,
        };
      }
      if (!sanitizedUnlockedHints.includes(h as DayNumber)) {
        sanitizedUnlockedHints.push(h as DayNumber);
      }
    }
  }

  const completionDates: Partial<Record<DayNumber, string>> = {};
  if (obj.completionDates && typeof obj.completionDates === 'object') {
    const rawDates = obj.completionDates as Record<string, unknown>;
    for (const day of sanitizedCompletedDays) {
      const val = rawDates[String(day)];
      if (typeof val === 'string') {
        completionDates[day] = val;
      }
    }
  }

  const logs = Array.isArray(obj.logs)
    ? obj.logs.slice(-50)
    : [];

  return {
    valid: true,
    data: {
      schemaVersion: 1,
      studentName: obj.studentName.trim(),
      roleBadge:
        typeof obj.roleBadge === 'string' && obj.roleBadge.trim()
          ? obj.roleBadge.trim()
          : 'Junior Security Analyst',
      totalScore: Math.max(0, Math.floor(obj.totalScore)),
      activeDay: activeDayRaw,
      completedDays: sanitizedCompletedDays.sort((a, b) => a - b),
      unlockedHints: sanitizedUnlockedHints.sort((a, b) => a - b),
      completionDates,
      labs: mergedLabs,
      logs,
    },
  };
}
