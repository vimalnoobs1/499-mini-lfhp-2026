import type {
  AllLabsState,
  CIACategory,
  DayMeta,
  DayNumber,
  DayTaskCheck,
  HackerHat,
} from '../types/lab';

export const COMPANY_NAME = 'EV CYBER ACADEMY PRIVATE LIMITED';
export const LOGO_URL =
  'https://i.ibb.co/kkqMPrJ/Whats-App-Image-2026-12-06-at-2-20-01-AM.jpg';
export const PROGRAM_TITLE = '7-Day Ethical Hacking Foundation Program';
export const XP_PER_LAB = 100;
export const HINT_COST_XP = 10;
export const MAX_TOTAL_XP = 700;

export const DAYS_META: DayMeta[] = [
  {
    day: 1,
    shortTitle: 'Basics',
    title: 'Cybersecurity Basics & Triage',
    appName: 'SOC_Triage.exe',
    osTheme: 'win11',
    osLabel: 'Windows 11 Corporate',
    managerDialogue:
      'Welcome onboard Analyst! Triage desk full-a alerts irukku—first CIA Triad and hacker roles-a correct-a classify pannidunga!',
    hint:
      'Data leak aana Confidentiality, data change aana Integrity, server down aana Availability. Permission vaangi test panna White Hat; thiruttuthanam panna Black Hat; permission illama check panni report panna Grey Hat.',
    objectiveSummary:
      '3 security incident cards-a Confidentiality, Integrity, or Availability-nu classify pannunga, approm White, Black, Grey Hat roles-a match pannunga.',
  },
  {
    day: 2,
    shortTitle: 'RAM & OS',
    title: 'Hardware, Memory & OS',
    appName: 'TaskMgr_Pro.exe',
    osTheme: 'win11',
    osLabel: 'Windows 11 Corporate',
    managerDialogue:
      'Dei RAM ah podu da appo thaan apps handle panna mudiyum!',
    hint:
      'First 3 heavy dummy .exe apps-ku End Task kudunga, approm Slot B1-la +8GB RAM stick install pannunga! Last-a Simulate Power Cut click panni RAM volatile-nu confirm pannunga.',
    objectiveSummary:
      'Heavy dummy apps-a close panni, +8GB RAM stick install pannunga (load < 40% varanum), approm RAM vs Disk volatility test mudinga.',
  },
  {
    day: 3,
    shortTitle: 'Network & FW',
    title: 'Networking & Firewall',
    appName: 'CMD + NetMap',
    osTheme: 'win11',
    osLabel: 'Windows 11 Corporate',
    managerDialogue:
      'Office LAN-la unknown device vandhurukku pola! ipconfig /all, nslookup run panni antha rogue MAC-a Firewall-la block pannu!',
    hint:
      'ipconfig /all and nslookup evbank.local chips-a tap pannunga. NetMap-la DE:AD:BE:EF:42:09 rogue MAC irukku—athai Firewall panel-la Block pannunga.',
    objectiveSummary:
      'Local IP config check panni, evbank.local DNS resolve pannunga, approm NetMap-la theriyura unauthorized MAC-a Firewall-la block pannunga.',
  },
  {
    day: 4,
    shortTitle: 'HTTP & TLS',
    title: 'Ports, HTTP & TLS Encryption',
    appName: 'PacketSniffer + MiniBrowser',
    osTheme: 'win11',
    osLabel: 'Windows 11 Corporate',
    managerDialogue:
      'Aiyo! Login credentials plain-text-la Port 80 vazhiya poguthu! PacketSniffer-la catch panni immediate-a Port 443 HTTPS-ku switch pannu!',
    hint:
      'First netstat -ano run pannunga. MiniBrowser-la HTTPS OFF-la oru login send panni red capture paarunga; approm HTTPS ON (443) panni thirumba login send pannunga.',
    objectiveSummary:
      'netstat -ano run panni open ports paarunga, HTTP Port 80 plain-text leak capture pannunga, approm Port 443 SSL/TLS ON panni traffic encrypt pannunga.',
  },
  {
    day: 5,
    shortTitle: 'Kali Linux',
    title: 'Linux Permissions & Grep',
    appName: 'Kali Terminal',
    osTheme: 'kali',
    osLabel: 'Kali Linux Security',
    managerDialogue:
      'Inniki Kali-ku shift aayachu! Salary file 777 open-a irukku—chmod 600 pottu lock pannitu, notes folder-la irukura FLAG-a grep panni edu!',
    hint:
      'ls -la, chmod 600 salary_2026.txt, matrum grep -rn "FLAG" notes/ chips-a order-a tap pannunga. Output-la vara FLAG{...} string-a copy panni submit pannunga.',
    objectiveSummary:
      'ls -la pottu permissions check pannunga, salary_2026.txt-a chmod 600-la lock pannunga, approm grep use panni hidden lab flag eduthu submit pannunga.',
  },
  {
    day: 6,
    shortTitle: 'Nmap & Audit',
    title: 'Authorized Recon & Audit',
    appName: 'Nmap + Audit Pad',
    osTheme: 'kali',
    osLabel: 'Kali Linux Security',
    managerDialogue:
      'Ethics first! Scope authorization tick pannama scan panna koodathu. Permission lock clear pannitu nmap -sV run panni Audit Report submit pannu!',
    hint:
      'First Authorized Scope checkbox tick pannunga, approm nmap -sV 10.10.20.5 run pannunga. Audit Pad-la Ports 21 & 80, High risk, and SFTP/HTTPS remediation select pannunga.',
    objectiveSummary:
      'Authorized Scope Permission tick panni, nmap -sV 10.10.20.5 run pannunga, approm Ports 21 & 80 Vulnerability Report submit pannunga.',
  },
  {
    day: 7,
    shortTitle: 'EV Bank Finale',
    title: 'Security Tools & EV Bank Patch',
    appName: 'EV Bank Local Training App',
    osTheme: 'kali',
    osLabel: 'Kali Linux Security',
    managerDialogue:
      'Final boss mission! Namma EV Bank training portal-la IDOR bug irukku. DevTools-la trace panni security patch deploy pannuna Certificate unlock aagum!',
    hint:
      'Login pannitu Dashboard-la ?accountId=1002 test pannunga. Approm DevTools Inspector tab-ku poi Deploy Security Patch click pannitu thirumba 1002 check pannunga.',
    objectiveSummary:
      'EV Bank local training portal-la login panni, IDOR flaw-a test pannunga, DevTools-la inspect panni security patch deploy pannunga.',
  },
];

