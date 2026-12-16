import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bot,
  MessageCircle,
  PhoneCall,
  Send,
  Smile,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  getInitialMentorGreeting,
  getMentorResponse,
  MENTOR_NAME,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from '../../data/mentorKnowledge';
import type { DayNumber, DayTaskCheck } from '../../types/lab';

interface AIMentorWidgetProps {
  activeDay: DayNumber;
  checklist: DayTaskCheck[];
  completedDaysCount: number;
}

interface ChatMessage {
  id: string;
  sender: 'mentor' | 'student';
  text: string;
  voiceText?: string;
}

const TASK_CHEERS = [
  {
    text: 'Haha! Super da! Intha step semmaya mudichita — keep going!',
    voice: 'Haha! Super da! Intha step semmaya mudichita, keep going!',
  },
  {
    text: 'Hehe, super! Mass pannita analyst, adutha step polam!',
    voice: 'Hehe, super! Mass pannita analyst, adutha step polam!',
  },
  {
    text: 'Aha! Semma super! Correct track-la fast-a poitu irukka!',
    voice: 'Aha! Semma super! Correct track la fast ah poitu irukka!',
  },
];

function playCheerChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5 bright chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const start = ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 600);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

function selectFemaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  const preferredPatterns = [
    /en[-_]in.*(female|neerja|heera|raveena|aditi|kavya|priya|veena)/i,
    /(neerja|heera|raveena|aditi|veena|samantha|victoria|karen|moira|tessa|fiona|zira|aria|jenny|ava|allison|google uk english female)/i,
    /female/i,
    /en[-_]in/i,
    /^en/i,
  ];

  for (const pattern of preferredPatterns) {
    const match = voices.find(
      (v) => pattern.test(v.name) || pattern.test(v.lang)
    );
    if (match) return match;
  }

  return voices[0];
}

