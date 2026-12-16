import { useState } from 'react';
import { Ban, Network, ShieldAlert, ShieldCheck } from 'lucide-react';
import { DAY3_ROGUE_DEVICE } from '../../data/curriculum';
import type { Day3State } from '../../types/lab';
import { CommandChipsTerminal } from './CommandChips';

interface Day3LabProps {
  state: Day3State;
  onChange: (next: Day3State) => void;
  onLog: (level: 'info' | 'success' | 'warn' | 'error', message: string) => void;
}

const NETWORK_NODES = [
  { name: 'Corp-Gateway', ip: '192.168.10.1', mac: '00:1A:2B:3C:4D:01' },
  { name: 'Analyst-PC', ip: '192.168.10.45', mac: '00:1A:2B:3C:4D:45' },
  { name: 'File-Server', ip: '192.168.10.10', mac: '00:1A:2B:3C:4D:10' },
];

export function Day3Lab({ state, onChange, onLog }: Day3LabProps) {
  const [macInput, setMacInput] = useState(DAY3_ROGUE_DEVICE.mac);
  const [fwError, setFwError] = useState('');

  const handleRunCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim();
    const lower = cmd.toLowerCase();
    let output = '';
    const nextState = { ...state };

    if (lower === 'ipconfig /all' || lower === 'ipconfig') {
      output = [
        `C:\\Users\\Analyst> ${cmd}`,
        'Ethernet adapter CorpNet0:',
        '   Host Name . . . . . . . . . : EV-CORP-WS01',
        '   Physical Address. . . . . . : 00-1A-2B-3C-4D-45',
        '   IPv4 Address. . . . . . . . : 192.168.10.45(Preferred)',
        '   Subnet Mask . . . . . . . . : 255.255.255.0',
        '   Default Gateway . . . . . . : 192.168.10.1',
        '   DNS Servers . . . . . . . . : 192.168.10.2',
      ].join('\n');
      nextState.ranIpconfig = true;
      onLog('info', 'ipconfig /all run aayiduchu — subnet 192.168.10.0/24 therinjiduchu.');
    } else if (lower === 'nslookup evbank.local') {
      output = [
        `C:\\Users\\Analyst> ${cmd}`,
        'Server:  dns.evcorp.local',
        'Address:  192.168.10.2',
        '',
        'Name:    evbank.local',
        'Address:  10.10.20.5',
      ].join('\n');
      nextState.ranNslookup = true;
      onLog('info', 'nslookup mudinjiduchu: evbank.local -> 10.10.20.5 resolve aayiduchu.');
    } else if (lower === 'arp -a') {
      output = [
        `C:\\Users\\Analyst> ${cmd}`,
        'Interface: 192.168.10.45 --- 0x4',
        '  Internet Address      Physical Address      Type',
        '  192.168.10.1          00-1a-2b-3c-4d-01     dynamic',
        '  192.168.10.10         00-1a-2b-3c-4d-10     dynamic',
        `  ${DAY3_ROGUE_DEVICE.ip}         de-ad-be-ef-42-09     dynamic [UNREGISTERED]`,
      ].join('\n');
      nextState.ranArp = true;
      onLog('warn', `ARP table-la unknown MAC ${DAY3_ROGUE_DEVICE.mac} maatikuchu!`);
    } else {
      output = `C:\\Users\\Analyst> ${cmd}\nCommand thappu bro. ipconfig /all, nslookup evbank.local, illa arp -a use pannunga.`;
    }

    onChange({
      ...nextState,
      commandHistory: [...state.commandHistory, output],
    });
  };

  const handleBlockMac = () => {
    const normalized = macInput.trim().toUpperCase().replace(/-/g, ':');
    if (normalized !== DAY3_ROGUE_DEVICE.mac) {
      setFwError(
        `NetMap-la irukura rogue MAC (${DAY3_ROGUE_DEVICE.mac}) exact-a enter pannunga bro.`
      );
      return;
    }
    setFwError('');
    onChange({
      ...state,
      blockedRogueMac: true,
    });
    onLog(
      'success',
      `Firewall rule pottachu: MAC ${DAY3_ROGUE_DEVICE.mac} full-a BLOCK aayiduchu!`
    );
  };

  return (
    <div className="space-y-4">
      <CommandChipsTerminal
        title="Command Prompt (CMD.exe)"
        prompt="C:\Users\Analyst>"
        variant="win11"
        history={state.commandHistory}
        onRunCommand={handleRunCommand}
        chips={[
          { label: 'ipconfig /all', command: 'ipconfig /all' },
          { label: 'nslookup evbank.local', command: 'nslookup evbank.local' },
          { label: 'arp -a', command: 'arp -a' },
        ]}
      />

      {/* NetMap + Firewall Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2">
            <Network className="w-4 h-4 text-sky-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              NetMap — Local LAN Devices
            </h3>
          </div>

          <div className="space-y-2">
            {NETWORK_NODES.map((node) => (
              <div
                key={node.mac}
                className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-100">{node.name}</p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {node.ip} · {node.mac}
                  </p>
                </div>
                <span className="rounded bg-emerald-500/15 border border-emerald-500/35 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  Safe Device
                </span>
              </div>
            ))}

            {/* Rogue Node */}
            <div
              className={`rounded-lg border px-3 py-2 flex items-center justify-between text-xs ${
                state.blockedRogueMac
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-rose-500/50 bg-rose-500/10'
              }`}
            >
              <div>
                <p className="font-semibold text-white flex items-center gap-1.5">
                  {state.blockedRogueMac ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  )}
                  {DAY3_ROGUE_DEVICE.name}
                </p>
                <p className="font-mono text-[11px] text-slate-300">
                  {DAY3_ROGUE_DEVICE.ip} · {DAY3_ROGUE_DEVICE.mac}
                </p>
              </div>
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                  state.blockedRogueMac
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-rose-500/25 text-rose-200 border border-rose-500/45'
                }`}
              >
                {state.blockedRogueMac ? 'BLOCKED' : 'Rogue Device!'}
              </span>
            </div>
          </div>
        </div>

        {/* Firewall Panel */}
        <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-3.5 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Corporate Firewall — MAC Blocker
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              <span className="font-mono text-slate-200">192.168.10.0/24</span> LAN-la puguntha unauthorized device MAC address-a pottu block pannunga.
            </p>
            <div>
              <label
                htmlFor="rogue-mac-input"
                className="block text-[11px] text-slate-300 font-medium mb-1"
              >
                Block Panna Vendiya MAC Address
              </label>
              <input
                id="rogue-mac-input"
                type="text"
                value={macInput}
                onChange={(e) => {
                  setMacInput(e.target.value);
                  if (fwError) setFwError('');
                }}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-white focus:border-sky-500 focus:outline-none"
              />
              {fwError && <p className="text-[11px] text-rose-400 mt-1">{fwError}</p>}
            </div>
          </div>

          <button
            type="button"
            disabled={state.blockedRogueMac}
            onClick={handleBlockMac}
            className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-semibold transition ${
              state.blockedRogueMac
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 cursor-default'
                : 'bg-rose-500 hover:bg-rose-400 text-white cursor-pointer'
            }`}
          >
            <Ban className="w-3.5 h-3.5" />
            {state.blockedRogueMac
              ? `${DAY3_ROGUE_DEVICE.mac} Block Aayiduchu`
              : 'Firewall-la MAC Block Pannu'}
          </button>
        </div>
      </div>
    </div>
  );
}