export interface Day1Incident {
  id: string;
  code: string;
  title: string;
  description: string;
  answer: CIACategory;
}

export const DAY1_INCIDENTS: Day1Incident[] = [
  {
    id: 'inc-1',
    code: 'SOC-101',
    title: 'Payroll File Public-a Leak Aayiduchu',
    description:
      'Encryption illatha internal payroll CSV file oru public folder-la thavara vachutanga; unauthorized aalunga employee salary details-a padichutanga.',
    answer: 'Confidentiality',
  },
  {
    id: 'inc-2',
    code: 'SOC-102',
    title: 'Vendor Bank Account Details Change Aayiduchu',
    description:
      'Database-la iruntha supplier invoice record-a attacker mathi, payout pogura bank account number-a maathitanga.',
    answer: 'Integrity',
  },
  {
    id: 'inc-3',
    code: 'SOC-103',
    title: 'Flood Traffic-ala Portal Down Aayiduchu',
    description:
      'Automated flood requests web server-a jam pannathala, real staff yarume portal-kulla login panna mudiyala.',
    answer: 'Availability',
  },
];

export interface Day1HatScenario {
  id: string;
  scenario: string;
  answer: HackerHat;
}

export const DAY1_HAT_SCENARIOS: Day1HatScenario[] = [
  {
    id: 'hat-1',
    scenario:
      'Company kitta written authorization vaangi, system bugs-a kandupudichu safe-a fix panna report pannuvanga.',
    answer: 'White Hat',
  },
  {
    id: 'hat-2',
    scenario:
      'Permission illama system-kulla pugunthu confidential data thiruduvanga allathu malware poduvanga.',
    answer: 'Black Hat',
  },
  {
    id: 'hat-3',
    scenario:
      'Munnaadiye permission vaangama network-a probe panni, bug therinjathum owner kitta solluvanga.',
    answer: 'Grey Hat',
  },
];

export const DAY3_ROGUE_DEVICE = {
  name: 'Unknown-Node-X',
  ip: '192.168.10.99',
  mac: 'DE:AD:BE:EF:42:09',
  vendor: 'Unregistered NIC',
};

export const DAY5_LAB_FLAG = 'FLAG{EV_KALI_GREP_MASTER_2026}';

export function getDayMeta(day: DayNumber): DayMeta {
  return DAYS_META.find((d) => d.day === day) ?? DAYS_META[0];
}

export function calculateDay2RamPercent(
  processes: AllLabsState[2]['processes'],
  ramUpgraded: boolean
): number {
  const totalRamGb = ramUpgraded ? 16 : 8;
  const usedGb = processes
    .filter((p) => !p.terminated)
    .reduce((sum, p) => sum + p.ramGb, 0);
  return Math.min(100, Math.round((usedGb / totalRamGb) * 100));
}

