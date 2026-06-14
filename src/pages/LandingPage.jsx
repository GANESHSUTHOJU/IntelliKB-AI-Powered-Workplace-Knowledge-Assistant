import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  FiArrowRight, FiCpu, FiShield, FiBarChart2, 
  FiMaximize2, FiLayers, FiDatabase, FiServer,
  FiSun, FiMoon, FiCheck, FiCpu as FiCpuIcon 
} from 'react-icons/fi';
import { FaSlack } from 'react-icons/fa';

// Stable particle config — generated once to avoid re-render flicker
const PARTICLE_CONFIG = Array.from({ length: 18 }, (_, idx) => ({
  size: [110, 90, 160, 75, 130, 85, 145, 100, 70, 120, 95, 155, 80, 140, 65, 105, 115, 90][idx],
  left: [8, 22, 41, 58, 74, 88, 14, 32, 50, 67, 83, 96, 5, 28, 46, 62, 78, 93][idx],
  top: [12, 35, 55, 72, 18, 45, 65, 82, 28, 48, 70, 90, 8, 40, 60, 78, 22, 52][idx],
  delay: [0, 1.4, 2.8, 0.7, 2.1, 3.5, 0.3, 1.9, 2.5, 0.5, 3.1, 1.1, 2.3, 0.9, 3.7, 1.7, 0.1, 2.9][idx],
  duration: [22, 18, 26, 20, 24, 19, 28, 21, 25, 17, 23, 27, 19, 24, 22, 20, 26, 18][idx],
  xOffset: [30, -28, 45, -35, 22, -40, 38, -25, 42, -32, 28, -44, 36, -20, 48, -30, 26, -38][idx],
  yOffset: [-35, 40, -28, 32, -42, 25, -38, 44, -22, 36, -46, 28, -34, 42, -26, 38, -44, 30][idx],
  colorIdx: idx % 4,
}));

