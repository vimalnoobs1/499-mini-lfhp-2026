import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bot,
  MessageCircle,
  Send,
  Smile,
  Sparkles,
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
}

const TASK_CHEERS = [
  'Haha! Super da! Intha step semmaya mudichita — keep going!',
  'Hehe, super! Mass pannita analyst, adutha step polam!',
  'Aha! Semma super! Correct track-la fast-a poitu irukka!',
];

export function AIMentorWidget({
  activeDay,
  checklist,
  completedDaysCount,
}: AIMentorWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [cheerToast, setCheerToast] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const initial = getInitialMentorGreeting(activeDay);
    return [
      {
        id: 'mentor-welcome',
        sender: 'mentor',
        text: initial.answer,
      },
    ];
  });
  const [suggestions, setSuggestions] = useState<string[]>(
    () => getInitialMentorGreeting(activeDay).suggestions
  );

  const endRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const prevDayRef = useRef<DayNumber>(activeDay);
  const prevCompletedTaskIdsRef = useRef<Set<string>>(
    new Set(checklist.filter((c) => c.completed).map((c) => c.id))
  );
  const prevCompletedDaysCountRef = useRef<number>(completedDaysCount);
  const cheerIndexRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerCheer = useCallback((displayText: string) => {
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
      },
    ]);
  }, []);

  // Detect newly completed task(s) on the current day and celebrate
  useEffect(() => {
    const currentCompletedIds = new Set(
      checklist.filter((c) => c.completed).map((c) => c.id)
    );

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
        `Hahaha! Super analyst! Day ${activeDay} ella tasks-um mudichita! Ippo "Verify & Submit Pannu" click panni +100 XP eduthuko!`
      );
    } else {
      const pick = TASK_CHEERS[cheerIndexRef.current % TASK_CHEERS.length];
      cheerIndexRef.current += 1;
      triggerCheer(pick);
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
      triggerCheer(msg);
    }
  }, [completedDaysCount, triggerCheer]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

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
    };

    setMessages((prev) => [...prev, studentMsg, mentorMsg]);
    setSuggestions(reply.suggestions);
    setInput('');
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
          onClick={() => {
            setIsOpen(true);
            setCheerToast(null);
          }}
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold px-4 py-3 shadow-xl shadow-cyan-500/25 border border-white/20 transition cursor-pointer"
          aria-label={`${MENTOR_NAME} AI Mentor Open Pannu`}
        >
          <Bot className="w-5 h-5" />
          <span className="text-xs sm:text-sm">{MENTOR_NAME} AI · Doubts?</span>
        </button>
      )}

      {/* AI Mentor Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-4 sm:right-4 sm:w-[395px] z-40 rounded-2xl border border-cyan-500/40 bg-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[84vh]">
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full border border-cyan-400/40 bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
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
                  Lab Doubts A–Z · Instant Thanglish Help
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
              aria-label="AI Mentor close pannu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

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
