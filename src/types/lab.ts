export type DayNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type OSTheme = 'win11' | 'kali';

export type CIACategory = 'Confidentiality' | 'Integrity' | 'Availability';
export type HackerHat = 'White Hat' | 'Black Hat' | 'Grey Hat';

export interface Day1State {
  incidents: Record<string, CIACategory | ''>;
  hats: Record<string, HackerHat | ''>;
}

export interface Day2Process {
  id: string;
  name: string;
  ramPercent: number;
  ramGb: number;
  isSystem?: boolean;
  terminated: boolean;
}

export interface Day2State {
  processes: Day2Process[];
  ramUpgraded: boolean;
  powerCycled: boolean;
  volatilityAnswer: 'ram-volatile' | 'disk-volatile' | '';
}

export interface Day3State {
  ranIpconfig: boolean;
  ranNslookup: boolean;
  ranArp: boolean;
  blockedRogueMac: boolean;
  commandHistory: string[];
}

export interface Day4State {
  ranNetstat: boolean;
  testedHttpLogin: boolean;
  httpsEnabled: boolean;
  testedHttpsLogin: boolean;
  lastUsername: string;
  commandHistory: string[];
}

export interface Day5State {
  ranLs: boolean;
  chmodApplied: boolean;
  ranGrep: boolean;
  submittedFlag: string;
  flagVerified: boolean;
  commandHistory: string[];
}

export interface Day6State {
  scopeAuthorized: boolean;
  ranNmap: boolean;
  selectedPorts: number[];
  riskLevel: 'Low' | 'Medium' | 'High' | '';
  remediation: string;
  reportSubmitted: boolean;
  commandHistory: string[];
}

export interface Day7State {
  loggedIn: boolean;
  activeTab: 'login' | 'dashboard' | 'devtools';
  inspectedAccountId: string;
  idorObserved: boolean;
  devtoolsInspected: boolean;
  patchDeployed: boolean;
  postPatchTested: boolean;
}

export interface AllLabsState {
  1: Day1State;
  2: Day2State;
  3: Day3State;
  4: Day4State;
  5: Day5State;
  6: Day6State;
  7: Day7State;
}

export interface ConsoleLogEntry {
  id: string;
  timestamp: string;
  day: DayNumber;
  level: 'info' | 'success' | 'warn' | 'error';
  message: string;
}

export interface StudentProgress {
  schemaVersion: 1;
  studentName: string;
  roleBadge: string;
  totalScore: number;
  activeDay: DayNumber;
  completedDays: DayNumber[];
  unlockedHints: DayNumber[];
  completionDates: Partial<Record<DayNumber, string>>;
  labs: AllLabsState;
  logs: ConsoleLogEntry[];
}

export interface DayTaskCheck {
  id: string;
  label: string;
  completed: boolean;
}

export interface DayMeta {
  day: DayNumber;
  shortTitle: string;
  title: string;
  appName: string;
  osTheme: OSTheme;
  osLabel: string;
  managerDialogue: string;
  hint: string;
  objectiveSummary: string;
}