// Ambient Background Drifting Particles
const FloatingParticles = () => {
  const colors = [
    'bg-blue-500/[0.07] dark:bg-blue-500/[0.09]',
    'bg-indigo-500/[0.07] dark:bg-indigo-500/[0.09]',
    'bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08]',
    'bg-violet-500/[0.06] dark:bg-violet-500/[0.08]',
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {PARTICLE_CONFIG.map((p, idx) => (
        <motion.div
          key={idx}
          className={`absolute rounded-full blur-[80px] ${colors[p.colorIdx]}`}
          style={{ width: p.size, height: p.size, left: `${p.left}%`, top: `${p.top}%` }}
          animate={{
            x: [0, p.xOffset, 0],
            y: [0, p.yOffset, 0],
            scale: [1, 1.18, 1],
          }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

// SVG Circuit Grid with Glowing Data Signals
const DataCircuits = () => {
  // Circuit pulse segments — each path gets an independent animated dot
  const circuits = [
    { path: "M -100 150 L 300 150 L 300 300 L 900 300", total: 1000, speed: 9,  delay: 0,   color: "#3b82f6", opacity: 0.35 },
    { path: "M 350 -100 L 350 250 L 700 250 L 700 900",  total: 900,  speed: 11, delay: 1.5, color: "#6366f1", opacity: 0.30 },
    { path: "M 1900 500 L 1200 500 L 1200 750 L 200 750",total: 1700, speed: 14, delay: 0.8, color: "#3b82f6", opacity: 0.25 },
    { path: "M -50 650 L 400 650 L 400 450 L 1100 450",  total: 1200, speed: 10, delay: 2.2, color: "#a855f7", opacity: 0.28 },
    { path: "M 800 -50 L 800 400 L 1400 400 L 1400 1100",total: 1100, speed: 13, delay: 0.4, color: "#06b6d4", opacity: 0.22 },
    { path: "M 1600 200 L 1000 200 L 1000 600 L 500 600",total: 1300, speed: 12, delay: 3.0, color: "#10b981", opacity: 0.20 },
  ];

  return (
    <svg
      className="absolute inset-0 w-full h-full fill-none pointer-events-none"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <pattern id="circuit-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" stroke="currentColor" strokeWidth="0.6" className="text-slate-300/20 dark:text-slate-700/25" />
          <circle cx="0" cy="0" r="1.2" className="fill-slate-400/20 dark:fill-slate-600/25" />
        </pattern>
        {/* Glow filter for pulse dots */}
        <filter id="pulse-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="pulse-glow-strong" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Base grid */}
      <rect width="100%" height="100%" fill="url(#circuit-grid)" />

      {/* Circuit path tracks (faint) */}
      {circuits.map((c, i) => (
        <path key={`track-${i}`} d={c.path} stroke={c.color} strokeWidth="0.8" opacity={c.opacity * 0.5} strokeLinecap="round" />
      ))}

      {/* Animated pulse segments traveling along paths */}
      {circuits.map((c, i) => (
        <motion.path
          key={`pulse-${i}`}
          d={c.path}
          stroke={c.color}
          strokeWidth="2"
          opacity={c.opacity + 0.15}
          strokeLinecap="round"
          filter="url(#pulse-glow)"
          initial={{ pathLength: 0, strokeDasharray: `${c.total * 0.12} ${c.total}`, strokeDashoffset: c.total }}
          animate={{ strokeDashoffset: -c.total }}
          transition={{ duration: c.speed, repeat: Infinity, ease: "linear", delay: c.delay }}
        />
      ))}

      {/* Secondary faster micro-pulses */}
      {circuits.slice(0, 3).map((c, i) => (
        <motion.path
          key={`micro-${i}`}
          d={c.path}
          stroke={c.color}
          strokeWidth="3.5"
          opacity={c.opacity * 0.7}
          strokeLinecap="round"
          filter="url(#pulse-glow-strong)"
          initial={{ pathLength: 0, strokeDasharray: `${c.total * 0.04} ${c.total}`, strokeDashoffset: c.total * 0.6 }}
          animate={{ strokeDashoffset: -c.total }}
          transition={{ duration: c.speed * 0.65, repeat: Infinity, ease: "linear", delay: c.delay + c.speed * 0.3 }}
        />
      ))}
    </svg>
  );
};

// Stable token config — prevents random values from shifting on re-render
const TOKEN_CONFIG = [
  { text: "cosine: 0.98",   left: 6,   top: 15, delay: 0,    dur: 16, rx: 10,  ry: -38, rot: 4  },
  { text: "PDF Ingestion",  left: 16,  top: 32, delay: 1.2,  dur: 19, rx: -14, ry: 42,  rot: -3 },
  { text: "active_users",   left: 27,  top: 8,  delay: 2.4,  dur: 15, rx: 18,  ry: -30, rot: 6  },
  { text: "DOCX parsing",   left: 38,  top: 55, delay: 0.6,  dur: 21, rx: -10, ry: 35,  rot: -5 },
  { text: "RAG: OK ✓",      left: 51,  top: 22, delay: 3.0,  dur: 17, rx: 12,  ry: -44, rot: 3  },
  { text: "[0.15,−0.36,…]", left: 63,  top: 72, delay: 1.8,  dur: 20, rx: -16, ry: 28,  rot: -4 },
  { text: "@Slack API",     left: 74,  top: 38, delay: 0.3,  dur: 14, rx: 22,  ry: -32, rot: 7  },
  { text: "auth: JWT",      left: 84,  top: 14, delay: 2.1,  dur: 18, rx: -8,  ry: 40,  rot: -2 },
  { text: "#benefits",      left: 9,   top: 68, delay: 1.5,  dur: 22, rx: 16,  ry: -26, rot: 5  },
  { text: "#engineering",   left: 45,  top: 82, delay: 2.7,  dur: 16, rx: -20, ry: 36,  rot: -6 },
  { text: "indexation",     left: 58,  top: 48, delay: 0.9,  dur: 19, rx: 10,  ry: -42, rot: 3  },
  { text: "vectorDB",       left: 88,  top: 60, delay: 3.3,  dur: 15, rx: -12, ry: 30,  rot: -4 },
  { text: "cos: 0.97",      left: 30,  top: 78, delay: 1.1,  dur: 20, rx: 20,  ry: -28, rot: 5  },
  { text: "embed(384d)",    left: 70,  top: 88, delay: 2.5,  dur: 17, rx: -18, ry: 22,  rot: -3 },
  { text: "LLM: gpt-4o",    left: 93,  top: 28, delay: 0.7,  dur: 23, rx: 8,   ry: -36, rot: 6  },
  { text: "chunk_size=512", left: 20,  top: 92, delay: 3.6,  dur: 18, rx: -14, ry: 32,  rot: -5 },
];

const SemanticTokens = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {TOKEN_CONFIG.map((t, idx) => (
        <motion.div
          key={idx}
          className="absolute px-2 py-0.5 bg-white/30 dark:bg-slate-900/25 border border-slate-300/30 dark:border-slate-700/35 rounded-md text-[8.5px] font-mono font-semibold text-slate-500/60 dark:text-slate-400/55 select-none shadow-sm backdrop-blur-[1px]"
          style={{ left: `${t.left}%`, top: `${t.top}%` }}
          animate={{
            y: [0, t.ry, 0],
            x: [0, t.rx, 0],
            rotate: [0, t.rot, 0],
            opacity: [0.12, 0.52, 0.12],
            scale: [0.95, 1.08, 0.95],
          }}
          transition={{ duration: t.dur, repeat: Infinity, delay: t.delay, ease: "easeInOut" }}
        >
          {t.text}
        </motion.div>
      ))}
    </div>
  );
};

// RAG Search & Citations Simulator Data
const simulationSteps = [
  {
    query: "What is the hybrid work model guidelines?",
    source: [
      { name: "Remote Work Policies 2026.docx", page: "Page 2", color: "bg-red-400" },
      { name: "Employee Handbook.pdf", page: "Page 11", color: "bg-blue-400" }
    ],
    answer: "Full-time employees must collaborate in the primary office at least 2 days per week. Core sync hours are set to 10:00 AM - 4:00 PM EST daily. Home office reimbursement provides up to $500.",
    health: "98%",
    latency: "0.9s"
  },
  {
    query: "Where are the staging DB VPN credentials?",
    source: [
      { name: "Remote Access standards.pdf", page: "Page 4", color: "bg-purple-400" }
    ],
    answer: "Staging database VPN credentials are listed inside the Remote Access standards file on page 4. Remember, staging databases require multi-factor verification for all active developer profiles.",
    health: "94%",
    latency: "1.2s"
  },
  {
    query: "How do I query document summaries in Slack?",
    source: [
      { name: "Slack bot user guide.docx", page: "Page 6", color: "bg-emerald-400" }
    ],
    answer: "You can query documents in Slack by typing the `/ask [question]` command or tagging `@IntelliKB`. Direct messages also let you run `/summarize [document_name]` for executive summaries.",
    health: "96%",
    latency: "0.8s"
  }
];

// Interactive RAG Simulator Widget
const RAGSimulator = () => {
  const [stepIdx, setStepIdx] = useState(0);
  const [typedQuery, setTypedQuery] = useState("");
  const [simState, setSimState] = useState("typing"); // typing, searching, answering, complete
  const [typedAnswer, setTypedAnswer] = useState("");

  const activeStep = simulationSteps[stepIdx];

  useEffect(() => {
    let timer;
    if (simState === "typing") {
      let charIdx = 0;
      setTimeout(() => {
        setTypedQuery("");
        setTypedAnswer("");
      }, 0);
      const fullQuery = activeStep.query;
      
      const interval = setInterval(() => {
        setTypedQuery((prev) => prev + fullQuery[charIdx]);
        charIdx++;
        if (charIdx === fullQuery.length) {
          clearInterval(interval);
          timer = setTimeout(() => setSimState("searching"), 800);
        }
      }, 45);
      return () => clearInterval(interval);
    } else if (simState === "searching") {
      timer = setTimeout(() => {
        setSimState("answering");
      }, 1400);
    } else if (simState === "answering") {
      let wordIdx = 0;
      const words = activeStep.answer.split(" ");
      setTimeout(() => {
        setTypedAnswer("");
      }, 0);
      
      const interval = setInterval(() => {
        setTypedAnswer((prev) => prev + (prev ? " " : "") + words[wordIdx]);
        wordIdx++;
        if (wordIdx === words.length) {
          clearInterval(interval);
          timer = setTimeout(() => setSimState("complete"), 2500);
        }
      }, 70);
      return () => clearInterval(interval);
    } else if (simState === "complete") {
      timer = setTimeout(() => {
        setStepIdx((prev) => (prev + 1) % simulationSteps.length);
        setSimState("typing");
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [simState, stepIdx, activeStep.answer, activeStep.query]);

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-900 bg-white/80 dark:bg-slate-950/70 overflow-hidden shadow-2xl p-2 md:p-3 max-w-5xl mx-auto bg-gradient-to-tr from-brand-blue/5 to-white dark:to-slate-950 backdrop-blur-md">
      {/* Top Browser Bar */}
      <div className="py-2.5 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-900">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-red-500 rounded-full opacity-60" />
          <span className="w-2 h-2 bg-yellow-500 rounded-full opacity-60" />
          <span className="w-2 h-2 bg-green-500 rounded-full opacity-60" />
        </div>
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono ml-2">sandbox.intellikb.ai/rag-simulation</span>
        <div className="w-4" />
      </div>

      <div className="flex bg-slate-50/50 dark:bg-slate-900/10 min-h-[360px] md:min-h-[420px] text-left">
        {/* Sidebar Mock */}
        <div className="hidden sm:flex flex-col w-48 border-r border-slate-200 dark:border-slate-900 py-6 px-4 space-y-4 bg-white dark:bg-slate-950/40">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-brand-blue to-brand-indigo text-white flex items-center justify-center font-display font-extrabold text-xs">I</div>
            <span className="font-display font-bold text-xs text-slate-850 dark:text-white">IntelliKB Console</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold bg-brand-blue/10 text-brand-blue">
              <FiLayers className="w-3.5 h-3.5 animate-pulse" />
              <span>RAG Explorer</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              <FiServer className="w-3.5 h-3.5" />
              <span>Vector Library</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              <FiCpuIcon className="w-3.5 h-3.5" />
              <span>Slack Gateway</span>
            </div>
          </div>
        </div>

        {/* Live Display Area */}
        <div className="flex-1 p-5 md:p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-900">
            <div className="space-y-0.5">
              <span className="text-[9px] font-bold text-brand-blue uppercase tracking-wider">Workspace Node</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">Organization Space</h4>
              </div>
            </div>
            
            {/* Search Bar Simulation */}
            <div className="w-full sm:w-64 px-3.5 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-[11px] text-slate-800 dark:text-slate-200 font-semibold shadow-sm flex items-center gap-2 min-h-[36px] overflow-hidden">
              <span className="text-slate-400">🔍</span>
              <span className="truncate">{typedQuery}</span>
              {simState === "typing" && (
                <motion.span 
                  animate={{ opacity: [1, 0, 1] }} 
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-1 h-3.5 bg-brand-blue flex-shrink-0"
                />
              )}
            </div>
          </div>

          {/* Searching Spinner state */}
          {simState === "searching" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-5 bg-brand-blue/5 dark:bg-brand-indigo/5 border border-brand-blue/10 dark:border-brand-indigo/15 rounded-2xl flex flex-col items-center justify-center space-y-3 min-h-[150px]"
            >
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 bg-brand-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2.5 h-2.5 bg-brand-indigo rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-xs font-bold text-brand-blue dark:text-indigo-400 font-mono text-center">
                Computing embedding vectors and running cosine similarity scan...
              </span>
            </motion.div>
          )}

          {/* RAG response answers state */}
          {(simState === "answering" || simState === "complete") && (
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-brand-blue/10 text-brand-blue flex items-center justify-center font-display font-extrabold text-[10px]">AI</div>
                  <span className="text-[10px] font-bold text-slate-850 dark:text-slate-250 uppercase tracking-wide">IntelliKB RAG Response</span>
                </div>
                <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[8px] font-bold uppercase rounded-full tracking-wide flex items-center gap-1">
                  <FiCheck className="w-2.5 h-2.5" /> Verified Sources Found
                </span>
              </div>

              <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold min-h-[50px]">
                {typedAnswer}
                {simState === "answering" && (
                  <motion.span 
                    animate={{ opacity: [1, 0, 1] }} 
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="w-1 h-3.5 bg-slate-450 inline-block ml-0.5"
                  />
                )}
              </p>

              {/* Citations references cloud */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/60"
              >
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">Verified Citations</p>
                <div className="flex flex-wrap gap-2">
                  {activeStep.source.map((src, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 px-2 py-1 bg-slate-150/50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-[9px] text-slate-600 dark:text-slate-400 font-bold shadow-sm">
                      <span className={`w-1.5 h-1.5 rounded-full ${src.color}`} />
                      <span>{src.name} ({src.page})</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Fallback idle state */}
          {simState === "typing" && (
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl space-y-4 shadow-sm min-h-[150px] flex items-center justify-center text-slate-400 dark:text-slate-500 text-xs font-semibold italic">
              Awaiting query search input...
            </div>
          )}

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl shadow-sm">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">System Knowledge Health</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-lg font-black text-emerald-500">{activeStep.health}</span>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">⚡ Optimum status</span>
              </div>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl shadow-sm">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">Indexed RAG Latency</p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-lg font-black text-brand-blue">{activeStep.latency}</span>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">Sub-second API</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LandingPage = () => {
  const { theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  // Spring-damped mouse parallax using Framer Motion motion values
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 60, damping: 22, mass: 0.8 };
  const springX = useSpring(rawX, springConfig);
  const springY = useSpring(rawY, springConfig);

  // Three depth layers — deeper layers move less (opposing direction)
  const deepX  = useTransform(springX, v => v * -14);
  const deepY  = useTransform(springY, v => v * -14);
  const midX   = useTransform(springX, v => v * -26);
  const midY   = useTransform(springY, v => v * -26);
  const highX  = useTransform(springX, v => v * -42);
  const highY  = useTransform(springY, v => v * -42);

  useEffect(() => {
    const handleMouseMove = (e) => {
      rawX.set((e.clientX / window.innerWidth  - 0.5) * 100);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 100);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [rawX, rawY]);

  const features = [
    {
      title: "Intelligent Slack Bot Integration",
      desc: "Retrieve verified answers, request executive file summaries, and run semantic queries directly inside Slack channels using custom slash commands.",
      icon: FaSlack,
      color: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    },
    {
      title: "Anti-Hallucination RAG Citations",
      desc: "Every answer is backed by verified source document coordinates, page numbers, and exact context passages. High trust guarantees out-of-the-box.",
      icon: FiCpu,
      color: "text-brand-blue bg-blue-500/10 border-blue-500/20"
    },
    {
      title: "Access Control Scope Matrices",
      desc: "Strictly enforces document privacy bounds across Personal, Team, and Organization spaces at both search time and Slack execution.",
      icon: FiShield,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Concentric Knowledge Relationship Graph",
      desc: "Explore visual mapping networks linking document files, project timelines, department teams, and tags clusters inside native circular SVG boards.",
      icon: FiMaximize2,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      title: "Fast Vector Ingestion Pipeline",
      desc: "Drag-and-drop uploads immediately trigger file parses, paragraph splits, OpenAI vector generations, and database indexations.",
      icon: FiDatabase,
      color: "text-pink-500 bg-pink-500/10 border-pink-500/20"
    },
    {
      title: "Diagnostics & SLA Latency Audits",
      desc: "Full reporting panels tracking total query frequencies, active knowledge gaps notifications, cache hits, and sub-10 second speed times.",
      icon: FiBarChart2,
      color: "text-violet-500 bg-violet-500/10 border-violet-500/20"
    }
  ];

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const fadeUpItem = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 15 } 
    }
  };

  const gridContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardFadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 18 }
    }
  };

  // Parallax offsets — now driven by spring motion values (defined above)
  // deepX/deepY, midX/midY, highX/highY used directly in motion.div style below

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white flex flex-col justify-between transition-colors duration-200 selection:bg-brand-blue selection:text-white font-sans relative overflow-hidden">
      
      {/* Live Animated Parallax Background Layers */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Layer 1: Deep Particles — slowest shift */}
        <motion.div style={{ x: deepX, y: deepY }} className="absolute inset-0">
          <FloatingParticles />
        </motion.div>
        
        {/* Layer 2: Mid Circuits Grid — medium shift */}
        <motion.div style={{ x: midX, y: midY }} className="absolute inset-0">
          <DataCircuits />
        </motion.div>
        
        {/* Layer 3: High Semantic Tokens — fastest shift (closest to viewer) */}
        <motion.div style={{ x: highX, y: highY }} className="absolute inset-0">
          <SemanticTokens />
        </motion.div>
      </div>

      {/* Landing Navbar */}
      <nav className="max-w-[1440px] mx-auto w-full h-20 px-6 md:px-12 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-900/50 relative z-10 bg-white/30 dark:bg-slate-950/30 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-indigo text-white font-display font-extrabold text-xl shadow-md">
            IKB
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="font-display font-bold text-lg leading-none tracking-tight">IntelliKB</h1>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide mt-1">AI Workplace Knowledge Assistant</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Dark/Light Mode Toggler */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-900 transition-all duration-150"
            title="Toggle visual theme"
          >
            {theme === 'dark' ? (
              <FiSun className="w-4.5 h-4.5 text-amber-400" />
            ) : (
              <FiMoon className="w-4.5 h-4.5 text-indigo-600" />
            )}
          </button>

          <Link 
            to="/login"
            className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-350 transition-all shadow-sm"
          >
            Login to Console
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 py-16 px-6 md:px-12 max-w-[1440px] mx-auto w-full space-y-24 relative z-10">
        
        {/* Animated Staggered Header */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="text-center max-w-3xl mx-auto space-y-6"
        >
          <motion.span 
            variants={fadeUpItem}
            className="inline-flex px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-indigo-400 rounded-full border border-brand-blue/20 dark:border-brand-indigo/35"
          >
            SaaS Knowledge Base 2026
          </motion.span>
          
          <motion.h1 
            variants={fadeUpItem}
            className="text-4xl sm:text-6xl font-extrabold font-display leading-tight tracking-tight text-slate-900 dark:text-white"
          >
            Your Organization's Knowledge, <br />
            <span className="bg-gradient-to-r from-brand-blue via-brand-indigo to-indigo-500 bg-clip-text text-transparent">
              Instantly Accessible.
            </span>
          </motion.h1>
          
          <motion.p 
            variants={fadeUpItem}
            className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-semibold"
          >
            Deploy an enterprise-grade AI knowledge RAG assistant linked directly to Slack. Upload policies, sync directories, map topic clusters, and retrieve answers with certified document citations.
          </motion.p>

          <motion.div 
            variants={fadeUpItem}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate('/login', { state: { isSignUp: true } })}
              className="w-full sm:w-auto px-7 py-3.5 bg-brand-blue hover:bg-blue-700 text-white rounded-xl text-sm font-bold tracking-wide transition-all shadow-lg shadow-brand-blue/25 flex items-center justify-center gap-2 hover:scale-[1.03]"
            >
              Get Started Free
              <FiArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/login"
              className="w-full sm:w-auto px-7 py-3.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl text-sm font-bold tracking-wide transition-all text-slate-700 dark:text-slate-350 flex items-center justify-center gap-2 hover:scale-[1.03]"
            >
              Sign In to Console
            </Link>
          </motion.div>
        </motion.div>

        {/* Live RAG Simulator Widget Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 60, damping: 15 }}
          className="w-full"
        >
          <RAGSimulator />
        </motion.div>

        {/* Features Grid (Staggered Scroll Entrance) */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-850 dark:text-white uppercase tracking-wider">
              Core Capabilities
            </h2>
            <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold">Built specifically to address Hackathon Problem Statement 2</p>
          </div>

          <motion.div 
            variants={gridContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feat, i) => (
              <motion.div 
                key={i}
                variants={cardFadeUp}
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-6 bg-white dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-900/50 rounded-2xl flex flex-col justify-between h-[190px] hover:border-brand-blue/30 dark:hover:border-brand-indigo/30 transition-all hover:shadow-xl hover:shadow-brand-blue/5 backdrop-blur-md"
              >
                <div>
                  <motion.div 
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className={`p-2.5 rounded-xl inline-flex mb-3 border ${feat.color}`}
                  >
                    <feat.icon className="w-5 h-5" />
                  </motion.div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 font-display">
                    {feat.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-900 py-8 px-6 text-center text-xs text-slate-550 dark:text-slate-400 relative z-10 bg-white/20 dark:bg-slate-950/20 backdrop-blur-md">
        <p>© 2026 IntelliKB Knowledge Management System. Prepared for AI Hackathon 2025.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
