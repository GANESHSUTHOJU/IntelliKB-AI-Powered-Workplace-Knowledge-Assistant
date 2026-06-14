import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, FiLock, FiArrowRight, FiSun, FiMoon, FiUser, 
  FiZap, FiShield, FiCpu, FiCheck, FiCheckCircle, 
  FiAlertCircle, FiActivity, FiServer, FiLayers 
} from 'react-icons/fi';
import { FaGoogle, FaGithub, FaSlack } from 'react-icons/fa';

// Animated Network Node Component for Left Showcase
const NetworkNode = ({ x, y, label, icon: Icon, delay = 0 }) => {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: [0.8, 1, 0.8], 
        scale: [1, 1.05, 1],
        y: [y, y - 4, y]
      }}
      transition={{ 
        duration: 5, 
        repeat: Infinity, 
        delay: delay,
        ease: "easeInOut"
      }}
    >
      {/* Outer Pulse Glow */}
      <circle cx={x} cy={y} r="26" className="fill-brand-blue/5 dark:fill-brand-blue/10 stroke-brand-blue/10 dark:stroke-brand-indigo/20 stroke-1" />
      <circle cx={x} cy={y} r="18" className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-800 stroke-[1.5] shadow-md" />
      <g transform={`translate(${x - 8}, ${y - 8})`} className="text-slate-600 dark:text-slate-400">
        {Icon && <Icon className="w-4 h-4 stroke-[2]" />}
      </g>
      <text x={x} y={y + 32} textAnchor="middle" className="text-[10px] font-bold fill-slate-500 dark:fill-slate-400 tracking-wider uppercase">
        {label}
      </text>
    </motion.g>
  );
};

