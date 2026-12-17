import type { DayNumber } from '../types/lab';

export const MENTOR_NAME = 'Kavya';
export const WHATSAPP_NUMBER = '9789459354';
export const WHATSAPP_URL =
  'https://wa.me/919789459354?text=Vanakkam%20EV%20Cyber%20Academy!%20Enaku%207-Day%20Virtual%20Lab-la%20doubt%20irukku.';

export interface MentorReply {
  answer: string;
  suggestions: string[];
}

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  dayHint?: DayNumber;
  answer: string;
  suggestions: string[];
}

const TOPICS: KnowledgeTopic[] = [
  {
    id: 'day1-cia',
    dayHint: 1,
    keywords: [
      'cia',
      'confidentiality',
      'integrity',
      'availability',
      'soc-101',
      'soc-102',
      'soc-103',
      'triage',
      'day 1',
      'day1',
    ],
    answer:
      'Day 1 (SOC_Triage.exe) romba simple bro!\n• SOC-101 (Payroll CSV public leak): Data veliya pona **Confidentiality** breach.\n• SOC-102 (Invoice bank account mathitanga): Data tamper aana **Integrity** breach.\n• SOC-103 (Traffic flood-ala portal down): Service stop aana **Availability** breach.',
    suggestions: [
      'White, Black, Grey Hat epdi match panrathu?',
      'Day 1 Verify & Submit epdi panrathu?',
      'Day 2-la enna pannanum?',
    ],
  },
  {
    id: 'day1-hats',
    dayHint: 1,
    keywords: ['white hat', 'black hat', 'grey hat', 'hacker', 'role', 'roles', 'hat'],
    answer:
      'Hacker Roles easy trick:\n• **White Hat**: Company written permission vaangi bugs fix panna help pannuvanga.\n• **Black Hat**: Permission illama thiruduvanga / malware poduvanga.\n• **Grey Hat**: Munnaadiye permission illama check panni, approm owner kitta report pannuvanga.',
    suggestions: [
      'CIA Triad answers enna?',
      'Verify button enga irukku?',
      'XP epdi calculate aaguthu?',
    ],
  },
  {
    id: 'day2-ram',
    dayHint: 2,
    keywords: [
      'ram',
      'taskmgr',
      'end task',
      'motherboard',
      'slot',
      '8gb',
      '40%',
      '98%',
      'day 2',
      'day2',
    ],
    answer:
      'Day 2 (TaskMgr_Pro.exe)-la RAM load 98%-la irukkum:\n1. First 3 heavy dummy apps (`RenderEngine_Temp.exe`, `BrowserTab_Flood.exe`, `Telemetry_Dump.exe`)-ku **End Task** kudunga (`ev_kernel_core.sys` OS Core, atha close panna theva illa).\n2. Motherboard Slot B1-la **+ Install 8GB RAM Stick** click pannunga. Total 16GB aagi load 40%-ku keezha varum!',
    suggestions: [
      'RAM vs Disk Volatility test enna panrathu?',
      'Power Cut click panna enna aagum?',
      'Day 3 Networking-la enna task?',
    ],
  },
  {
    id: 'day2-volatility',
    dayHint: 2,
    keywords: ['volatility', 'volatile', 'disk', 'ssd', 'power cut', 'reboot'],
    answer:
      'RAM vs Disk Volatility test:\n• **Simulate Power Cut** button click pannunga.\n• RAM-la iruntha session token wipe aagidum, aana SSD Disk data safe-a irukkum.\n• Keezha **"RAM = Volatile (Erase aagum) · Disk = Non-Volatile"** option select pannunga!',
    suggestions: [
      'Day 2 RAM load 40%-ku keezha varala?',
      'Day 3 CMD commands enna?',
      'Verify & Submit pannalama?',
    ],
  },
  {
    id: 'day3-network',
    dayHint: 3,
    keywords: [
      'ipconfig',
      'nslookup',
      'arp',
      'netmap',
      'rogue',
      'mac',
      'firewall',
      'day 3',
      'day3',
      'de:ad',
    ],
    answer:
      'Day 3 (CMD + NetMap) steps:\n1. Terminal keezha irukura **ipconfig /all** and **nslookup evbank.local** Command Chips-a tap pannunga.\n2. NetMap-la `Unknown-Node-X` rogue device theriyum — athoda MAC `DE:AD:BE:EF:42:09`.\n3. Firewall panel-la antha MAC-a pottu **Firewall-la MAC Block Pannu** click pannunga!',
    suggestions: [
      'nslookup evbank.local enna IP kaatum?',
      'Day 4-la enna pannanum?',
      'Mobile-la Mission panel enga paakurathu?',
    ],
  },
  {
    id: 'day4-http',
    dayHint: 4,
    keywords: [
      'netstat',
      'packet',
      'sniffer',
      'minibrowser',
      'http',
      'https',
      '443',
      'port 80',
      'tls',
      'ssl',
      'day 4',
      'day4',
    ],
    answer:
      'Day 4 (PacketSniffer + MiniBrowser) steps:\n1. First **netstat -ano** chip tap panni Port 80 & 443 paarunga.\n2. MiniBrowser-la HTTPS **OFF (80)**-la irukkumpodhu **Dummy Login Anuppu** click pannunga — PacketSniffer-la red color plain-text password leak theriyum.\n3. Approm **HTTPS (Port 443 SSL/TLS)** toggle **ON** panni marubadiyum login anupunga — green encrypted packet varum!',
    suggestions: [
      'Port 80-kum Port 443-kum enna difference?',
      'Day 5 Kali Linux commands enna?',
      'Certificate eppo unlock aagum?',
    ],
  },
  {
    id: 'day5-linux',
    dayHint: 5,
    keywords: [
      'kali',
      'ls',
      'chmod',
      '600',
      'salary',
      'grep',
      'flag',
      'day 5',
      'day5',
      'notes',
    ],
    answer:
      'Day 5 (Kali Terminal) steps:\n1. **ls -la** chip tap pannunga (`salary_2026.txt` 777 open-a irukkum).\n2. **chmod 600 salary_2026.txt** tap panni owner-only `-rw-------`-a lock pannunga.\n3. **grep -rn "FLAG" notes/** tap panna `FLAG{EV_KALI_GREP_MASTER_2026}` kidaikum — atha **Lab Flag Submit Pannu** box-la pottu submit pannunga!',
    suggestions: [
      'chmod 600 na enna artham?',
      'Day 6 Nmap scan lock aayirukka?',
      'Day 7 EV Bank finale enna?',
    ],
  },
  {
    id: 'day6-nmap',
    dayHint: 6,
    keywords: [
      'nmap',
      'scope',
      'authorized',
      'audit',
      '10.10.20.5',
      '21',
      '80',
      'ftp',
      'remediation',
      'day 6',
      'day6',
    ],
    answer:
      'Day 6 (Nmap + Audit Pad) steps:\n1. First **Authorized Scope Permission** checkbox tick pannunga (ethical hacking rule!).\n2. Approm **nmap -sV 10.10.20.5** run pannunga — Port `21 (FTP)` & Port `80 (HTTP)` open-a kaatum.\n3. Audit Pad-la Ports **21** & **80**, Risk **High**, and **Legacy FTP stop panni SFTP + HTTPS/Apache patch** remediation select panni submit pannunga!',
    suggestions: [
      'Scope tick pannama scan panna enna aagum?',
      'Day 7 IDOR bug epdi find panrathu?',
      '7 labs-um mudicha enna kidaikum?',
    ],
  },
  {
    id: 'day7-evbank',
    dayHint: 7,
    keywords: [
      'ev bank',
      'evbank',
      'idor',
      '1001',
      '1002',
      'devtools',
      'patch',
      '403',
      'day 7',
      'day7',
    ],
    answer:
      'Day 7 (EV Bank Finale) full guide:\n1. **Login** tab-la `student_01` pottu sign in pannunga.\n2. **Account Dashboard**-la `?accountId=1002 (IDOR Test Pannu)` click panna vera customer record open aagum (IDOR vulnerability!).\n3. **DevTools Inspector** tab-la poi **Deploy Security Patch** click pannunga.\n4. Marubadiyum `?accountId=1002` test panna **HTTP 403 Forbidden** varum — approm Verify & Submit pannunga!',
    suggestions: [
      'IDOR na enna bro?',
      'Certificate unlock aagala, enna reason?',
      'Certificate PNG epdi download panrathu?',
    ],
  },
  {
    id: 'certificate-xp',
    keywords: ['certificate', 'png', 'download', 'xp', 'score', 'hint', 'unlock', 'lock', '7/7'],
    answer:
      'Certificate & XP Rules:\n• Ovvoru Day lab-um Verify panna **+100 XP** kidaikum (Motha 700 XP).\n• Hint open panna **-10 XP** kuraiyum (minimum 0 XP).\n• Day 1 to Day 7 **ella 7 labs-um** clear aana aprm thaan **Executive Certificate (1200x850 PNG)** unlock aagum!',
    suggestions: [
      'Enna labs pending irukku-nu enga paakurathu?',
      'Progress JSON backup epdi edukurathu?',
      'Mentor WhatsApp contact number enna?',
    ],
  },
  {
    id: 'backup-settings',
    keywords: [
      'json',
      'export',
      'import',
      'backup',
      'save',
      'reset',
      'settings',
      'dashboard',
      'mobile',
      'tab',
    ],
    answer:
      'Backup & Mobile Tips:\n• Progress browser `localStorage`-la auto-save aaguthu.\n• Vera device-ku maatha **Settings -> Export Progress (.json)** download panni, puthu device-la **Import Progress (.json)** upload pannalam.\n• Mobile-la mela irukura **[ Virtual PC Screen ]** & **[ Mission & Verify ]** tabs use pannunga!',
    suggestions: [
      'Active day lab-ku help venum',
      'Certificate eppo unlock aagum?',
      'Doubt clear aagala, WhatsApp contact pannalama?',
    ],
  },
  {
    id: 'whatsapp-contact',
    keywords: [
      'whatsapp',
      'contact',
      'call',
      'phone',
      'sir',
      'mentor',
      'human',
      'doubt',
      'doubts',
      'support',
      '9789459354',
    ],
    answer:
      'Innum doubt irukka bro? Kavala padatha! Mela irukura **WhatsApp: 9789459354** button-a tap panni direct-a EV Cyber Academy team kitta kekalam.',
    suggestions: [
      'Day 1 to Day 7 lab overview sollu',
      'Certificate eppo unlock aagum?',
      'JSON backup epdi edukurathu?',
    ],
  },
];

