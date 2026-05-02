import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, X } from 'lucide-react';

interface HistoryItem {
  type: 'input' | 'output' | 'error';
  text: string | React.ReactNode;
}

export default function TerminalOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    { type: 'output', text: 'System initialized. Type "help" to see available commands.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'input', text: cmd } as HistoryItem];

    switch (cmd) {
      case 'help':
        newHistory.push({ type: 'output', text: 'Available commands: help, about, skills, clear, exit' });
        break;
      case 'about':
        newHistory.push({ type: 'output', text: 'Digital Engineer & Frontend Developer creating seamless, gamified web experiences with React and raw CSS/Tailwind magic.' });
        break;
      case 'skills':
        newHistory.push({ type: 'output', text: 'React, TypeScript, Node.js, MongoDB, Tailwind CSS, Framer Motion, Lenis, WebGL.' });
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'exit':
        setIsOpen(false);
        break;
      default:
        newHistory.push({ type: 'error', text: `Command not found: ${cmd}` });
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 p-4 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="flex h-[400px] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-white/10 bg-background/80 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 p-3 px-4">
              <div className="flex items-center gap-2 text-sm text-white/50">
                <Terminal size={14} />
                <span className="font-mono text-xs">guest@portfolio ~</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/50 transition-colors hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div
              ref={scrollRef}
              className="scrollbar-hide flex-1 overflow-y-auto p-4 font-mono text-sm"
            >
              {history.map((item, i) => (
                <div
                  key={i}
                  className={`mb-2 ${
                    item.type === 'error'
                      ? 'text-red-400'
                      : item.type === 'input'
                        ? 'text-accent'
                        : 'text-white/80'
                  }`}
                >
                  {item.type === 'input' && <span className="mr-2 opacity-50">&gt;</span>}
                  {item.text}
                </div>
              ))}
              
              <form onSubmit={handleCommand} className="mt-4 flex items-center gap-2">
                <span className="text-accent opacity-50">&gt;</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent text-white outline-none caret-accent placeholder:text-white/20"
                  placeholder="Enter command..."
                  autoComplete="off"
                  spellCheck="false"
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