export function getDayChecklist(day: DayNumber, labs: AllLabsState): DayTaskCheck[] {
  switch (day) {
    case 1: {
      const s = labs[1];
      const allIncidentsCorrect = DAY1_INCIDENTS.every(
        (inc) => s.incidents[inc.id] === inc.answer
      );
      const allHatsCorrect = DAY1_HAT_SCENARIOS.every(
        (h) => s.hats[h.id] === h.answer
      );
      const anyAttempted =
        Object.values(s.incidents).some(Boolean) ||
        Object.values(s.hats).some(Boolean);
      return [
        {
          id: 'd1-start',
          label: 'SOC_Triage.exe-la review start pannunga',
          completed: anyAttempted,
        },
        {
          id: 'd1-cia',
          label: '3 CIA Triad incident cards-um correct-a classify pannunga',
          completed: allIncidentsCorrect,
        },
        {
          id: 'd1-hats',
          label: 'White, Black, Grey Hat roles-a correct-a match pannunga',
          completed: allHatsCorrect,
        },
      ];
    }
    case 2: {
      const s = labs[2];
      const dummyTasksEnded = s.processes
        .filter((p) => !p.isSystem)
        .every((p) => p.terminated);
      const ramPct = calculateDay2RamPercent(s.processes, s.ramUpgraded);
      return [
        {
          id: 'd2-kill',
          label: 'TaskMgr_Pro.exe-la ella heavy dummy apps-kum End Task kudunga',
          completed: dummyTasksEnded,
        },
        {
          id: 'd2-ram',
          label: 'Motherboard Slot B1-la +8GB RAM stick install pannunga',
          completed: s.ramUpgraded,
        },
        {
          id: 'd2-load',
          label: `RAM load 40%-ku keezha kondu vanga (ippo ${ramPct}%)`,
          completed: ramPct < 40,
        },
        {
          id: 'd2-vol',
          label: 'Power-cut test run panni RAM vs Disk volatility confirm pannunga',
          completed: s.powerCycled && s.volatilityAnswer === 'ram-volatile',
        },
      ];
    }
    case 3: {
      const s = labs[3];
      return [
        {
          id: 'd3-ip',
          label: 'CMD-la ipconfig /all run pannunga',
          completed: s.ranIpconfig,
        },
        {
          id: 'd3-dns',
          label: 'CMD-la nslookup evbank.local run pannunga',
          completed: s.ranNslookup,
        },
        {
          id: 'd3-fw',
          label: `Firewall-la rogue MAC (${DAY3_ROGUE_DEVICE.mac}) block pannunga`,
          completed: s.blockedRogueMac,
        },
      ];
    }
    case 4: {
      const s = labs[4];
      return [
        {
          id: 'd4-netstat',
          label: 'netstat -ano run panni active ports check pannunga',
          completed: s.ranNetstat,
        },
        {
          id: 'd4-http',
          label: 'HTTP (Port 80)-la dummy login anuppi red alert paarunga',
          completed: s.testedHttpLogin,
        },
        {
          id: 'd4-tls',
          label: 'HTTPS (Port 443 SSL/TLS) ON pannunga',
          completed: s.httpsEnabled,
        },
        {
          id: 'd4-https',
          label: 'Port 443 encrypted login packet stream-a verify pannunga',
          completed: s.testedHttpsLogin,
        },
      ];
    }
    case 5: {
      const s = labs[5];
      return [
        {
          id: 'd5-ls',
          label: 'ls -la run panni file permissions check pannunga',
          completed: s.ranLs,
        },
        {
          id: 'd5-chmod',
          label: 'chmod 600 salary_2026.txt pottu file-a lock pannunga',
          completed: s.chmodApplied,
        },
        {
          id: 'd5-grep',
          label: 'grep -rn "FLAG" notes/ run panni flag thedunga',
          completed: s.ranGrep,
        },
        {
          id: 'd5-flag',
          label: 'Kidaicha lab flag-a submit pannunga',
          completed: s.flagVerified,
        },
      ];
    }
    case 6: {
      const s = labs[6];
      return [
        {
          id: 'd6-auth',
          label: 'Authorized Scope Permission checkbox tick pannunga',
          completed: s.scopeAuthorized,
        },
        {
          id: 'd6-nmap',
          label: 'nmap -sV 10.10.20.5 scan run pannunga',
          completed: s.ranNmap,
        },
        {
          id: 'd6-report',
          label: 'Ports 21 & 80 Vulnerability Report correct-a submit pannunga',
          completed: s.reportSubmitted,
        },
      ];
    }
    case 7: {
      const s = labs[7];
      return [
        {
          id: 'd7-login',
          label: 'evbank.local training portal-la login pannunga',
          completed: s.loggedIn,
        },
        {
          id: 'd7-idor',
          label: 'accountId 1002 query panni IDOR weakness check pannunga',
          completed: s.idorObserved,
        },
        {
          id: 'd7-devtools',
          label: 'DevTools-la vulnerable API response inspect pannunga',
          completed: s.devtoolsInspected,
        },
        {
          id: 'd7-patch',
          label: 'Security Patch deploy panni 403 block verify pannunga',
          completed: s.patchDeployed && s.postPatchTested,
        },
      ];
    }
  }
}

export function isDayVerified(day: DayNumber, labs: AllLabsState): boolean {
  return getDayChecklist(day, labs).every((item) => item.completed);
}