// Animated Data Stream Line for Left Showcase
const NetworkLine = ({ from, to, delay = 0 }) => {
  return (
    <g>
      <line 
        x1={from.x} y1={from.y} 
        x2={to.x} y2={to.y} 
        className="stroke-slate-200 dark:stroke-slate-800 stroke-[1.5]"
      />
      <motion.line 
        x1={from.x} y1={from.y} 
        x2={to.x} y2={to.y} 
        className="stroke-brand-blue dark:stroke-brand-indigo stroke-[2]"
        initial={{ strokeDasharray: "8 30", strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -80 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear", delay }}
      />
    </g>
  );
};

const demoProfiles = [
  {
    name: "Admin",
    email: "admin@intellicorp.ai",
    role: "Administrator",
    icon: "👑",
    gradient: "from-violet-600 to-indigo-600",
    glow: "shadow-indigo-500/20"
  },
  {
    name: "HR Manager",
    email: "hr@intellicorp.ai",
    role: "HR Lead",
    icon: "👥",
    gradient: "from-emerald-600 to-teal-600",
    glow: "shadow-emerald-500/20"
  },
  {
    name: "Developer",
    email: "developer@intellicorp.ai",
    role: "Dev Core",
    icon: "💻",
    gradient: "from-blue-600 to-cyan-600",
    glow: "shadow-cyan-500/20"
  }
];

const highlights = [
  {
    title: "Anti-Hallucination RAG Citations",
    desc: "Every answer is linked directly to document coordinates, page numbers, and exact source text snippets for ultimate corporate trust.",
    badge: "Verified QA",
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20"
  },
  {
    title: "Enterprise Slack App Simulator",
    desc: "Simulate queries, summarize reports, and inspect system logs directly inside simulated Slack workspace channels with slash commands.",
    badge: "Slack Sync",
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20"
  },
  {
    title: "Visual Concentric Linkage Graphs",
    desc: "Analyze connection weights between company files, topic tag tags, department teams, and document metadata structures.",
    badge: "Knowledge Graph",
    color: "text-purple-500 bg-purple-500/10 border-purple-500/20"
  }
];

const LoginPage = () => {
  const { loginUser, loginWithOAuth, isBackendConnected, isLoggedIn, theme, toggleTheme } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);

  // Check navigation state to pre-select signup view
  useEffect(() => {
    if (location.state?.isSignUp) {
      setTimeout(() => {
        setIsSignUp(true);
      }, 0);
    }
  }, [location.state]);

  // Field validation helper states
  const isEmailValid = email.length > 3 && email.includes('@') && email.includes('.');
  const isPasswordValid = password.length >= 6;
  const isNameValid = name.trim().length >= 2;
  const isPasswordsMatch = password === confirmPassword && confirmPassword.length > 0;

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/dashboard');
    }
  }, [isLoggedIn, navigate]);

  // Slideshow interval for showcase
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % highlights.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleOAuthSignIn = async (provider) => {
    try {
      await loginWithOAuth(provider, { name: name || 'Demo User' });
      navigate('/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'OAuth authentication failed.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    
    if (isSignUp) {
      if (!name) {
        setErrorMsg('Please enter your name.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
    }
    
    setErrorMsg('');
    setIsLoading(true);

    try {
      await loginUser(email, password || 'password123');
      navigate('/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async (demoEmail) => {
    setErrorMsg('');
    setIsLoading(true);
    try {
      await loginUser(demoEmail, 'password123');
      navigate('/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Quick login failed.');
    } finally {
      setIsLoading(false);
    }
  };

  // SVG Node Coordinates
  const centerNode = { x: 200, y: 150 };
  const nodeSec = { x: 200, y: 45 };
  const nodeSlack = { x: 70, y: 95 };
  const nodeIngest = { x: 330, y: 95 };
  const nodeAnalytics = { x: 75, y: 205 };
  const nodeDB = { x: 325, y: 205 };
  const nodeAccess = { x: 200, y: 255 };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans relative overflow-hidden transition-colors duration-200">
      
      {/* Dynamic Grid Overlay & Glowing Orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 dark:bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Floating Header Controls */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-4 py-2 bg-white/70 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-350 shadow-sm backdrop-blur-md transition-all hover:scale-[1.02]"
        >
          ← Back to Site
        </button>
        <button
          onClick={toggleTheme}
          className="p-2.5 bg-white/70 dark:bg-slate-900/70 hover:bg-white dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm backdrop-blur-md transition-all hover:scale-[1.05]"
        >
          {theme === 'dark' ? <FiSun className="w-4.5 h-4.5 text-amber-400" /> : <FiMoon className="w-4.5 h-4.5 text-indigo-600" />}
        </button>
      </div>

      {/* Main Grid Wrapper */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Side: Showcase Panel */}
        <div className="hidden lg:flex lg:col-span-6 flex-col space-y-8 pr-4">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/10 dark:bg-brand-blue/15 border border-brand-blue/20 dark:border-brand-indigo/30 rounded-full text-brand-blue dark:text-indigo-400 text-xs font-semibold shadow-sm">
              <FiLayers className="w-3.5 h-3.5 animate-spin-slow" />
              <span>Intelligent Workplace Platform</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-none text-slate-900 dark:text-white">
              Connect Your <br />
              <span className="bg-gradient-to-r from-brand-blue via-brand-indigo to-indigo-500 bg-clip-text text-transparent">
                Workplace Intellect
              </span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
              Index internal documentation, map cross-department context, and chat with corporate knowledge securely under real-time access matrices.
            </p>
          </div>

          {/* Neural Network SVG Illustration */}
          <div className="relative bg-white/40 dark:bg-slate-900/20 border border-slate-200/50 dark:border-slate-900/60 rounded-3xl p-6 shadow-sm backdrop-blur-sm overflow-hidden h-[300px] flex items-center justify-center">
            <svg viewBox="0 0 400 300" className="w-full h-full">
              {/* Lines */}
              <NetworkLine from={centerNode} to={nodeSec} delay={0} />
              <NetworkLine from={centerNode} to={nodeSlack} delay={0.5} />
              <NetworkLine from={centerNode} to={nodeIngest} delay={1} />
              <NetworkLine from={centerNode} to={nodeAnalytics} delay={1.5} />
              <NetworkLine from={centerNode} to={nodeDB} delay={2} />
              <NetworkLine from={centerNode} to={nodeAccess} delay={2.5} />

              {/* Center Core Node */}
              <motion.g
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx={centerNode.x} cy={centerNode.y} r="32" className="fill-brand-blue/10 dark:fill-brand-indigo/25 stroke-brand-blue/30 dark:stroke-brand-indigo/40 stroke-2" />
                <circle cx={centerNode.x} cy={centerNode.y} r="22" className="fill-gradient-to-tr from-brand-blue to-indigo-600 stroke-brand-blue stroke-[1.5] shadow-lg" />
                <circle cx={centerNode.x} cy={centerNode.y} r="22" className="fill-slate-900 stroke-slate-800" />
                <g transform={`translate(${centerNode.x - 8}, ${centerNode.y - 8})`} className="text-brand-blue dark:text-indigo-400">
                  <FiCpu className="w-4 h-4 stroke-[2.5]" />
                </g>
              </motion.g>

              {/* Peripheral Nodes */}
              <NetworkNode x={nodeSec.x} y={nodeSec.y} label="Security Matrix" icon={FiShield} delay={0.2} />
              <NetworkNode x={nodeSlack.x} y={nodeSlack.y} label="Slack Gateway" icon={FaSlack} delay={0.4} />
              <NetworkNode x={nodeIngest.x} y={nodeIngest.y} label="Vector Ingest" icon={FiZap} delay={0.6} />
              <NetworkNode x={nodeAnalytics.x} y={nodeAnalytics.y} label="Diagnostics" icon={FiActivity} delay={0.8} />
              <NetworkNode x={nodeDB.x} y={nodeDB.y} label="Knowledge DB" icon={FiServer} delay={1.0} />
              <NetworkNode x={nodeAccess.x} y={nodeAccess.y} label="User Roles" icon={FiUser} delay={1.2} />
            </svg>
          </div>

          {/* Testimonial Feature Slider */}
          <div className="bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-900/70 rounded-2xl p-5 shadow-inner relative overflow-hidden h-[120px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 border text-[9px] font-bold rounded-md tracking-wider uppercase ${highlights[slideIndex].color}`}>
                    {highlights[slideIndex].badge}
                  </span>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-250">
                    {highlights[slideIndex].title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {highlights[slideIndex].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Slide Dot Indicators */}
            <div className="flex gap-1.5 justify-end">
              {highlights.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlideIndex(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${slideIndex === i ? 'bg-brand-blue w-3' : 'bg-slate-300 dark:bg-slate-800'}`}
                />
              ))}
            </div>
          </div>

          {/* Horizontal Stats Strip */}
          <div className="grid grid-cols-3 gap-4 bg-white/40 dark:bg-slate-900/10 border border-slate-200/50 dark:border-slate-900/40 rounded-2xl p-4 shadow-sm">
            <div className="text-center">
              <p className="text-lg font-black text-brand-blue dark:text-indigo-400">94%</p>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Knowledge Health</p>
            </div>
            <div className="text-center border-x border-slate-200 dark:border-slate-850">
              <p className="text-lg font-black text-slate-900 dark:text-white">Sub-1.2s</p>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">RAG Latency</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-black text-emerald-500">50+ Files</p>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Active Library</p>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Card Container */}
        <div className="w-full lg:col-span-6 max-w-md mx-auto relative">
          
          {/* Main Card */}
          <div className="bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-slate-950/5 dark:shadow-black/40 space-y-6">
            
            {/* Logo and Titles */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-indigo text-white font-display font-extrabold text-xl shadow-lg shadow-brand-blue/20">
                IKB
              </div>
              <h2 className="text-2xl font-black font-display tracking-tight text-slate-900 dark:text-white">
                {isSignUp ? 'Create Workspace Account' : 'Console Sign In'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isSignUp ? 'Set up credentials to join the platform' : 'Enter your organization access credentials'}
              </p>
            </div>

            {/* Error Box */}
            <AnimatePresence>
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  className="bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 p-3.5 rounded-xl text-xs font-semibold flex items-start gap-2 overflow-hidden"
                >
                  <FiAlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mode Switcher Slider */}
            <div className="relative bg-slate-100 dark:bg-slate-950 p-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-850 flex items-center">
              {/* Slid Capsule */}
              <div className="absolute inset-y-1.5 left-1.5 right-1.5 w-[calc(50%-6px)] rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-250/20 dark:border-slate-750 transition-transform duration-300 ease-out"
                style={{ transform: isSignUp ? 'translateX(100%)' : 'translateX(0%)' }}
              />
              <button
                type="button"
                onClick={() => { setIsSignUp(false); setErrorMsg(''); }}
                className={`relative z-10 w-1/2 py-2.5 text-center text-xs font-bold transition-colors duration-200 ${!isSignUp ? 'text-slate-900 dark:text-white' : 'text-slate-450 dark:text-slate-500'}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsSignUp(true); setErrorMsg(''); }}
                className={`relative z-10 w-1/2 py-2.5 text-center text-xs font-bold transition-colors duration-200 ${isSignUp ? 'text-slate-900 dark:text-white' : 'text-slate-450 dark:text-slate-500'}`}
              >
                Create Account
              </button>
            </div>

            {/* OAuth Block */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleOAuthSignIn('google')}
                className="flex items-center justify-center gap-2.5 px-3 py-3 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-350 shadow-sm transition-all hover:scale-[1.01]"
              >
                <FaGoogle className="w-4 h-4 text-red-500" />
                Google
              </button>
              <button
                onClick={() => handleOAuthSignIn('github')}
                className="flex items-center justify-center gap-2.5 px-3 py-3 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-350 shadow-sm transition-all hover:scale-[1.01]"
              >
                <FaGithub className="w-4 h-4 text-slate-900 dark:text-white" />
                GitHub
              </button>
            </div>

            {/* Separator */}
            <div className="flex items-center gap-3">
              <div className="h-[1px] flex-grow bg-slate-200 dark:bg-slate-800" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">Or use email</span>
              <div className="h-[1px] flex-grow bg-slate-200 dark:bg-slate-800" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="popLayout">
                {isSignUp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1.5 overflow-hidden"
                  >
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex justify-between">
                      <span>Full Name</span>
                      {isNameValid && <span className="text-emerald-500 flex items-center gap-0.5"><FiCheck className="w-3 h-3" /> Valid</span>}
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-450">
                        <FiUser className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required={isSignUp}
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        className={`w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15 font-medium transition-all ${
                          isNameValid 
                            ? 'border-emerald-500/50 dark:border-emerald-500/40' 
                            : 'border-slate-200 dark:border-slate-800 focus:border-brand-blue'
                        }`}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex justify-between">
                  <span>Work Email</span>
                  {isEmailValid && <span className="text-emerald-500 flex items-center gap-0.5"><FiCheck className="w-3 h-3" /> Valid</span>}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-450">
                    <FiMail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15 font-medium transition-all ${
                      isEmailValid 
                        ? 'border-emerald-500/50 dark:border-emerald-500/40' 
                        : 'border-slate-200 dark:border-slate-800 focus:border-brand-blue'
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex justify-between">
                  <span>Password</span>
                  {isPasswordValid && <span className="text-emerald-500 flex items-center gap-0.5"><FiCheck className="w-3 h-3" /> Secure</span>}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-450">
                    <FiLock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={isSignUp ? 'new-password' : 'current-password'}
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15 font-medium transition-all ${
                      isPasswordValid 
                        ? 'border-emerald-500/50 dark:border-emerald-500/40' 
                        : 'border-slate-200 dark:border-slate-800 focus:border-brand-blue'
                    }`}
                  />
                </div>
              </div>

              <AnimatePresence mode="popLayout">
                {isSignUp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1.5 overflow-hidden"
                  >
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex justify-between">
                      <span>Confirm Password</span>
                      {isPasswordsMatch && <span className="text-emerald-500 flex items-center gap-0.5"><FiCheck className="w-3 h-3" /> Match</span>}
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-450">
                        <FiLock className="w-4 h-4" />
                      </span>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        autoComplete="new-password"
                        className={`w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15 font-medium transition-all ${
                          isPasswordsMatch 
                            ? 'border-emerald-500/50 dark:border-emerald-500/40' 
                            : 'border-slate-200 dark:border-slate-800 focus:border-brand-blue'
                        }`}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 py-3.5 bg-gradient-to-r from-brand-blue to-brand-indigo hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-brand-blue/15 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (isSignUp ? 'Provisioning...' : 'Signing In...') : (isSignUp ? 'Create Workspace' : 'Enter Console')}
                {!isLoading && <FiArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {/* Quick Demo Access Header */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">Quick Demo Access</span>
                <span className={`px-2 py-0.5 text-[8px] font-bold rounded-full border ${
                  isBackendConnected 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
                    : 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400'
                }`}>
                  {isBackendConnected ? 'FastAPI Connected' : 'Sandbox (Client Only)'}
                </span>
              </div>

              {/* Profiles Row Grid */}
              <div className="grid grid-cols-3 gap-2.5">
                {demoProfiles.map((prof, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickLogin(prof.email)}
                    disabled={isLoading}
                    className={`group p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 hover:border-brand-blue/50 dark:hover:border-brand-indigo/50 rounded-2xl flex flex-col items-center justify-between text-center transition-all hover:-translate-y-0.5 hover:shadow-lg ${prof.glow} disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${prof.gradient} flex items-center justify-center text-sm shadow-md group-hover:scale-110 transition-transform text-white`}>
                      {prof.icon}
                    </div>
                    <div className="mt-2.5 space-y-0.5">
                      <p className="text-[10px] font-extrabold text-slate-900 dark:text-white leading-tight">{prof.name}</p>
                      <p className="text-[8px] font-bold text-slate-450 dark:text-slate-500 tracking-wide uppercase leading-none">{prof.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