export function AIMentorWidget({
  activeDay,
  checklist,
  completedDaysCount,
}: AIMentorWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Default = Voice ON
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cheerToast, setCheerToast] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const initial = getInitialMentorGreeting(activeDay);
    return [
      {
        id: 'mentor-welcome',
        sender: 'mentor',
        text: initial.answer,
        voiceText: initial.voiceText,
      },
    ];
  });
  const [suggestions, setSuggestions] = useState<string[]>(
    () => getInitialMentorGreeting(activeDay).suggestions
  );

  const endRef = useRef<HTMLDivElement | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speakTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const prevDayRef = useRef<DayNumber>(activeDay);
  const prevCompletedTaskIdsRef = useRef<Set<string>>(
    new Set(checklist.filter((c) => c.completed).map((c) => c.id))
  );
  const prevCompletedDaysCountRef = useRef<number>(completedDaysCount);
  const cheerIndexRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      if (speakTimerRef.current) window.clearTimeout(speakTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stopSpeaking = useCallback(() => {
    if (speakTimerRef.current) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setIsSpeaking(false);
  }, []);

  const speakNaturalVoice = useCallback(
    (spokenScript: string, forceUnmuted = false, cheerfulTone = false) => {
      if (isMuted && !forceUnmuted) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      if (!spokenScript.trim()) return;

      const synth = window.speechSynthesis;
      if (speakTimerRef.current) {
        window.clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }

      const startSpeak = () => {
        if (synth.paused) {
          synth.resume();
        }
        const utterance = new SpeechSynthesisUtterance(spokenScript);
        utteranceRef.current = utterance;

        const voices = voicesRef.current.length
          ? voicesRef.current
          : synth.getVoices();
        const femaleVoice = selectFemaleVoice(voices);
        if (femaleVoice) {
          utterance.voice = femaleVoice;
          utterance.lang = femaleVoice.lang;
        } else {
          utterance.lang = 'en-IN';
        }

        // Cheerful, warm female voice call tone
        utterance.pitch = cheerfulTone ? 1.22 : 1.15;
        utterance.rate = cheerfulTone ? 1.03 : 0.98;
        utterance.volume = 1;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => {
          utteranceRef.current = null;
          setIsSpeaking(false);
        };
        utterance.onerror = () => {
          utteranceRef.current = null;
          setIsSpeaking(false);
        };

        synth.speak(utterance);
      };

      if (synth.speaking || synth.pending) {
        synth.cancel();
        speakTimerRef.current = window.setTimeout(startSpeak, 70);
      } else {
        startSpeak();
      }
    },
    [isMuted]
  );

  const triggerCheer = useCallback(
    (displayText: string, voiceLine: string) => {
      setCheerToast(displayText);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setCheerToast(null);
      }, 4500);

      setMessages((prev) => [
        ...prev,
        {
          id: `cheer-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'mentor',
          text: displayText,
          voiceText: voiceLine,
        },
      ]);

      if (!isMuted) {
        playCheerChime();
        window.setTimeout(() => {
          speakNaturalVoice(voiceLine, false, true);
        }, 180);
      }
    },
    [isMuted, speakNaturalVoice]
  );

  // Detect newly completed task(s) on the current day and celebrate!
  useEffect(() => {
    const currentCompletedIds = new Set(
      checklist.filter((c) => c.completed).map((c) => c.id)
    );

    // Day switched: sync baseline without cheering
    if (prevDayRef.current !== activeDay) {
      prevDayRef.current = activeDay;
      prevCompletedTaskIdsRef.current = currentCompletedIds;
      const initial = getInitialMentorGreeting(activeDay);
      setSuggestions(initial.suggestions);
      return;
    }

    const newlyCompleted = checklist.filter(
      (c) => c.completed && !prevCompletedTaskIdsRef.current.has(c.id)
    );
    prevCompletedTaskIdsRef.current = currentCompletedIds;

    if (newlyCompleted.length === 0) return;

    const allDoneNow =
      checklist.length > 0 && checklist.every((c) => c.completed);

    if (allDoneNow) {
      triggerCheer(
        `Hahaha! Super analyst! Day ${activeDay} ella tasks-um mudichita! Ippo "Verify & Submit Pannu" click panni +100 XP eduthuko!`,
        `Hahaha! Super analyst! Day ${activeDay} ella tasks um mudichita! Ippo Verify and Submit button click panni 100 XP eduthuko!`
      );
    } else {
      const pick = TASK_CHEERS[cheerIndexRef.current % TASK_CHEERS.length];
      cheerIndexRef.current += 1;
      triggerCheer(pick.text, pick.voice);
    }
  }, [activeDay, checklist, triggerCheer]);

  // Detect newly verified day (+100 XP)
  useEffect(() => {
    const prevCount = prevCompletedDaysCountRef.current;
    prevCompletedDaysCountRef.current = completedDaysCount;

    if (completedDaysCount === prevCount + 1) {
      const msg =
        completedDaysCount === 7
          ? 'Hahaha! Semma mass da! Ella 7 labs-um clear pannita! Unnoda Executive Certificate ready!'
          : `Hahaha! Semma super da! +100 XP kidaichirukku (${completedDaysCount}/7 Labs Clear)! Keep rocking!`;
      const voice =
        completedDaysCount === 7
          ? 'Hahaha! Semma mass da! Ella 7 labs um clear pannita! Unnoda Executive Certificate ippo ready!'
          : `Hahaha! Semma super da! 100 XP kidaichirukku! Keep rocking analyst!`;
      triggerCheer(msg, voice);
    }
  }, [completedDaysCount, triggerCheer]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleOpenMentor = () => {
    setIsOpen(true);
    setCheerToast(null);
    const lastMentorMsg = [...messages]
      .reverse()
      .find((m) => m.sender === 'mentor');
    if (lastMentorMsg && !isMuted) {
      speakNaturalVoice(lastMentorMsg.voiceText ?? lastMentorMsg.text);
    }
  };

  const handleCloseMentor = () => {
    stopSpeaking();
    setIsOpen(false);
  };

  const handleToggleMute = () => {
    if (!isMuted) {
      stopSpeaking();
      setIsMuted(true);
    } else {
      setIsMuted(false);
      const lastMentorMsg = [...messages]
        .reverse()
        .find((m) => m.sender === 'mentor');
      if (lastMentorMsg) {
        speakNaturalVoice(lastMentorMsg.voiceText ?? lastMentorMsg.text, true);
      }
    }
  };

  const askMentor = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const studentMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'student',
      text: trimmed,
    };

    const reply = getMentorResponse(trimmed, activeDay);
    const mentorMsg: ChatMessage = {
      id: `m-${Date.now() + 1}`,
      sender: 'mentor',
      text: reply.answer,
      voiceText: reply.voiceText,
    };

    setMessages((prev) => [...prev, studentMsg, mentorMsg]);
    setSuggestions(reply.suggestions);
    setInput('');

    if (!isMuted) {
      speakNaturalVoice(reply.voiceText);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askMentor(input);
  };

  return (
    <>
      {/* Smiling Kavya Cheer Toast when chat is minimized */}
      {!isOpen && cheerToast && (
        <div className="fixed bottom-20 right-4 z-40 max-w-[300px] sm:max-w-xs rounded-2xl border border-emerald-400/50 bg-slate-900/95 backdrop-blur-md p-3 shadow-2xl shadow-emerald-500/20 flex items-start gap-2.5 animate-bounce">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shrink-0">
            <Smile className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold text-emerald-300">
              {MENTOR_NAME} AI · Super!
            </p>
            <p className="text-xs text-slate-100 leading-snug mt-0.5">
              {cheerToast}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheerToast(null)}
            className="text-slate-400 hover:text-white p-0.5 cursor-pointer"
            aria-label="Cheer close pannu"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating AI Mentor Trigger Icon */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpenMentor}
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold px-4 py-3 shadow-xl shadow-cyan-500/25 border border-white/20 transition cursor-pointer"
          aria-label={`${MENTOR_NAME} AI Mentor Open Pannu`}
        >
          {isSpeaking ? (
            <Smile className="w-5 h-5 animate-bounce" />
          ) : (
            <Bot className="w-5 h-5" />
          )}
          <span className="text-xs sm:text-sm">{MENTOR_NAME} AI · Doubts?</span>
        </button>
      )}

      {/* AI Mentor Voice & Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-4 sm:right-4 sm:w-[395px] z-40 rounded-2xl border border-cyan-500/40 bg-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[84vh]">
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${
                  isSpeaking
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300 animate-pulse'
                    : 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300'
                }`}
              >
                {isSpeaking ? (
                  <PhoneCall className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                  {MENTOR_NAME} · EV AI Mentor
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-300">
                    <Sparkles className="w-2.5 h-2.5" />
                    Day {activeDay}
                  </span>
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  {isSpeaking
                    ? `${MENTOR_NAME} voice call-la pesuraanga...`
                    : isMuted
                      ? 'Voice Muted · Text Mode'
                      : 'Voice Call Ready · Thanglish Mentor'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleToggleMute}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold border transition cursor-pointer ${
                  isMuted
                    ? 'border-slate-700 bg-slate-800 text-slate-300 hover:text-white'
                    : 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                }`}
                title={isMuted ? 'Voice Unmute Pannu' : 'Voice Mute Pannu'}
                aria-label={isMuted ? 'Voice Unmute Pannu' : 'Voice Mute Pannu'}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Mute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Voice</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCloseMentor}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
                aria-label="AI Mentor close pannu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Voice Call Wave Strip when speaking */}
          {isSpeaking && !isMuted && (
            <div className="px-3.5 py-1.5 bg-cyan-950/60 border-b border-cyan-500/25 flex items-center justify-between text-[11px] text-cyan-200">
              <span className="inline-flex items-center gap-2 font-medium">
                <span className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-2 bg-emerald-400 animate-bounce" />
                  <span className="w-0.5 h-3 bg-cyan-400 animate-bounce" />
                  <span className="w-0.5 h-1.5 bg-emerald-400 animate-bounce" />
                </span>
                {MENTOR_NAME} Live Voice Call...
              </span>
              <button
                type="button"
                onClick={stopSpeaking}
                className="text-[10px] font-semibold text-rose-300 hover:text-rose-200 underline cursor-pointer"
              >
                Stop Speaking
              </button>
            </div>
          )}

          {/* WhatsApp Support Banner Button */}
          <div className="px-3.5 py-2 bg-emerald-950/50 border-b border-emerald-500/25 flex items-center justify-between gap-2">
            <span className="text-[11px] text-emerald-200 font-medium">
              Innum doubt irukka?
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-2.5 py-1 text-[11px] transition shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp: {WHATSAPP_NUMBER}
            </a>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3.5 space-y-2.5 bg-slate-950/60 min-h-[210px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'student' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'student'
                      ? 'bg-cyan-500 text-slate-950 font-medium rounded-br-none'
                      : 'bg-slate-800/90 border border-slate-700/80 text-slate-100 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Dynamic Context-Aware Suggestion Chips */}
          <div className="px-3.5 py-2.5 border-t border-slate-800 bg-slate-900/95 space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-400">
              Suggested Questions (Tap Pannu)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askMentor(q)}
                  className="text-left rounded-lg border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 px-2.5 py-1 text-[11px] font-medium transition cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-800 bg-slate-950 px-3 py-2.5 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`${MENTOR_NAME} kitta unnoda doubt kelu...`}
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 p-2 transition cursor-pointer shrink-0"
              aria-label="Question send pannu"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