export function getInitialMentorGreeting(activeDay: DayNumber): MentorReply {
  const dayQuickQuestion: Record<DayNumber, string> = {
    1: 'Day 1 CIA Triad & Hacker Roles help pannu',
    2: 'Day 2 RAM 40%-ku keezha epdi korakurathu?',
    3: 'Day 3 Rogue MAC epdi block panrathu?',
    4: 'Day 4 HTTP vs HTTPS PacketSniffer help pannu',
    5: 'Day 5 chmod 600 & FLAG grep epdi panrathu?',
    6: 'Day 6 Nmap & Audit Pad answers enna?',
    7: 'Day 7 EV Bank IDOR & Patch steps sollu',
  };

  return {
    answer: `Vanakkam Analyst! En peru **${MENTOR_NAME}**, naan unnoda EV AI Mentor. Ippo nee **Day ${activeDay}** lab-la irukka. Entha doubt irunthalum kelu, udane solve pannalam!`,
    suggestions: [
      dayQuickQuestion[activeDay],
      'Certificate eppo unlock aagum?',
      'JSON backup & XP rules enna?',
    ],
  };
}

export function getMentorResponse(
  query: string,
  activeDay: DayNumber
): MentorReply {
  const lower = query.toLowerCase().trim();

  if (!lower) {
    return getInitialMentorGreeting(activeDay);
  }

  if (
    lower.includes('intha lab') ||
    lower.includes('current') ||
    lower.includes('active day') ||
    lower === 'help' ||
    (lower.includes('epdi panrathu') && !/day\s*[1-7]/.test(lower))
  ) {
    const dayTopic = TOPICS.find((t) => t.dayHint === activeDay);
    if (dayTopic) {
      return {
        answer: dayTopic.answer,
        suggestions: dayTopic.suggestions,
      };
    }
  }

  if (lower.includes('overview') || lower.includes('a to z') || lower.includes('ella day')) {
    return {
      answer:
        'EV-OS 7-Day Roadmap:\n• Day 1: SOC_Triage (CIA & Hats)\n• Day 2: TaskMgr_Pro (RAM <40% & Volatility)\n• Day 3: CMD + NetMap (ipconfig, nslookup, Firewall MAC block)\n• Day 4: PacketSniffer (Port 80 HTTP leak -> Port 443 HTTPS)\n• Day 5: Kali Linux (ls -la, chmod 600, grep FLAG)\n• Day 6: Nmap Scope Gate + Audit Pad (Ports 21 & 80)\n• Day 7: EV Bank IDOR + DevTools Patch -> Certificate!',
      suggestions: [
        `Day ${activeDay} detailed steps sollu`,
        'Certificate eppo unlock aagum?',
        'Doubts iruntha WhatsApp contact pannalama?',
      ],
    };
  }

  let bestTopic: KnowledgeTopic | null = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (lower.includes(kw)) {
        score += kw.length > 4 ? 3 : 2;
      }
    }
    if (topic.dayHint === activeDay && score > 0) {
      score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return {
      answer: bestTopic.answer,
      suggestions: bestTopic.suggestions,
    };
  }

  const activeDayTopic = TOPICS.find((t) => t.dayHint === activeDay);
  return {
    answer: `Nalla kelvi bro! Ippo nee **Day ${activeDay}**-la irukka. Keezha irukura topic-a click panni paarunga, illa mela irukura **WhatsApp (${WHATSAPP_NUMBER})** button click panni direct-a team kitta kelunga!`,
    suggestions: activeDayTopic
      ? [
          activeDayTopic.suggestions[0],
          'Day 1 to Day 7 overview sollu',
          'WhatsApp-la mentor contact pannalama?',
        ]
      : [
          'Day 1 to Day 7 overview sollu',
          'Certificate eppo unlock aagum?',
          'WhatsApp-la mentor contact pannalama?',
        ],
  };
}
