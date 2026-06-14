import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiFileText, FiUsers, FiLayers, FiMessageSquare, FiCpu, 
  FiAlertCircle, FiActivity, FiTarget, FiClock, FiUpload, 
  FiChevronRight, FiSearch, FiTrendingUp, FiTrendingDown, 
  FiCheckCircle, FiShield, FiArrowRight, FiInfo, FiTag, 
  FiHelpCircle, FiBell, FiZap, FiSettings, FiGlobe, 
  FiAlertTriangle, FiBookOpen, FiTerminal, FiDatabase, FiLock, FiCode, FiUserCheck 
} from 'react-icons/fi';
import { FaSlack } from 'react-icons/fa';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, BarChart, Bar, RadialBarChart, RadialBar, Legend 
} from 'recharts';
import { useApp } from '../context/AppContext';
import { MOCK_ANALYTICS_DATA, MOCK_QUERIES } from '../utils/mockData';
import { Link } from 'react-router-dom';
import StatsCard from '../components/StatsCard';
import AnalyticsCard from '../components/AnalyticsCard';

// -------------------------------------------------------------
// MAIN DASHBOARD ROUTING CONTAINER
// -------------------------------------------------------------
const Dashboard = () => {
  const { currentUser } = useApp();
  const role = currentUser ? currentUser.role : 'Administrator';

  if (role === 'Developer') {
    return <DeveloperDashboard />;
  }
  if (role === 'HR Manager') {
    return <HRDashboard />;
  }
  return <AdminDashboard />;
};

// -------------------------------------------------------------
// 1. DEVELOPER DASHBOARD (DARK-FIRST TERMINAL SYSTEM)
// -------------------------------------------------------------
const DeveloperDashboard = () => {
  const { documents, slackLogs } = useApp();
  
  // Interactive UI States
  const [docSearch, setDocSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [selectedApi, setSelectedApi] = useState('login');
  
  // AI assistant chat states
  const [chatQuery, setChatQuery] = useState('');
  const [chatAnswer, setChatAnswer] = useState(null);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Technical Documents dataset
  const techDocs = [
    { name: "Engineering Code Review Standard.docx", cat: "Architecture", date: "2026-03-05", size: "1.1 MB", tags: ["PR", "Review"] },
    { name: "Production Deployment Playbook.pdf", cat: "DevOps", date: "2026-04-12", size: "3.2 MB", tags: ["Deploy", "CI/CD"] },
    { name: "Data Security and Access Policy.pdf", cat: "Security", date: "2026-01-20", size: "2.1 MB", tags: ["MFA", "AES-256"] },
    { name: "Database Schema and Microservices.pdf", cat: "Database", date: "2026-02-18", size: "4.5 MB", tags: ["PostgreSQL", "RabbitMQ"] },
    { name: "APIs and Webhook Specifications.docx", cat: "API Documentation", date: "2026-03-22", size: "2.8 MB", tags: ["Webhooks", "JSON"] },
    { name: "API Onboarding and Token Guide.pdf", cat: "API Documentation", date: "2026-04-01", size: "1.4 MB", tags: ["JWT", "Auth"] },
    { name: "Office Desk Booking Guidelines.txt", cat: "Frontend", date: "2026-02-10", size: "12 KB", tags: ["Office", "Facilities"] }
  ];

  // API Spec schemas definitions
  const apiSpecs = {
    login: {
      method: "POST",
      endpoint: "/api/v1/auth/login",
      rate: "120 req/min",
      auth: "None (Public)",
      req: `{
  "username": "developer@intellicorp.ai",
  "password": "password123"
}`,
      res: `{
  "access_token": "jwt_token_string",
  "token_type": "bearer",
  "user": {
    "name": "Developer",
    "role": "Developer"
  }
}`
    },
    query: {
      method: "POST",
      endpoint: "/api/v1/documents/query",
      rate: "1000 req/min",
      auth: "Bearer JWT Token",
      req: `{
  "query_text": "What is our hybrid rollover cap?",
  "space": "organization"
}`,
      res: `{
  "answer": "Unused annual leave rollover is capped at 5 days...",
  "confidence": "96%",
  "source": "Employee Leave Policy.pdf",
  "page": 2,
  "retrievedContext": "Unused annual leave carryover capped at 5..."
}`
    },
    upload: {
      method: "POST",
      endpoint: "/api/v1/documents/upload",
      rate: "30 req/min",
      auth: "Bearer JWT Token",
      req: `Form-Data:
  file: Binary (PDF, DOCX)
  space: "team"`,
      res: `{
  "id": 142,
  "name": "API_Documentation.pdf",
  "status": "Indexed",
  "vector_dimensions": 1536
}`
    }
  };

  // AI QA simulated answers mapping
  const simulatedQAAnswers = {
    "how does authentication work?": {
      ans: "Authentication runs via a FastAPI JWT gateway. Users authenticate with standard OAuth2 password credentials. Tokens expire in 7 days. Production databases use AES-256 encryption.",
      source: "Data Security and Access Policy.pdf",
      page: "2",
      conf: "98%",
      related: "API Onboarding and Token Guide.pdf"
    },
    "show deployment process": {
      ans: "Deployments run on Tuesdays and Thursdays at 6:00 PM EST. Traffic routes via a 5% canary deployment for 30 minutes. Automated rollback triggers if API latency spikes by more than 15%.",
      source: "Production Deployment Playbook.pdf",
      page: "1",
      conf: "95%",
      related: "Database Schema and Microservices.pdf"
    },
    "explain microservice architecture": {
      ans: "Our architecture coordinates multiple discrete microservices communicating asynchronously using RabbitMQ events. PostgreSQL acts as the primary transactional store, with Redis handling active session caches.",
      source: "Database Schema and Microservices.pdf",
      page: "1",
      conf: "94%",
      related: "APIs and Webhook Specifications.docx"
    },
    "what is our coding standard?": {
      ans: "All engineering pull requests (PRs) must have at least 1 senior approval. PR changes are recommended to be under 400 lines. Coding coverage must stay neutral or increase. Linting checks must pass.",
      source: "Engineering Code Review Standard.docx",
      page: "2",
      conf: "97%",
      related: "Production Deployment Playbook.pdf"
    }
  };

  const handleAskAssistant = (q) => {
    const query = q.toLowerCase().trim();
    setIsChatLoading(true);
    setChatQuery(q);
    
    setTimeout(() => {
      setIsChatLoading(false);
      const answerMatch = simulatedQAAnswers[query];
      if (answerMatch) {
        setChatAnswer(answerMatch);
      } else {
        setChatAnswer({
          ans: "Query successfully routed to OpenAI embeddings indexation. No exact technical match found. Querying generic organization-wide database...",
          source: "IntelliKB Core",
          page: "-",
          conf: "60%",
          related: "None"
        });
      }
    }, 900);
  };

  // Search tech docs lists
  const filteredTechDocs = techDocs.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(docSearch.toLowerCase()) || 
                          doc.tags.some(t => t.toLowerCase().includes(docSearch.toLowerCase()));
    const matchesCat = selectedCat === 'All' || doc.cat === selectedCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-900 shadow-xl dark:shadow-2xl relative font-sans transition-colors duration-200">
      
      {/* Background Matrix-like glow effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/[0.01] dark:bg-emerald-500/[0.02] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-blue-500/[0.01] dark:bg-blue-500/[0.02] rounded-full blur-[120px] pointer-events-none" />

      {/* Terminal Title Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-xl">
            <FiTerminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black font-mono tracking-tight text-slate-800 dark:text-white flex items-center gap-1.5">
              developer@intellicorp.ai <span className="text-slate-400 dark:text-slate-600 text-xs">~</span> RAG Console Terminal
            </h2>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">
              SYSTEM: intellicorpd --status=active --kb-health=94%
            </p>
          </div>
        </div>

        {/* Console Health pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
          Gateway SLA Operational
        </div>
      </div>

      {/* 1. TOP KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4 relative z-10">
        {[
          { name: "Tech Documents", value: "22 Docs", trend: "+3 new", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/5 border-emerald-500/10 dark:border-emerald-500/10" },
          { name: "Eng Questions", value: "842 Asked", trend: "+12%", color: "text-blue-600 dark:text-blue-400 bg-blue-500/5 dark:bg-blue-500/5 border-blue-500/10 dark:border-blue-500/10" },
          { name: "API References", value: "14 Schemas", trend: "+2", color: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 dark:bg-indigo-500/5 border-indigo-500/10 dark:border-indigo-500/10" },
          { name: "Architecture Docs", value: "6 Files", trend: "Stable", color: "text-violet-600 dark:text-violet-400 bg-violet-500/5 dark:bg-violet-500/5 border-violet-500/10 dark:border-violet-500/10" },
          { name: "Deployment Guides", value: "5 Runbooks", trend: "Ready", color: "text-pink-600 dark:text-pink-400 bg-pink-500/5 dark:bg-pink-500/5 border-pink-500/10 dark:border-pink-500/10" },
          { name: "Coverage Score", value: "82%", trend: "Optimal", color: "text-teal-600 dark:text-teal-400 bg-teal-500/5 dark:bg-teal-500/5 border-teal-500/10 dark:border-teal-500/10" },
          { name: "Query Success", value: "94.6%", trend: "+0.8%", color: "text-amber-600 dark:text-amber-400 bg-amber-500/5 dark:bg-amber-500/5 border-amber-500/10 dark:border-amber-500/10" },
          { name: "Knowledge Health", value: "88%", trend: "+1.5%", color: "text-rose-600 dark:text-rose-400 bg-rose-500/5 dark:bg-rose-500/5 border-rose-500/10 dark:border-rose-500/10" }
        ].map((kpi, i) => (
          <div key={i} className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-3.5 rounded-xl flex flex-col justify-between shadow-sm min-h-[90px]">
            <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wide block">{kpi.name}</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className={`text-base font-extrabold font-mono ${kpi.color.split(' ')[0]}`}>{kpi.value}</span>
              <span className="text-[8px] text-slate-400 dark:text-slate-500 font-semibold">{kpi.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 2. MAIN SPLIT GRID (KNOWLEDGE CENTER & CHAT) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        
        {/* Engineering Knowledge Center (1/3 Width) */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-900 pb-2">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FiCode className="text-emerald-600 dark:text-emerald-400" />
                Engineering Knowledge Center
              </h3>
            </div>
            <div className="space-y-2.5">
              {[
                { label: "Coding Standards", status: "Verified", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/5" },
                { label: "Architecture Guidelines", status: "Approved", color: "text-blue-600 dark:text-blue-400 bg-blue-500/5" },
                { label: "Deployment Runbooks", status: "CI Integrates", color: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/5" },
                { label: "API Documentation", status: "OpenAPI v3", color: "text-violet-600 dark:text-violet-400 bg-violet-500/5" },
                { label: "System Design Docs", status: "RabbitMQ Map", color: "text-pink-600 dark:text-pink-400 bg-pink-500/5" },
                { label: "Security Guidelines", status: "AES-255 Ready", color: "text-teal-600 dark:text-teal-400 bg-teal-500/5" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-900 rounded-xl hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-400">{item.label}</span>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wide border border-transparent ${item.color}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full mt-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white dark:text-slate-950 font-bold rounded-xl text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer">
            <FiUpload className="w-4 h-4" />
            Upload Engineering Document
          </button>
        </div>

        {/* AI Developer Assistant Chat interface (2/3 Width) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-2">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FiCpu className="text-emerald-600 dark:text-emerald-400 animate-pulse" />
                AI Developer Assistant Console
              </h3>
              <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 px-2 py-0.5 bg-emerald-500/5 border border-emerald-500/10 rounded">
                GPT-4o Agentic
              </span>
            </div>

            {/* Chat Suggestions */}
            <div className="flex flex-wrap gap-2 my-4">
              {[
                "How does authentication work?",
                "Show deployment process",
                "Explain microservice architecture",
                "What is our coding standard?"
              ].map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAskAssistant(q)}
                  className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg text-[10px] font-mono text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat Answer Box */}
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-2xl p-4 min-h-[160px] flex flex-col justify-between">
              {isChatLoading ? (
                <div className="flex flex-col items-center justify-center h-28 space-y-2">
                  <FiCpu className="w-8 h-8 text-emerald-600 dark:text-emerald-400 animate-spin" />
                  <span className="text-[10px] font-mono text-slate-500">Retrieving context logs...</span>
                </div>
              ) : chatAnswer ? (
                <div className="space-y-3">
                  <p className="text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed text-left">
                    {chatAnswer.ans}
                  </p>
                  
                  {/* Citation and metrics info */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-900 flex flex-wrap gap-3 text-[9px] font-mono text-slate-500">
                    <span className="flex items-center gap-1">
                      📄 Source: <strong className="text-emerald-600 dark:text-emerald-400">{chatAnswer.source}</strong>
                    </span>
                    <span>Page: <strong className="text-slate-700 dark:text-slate-300">{chatAnswer.page}</strong></span>
                    <span>Confidence: <strong className="text-blue-600 dark:text-blue-400">{chatAnswer.conf}</strong></span>
                    {chatAnswer.related !== 'None' && (
                      <span className="flex items-center gap-1">
                        🔗 Related: <strong className="text-slate-600 dark:text-slate-400">{chatAnswer.related}</strong>
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-xs text-slate-500 font-mono italic">
                  💡 Select a preset query above or enter a question in the terminal input below.
                </div>
              )}
            </div>
          </div>

          {/* Chat Input terminal box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); if(chatQuery.trim()) handleAskAssistant(chatQuery); }}
            className="flex items-center gap-2 mt-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 px-3.5 py-1.5 rounded-xl"
          >
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 select-none">$</span>
            <input
              type="text"
              value={chatQuery}
              onChange={(e) => setChatQuery(e.target.value)}
              placeholder="Query technical database..."
              className="flex-1 bg-transparent border-none focus:outline-none text-xs font-mono text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-700"
            />
            <button 
              type="submit"
              className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-600 dark:text-emerald-400 hover:text-white dark:hover:text-slate-950 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
            >
              EXEC
            </button>
          </form>
        </div>   </div>
           {/* 3. DOCS SEARCH & API KNOWLEDGE HUB */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
        
        {/* Technical documents list & categories */}
        <div className="bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-900 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FiFileText className="text-emerald-600 dark:text-emerald-400" />
                Technical Reference Manuals
              </h3>
              {/* Category selector */}
              <select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 text-[10px] font-mono px-2.5 py-1 rounded focus:outline-none text-slate-600 dark:text-slate-400"
              >
                {["All", "Architecture", "DevOps", "Security", "Database", "API Documentation", "Frontend"].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Local Search input */}
            <div className="relative mt-3">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 dark:text-slate-600">
                <FiSearch className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Search technical wiki manuals..."
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-lg text-[10.5px] font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950 dark:focus:border-brand-blue"
              />
            </div>

            {/* List */}
            <div className="mt-4 space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {filteredTechDocs.map((doc, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-xl flex items-center justify-between gap-4 transition-colors">
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate font-mono">{doc.name}</p>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      <span className="text-[8px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                        {doc.cat}
                      </span>
                      {doc.tags.map((t, i) => (
                        <span key={i} className="text-[8px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 px-1.5 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 flex-shrink-0">{doc.size}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* API Knowledge Hub spec viewer */}
        <div className="bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FiLayers className="text-emerald-600 dark:text-emerald-400" />
                API Schema Reference Hub
              </h3>
              {/* Select method */}
              <div className="flex bg-slate-50 dark:bg-slate-950 p-0.5 rounded border border-slate-200 dark:border-slate-900">
                {['login', 'query', 'upload'].map((api) => (
                  <button
                    key={api}
                    onClick={() => setSelectedApi(api)}
                    className={`px-2 py-0.5 text-[8.5px] font-mono uppercase rounded cursor-pointer ${selectedApi === api ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-400 dark:text-slate-500'}`}
                  >
                    /{api}
                  </button>
                ))}
              </div>
            </div>

            {/* Spec sheet */}
            <div className="mt-4 space-y-3 text-left">
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded ${
                  apiSpecs[selectedApi].method === 'POST' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20' : 'bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20'
                }`}>
                  {apiSpecs[selectedApi].method}
                </span>
                <code className="text-xs font-mono font-bold text-slate-800 dark:text-white">{apiSpecs[selectedApi].endpoint}</code>
              </div>

              {/* Rate & Auth */}
              <div className="flex gap-4 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                <span>Rate limit: <strong className="text-slate-700 dark:text-slate-300">{apiSpecs[selectedApi].rate}</strong></span>                <span>Auth: <strong className="text-slate-700 dark:text-slate-400">{apiSpecs[selectedApi].auth}</strong></span>
              </div>

              {/* Code blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-slate-500 uppercase">Request Payload</span>
                  <pre className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-900 rounded-lg text-[9px] font-mono text-slate-600 dark:text-slate-400 overflow-x-auto h-[100px]">
                    {apiSpecs[selectedApi].req}
                  </pre>
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-slate-500 uppercase">Response JSON</span>
                  <pre className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-900 rounded-lg text-[9px] font-mono text-slate-600 dark:text-slate-400 overflow-x-auto h-[100px]">
                    {apiSpecs[selectedApi].res}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. INCIDENT POSTMORTEMS & RECOMMENDATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
        
        {/* Incident postmortems database */}
        <div className="bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FiAlertTriangle className="text-amber-500" />
                Incident RCA Postmortems
              </h3>
              <span className="text-[8.5px] font-mono text-slate-500">Resolved outages database</span>
            </div>

            <div className="mt-4 space-y-3 text-left">
              {[
                { code: "INC-2026-042", title: "Kubernetes Postgres Pool Exhaustion", rca: "API traffic spike saturated active pool thresholds.", fix: "Increased pool allocations from 100 to 250." },
                { code: "INC-2026-039", title: "Slack Bot Webhook Timeouts", rca: "SSL Handshake verification timeouts on remote endpoints.", fix: "Restructured certificate authority validation stacks." }
              ].map((inc, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-900 rounded-xl space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono font-bold text-rose-600 dark:text-rose-400">{inc.code}</span>
                    <span className="text-[8px] font-mono uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/15 px-1.5 py-0.5 rounded">RCA Done</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 dark:text-white font-mono">{inc.title}</p>
                  <p className="text-[10px] text-slate-500 leading-snug"><strong className="text-slate-400">RCA:</strong> {inc.rca}</p>
                  <p className="text-[10px] text-slate-500 leading-snug"><strong className="text-emerald-600 dark:text-emerald-400">Resolution:</strong> {inc.fix}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI recommendations & gaps */}
        <div className="bg-white dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FiZap className="text-emerald-650 dark:text-emerald-400" />
                Engineering AI Suggestions
              </h3>
            </div>

            <div className="mt-4 space-y-2.5 text-left">
              {[
                { title: "IT Asset guidelines details missing", desc: "Developers query this 12 times weekly, but no reference is indexed.", score: "+4% Health" },
                { title: "Weekly packages security warnings audit", desc: "Run a security audit for npm dependencies and update package.json.", score: "SLA Warning" }
              ].map((rec, i) => (
                <div key={i} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl space-y-1 hover:border-slate-350 dark:hover:border-slate-800 transition-colors shadow-sm">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-snug font-mono">{rec.title}</span>
                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[8px] font-mono uppercase rounded-full tracking-wider flex-shrink-0">
                      {rec.score}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono leading-relaxed mt-1">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

// -------------------------------------------------------------
// 2. HR DASHBOARD (POLICY & DIRECTORY HUB)
// -------------------------------------------------------------
const HRDashboard = () => {
  const { documents, uploadDocument, activeSpace } = useApp();
  
  // Interactive states
  const [policySearch, setPolicySearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [chatQuery, setChatQuery] = useState('');
  const [chatAnswer, setChatAnswer] = useState(null);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null); // null | 'uploading' | 'success' | 'error'
  const [uploadedFileName, setUploadedFileName] = useState('');
  const hrFileInputRef = useRef(null);

  const handleHRFileUpload = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setUploadStatus('error');
      setUploadedFileName('File exceeds 10MB limit');
      return;
    }
    setUploadedFileName(file.name);
    setUploadStatus('uploading');
    try {
      await uploadDocument(file, activeSpace);
      setUploadStatus('success');
      setTimeout(() => setUploadStatus(null), 3000);
    } catch {
      setUploadStatus('error');
    }
    // Reset input so same file can be re-selected if needed
    e.target.value = '';
  };

  // Policy categories
  const hrPolicies = [
    { name: "Employee Leave and PTO Policy.pdf", cat: "Leaves", date: "2026-01-15", status: "Active", risk: "Low" },
    { name: "Remote Work and Hybrid Guidelines.docx", cat: "WFH", date: "2026-01-20", status: "Active", risk: "Low" },
    { name: "Employee Benefits Handbook 2026.pdf", cat: "Benefits", date: "2026-01-01", status: "Active", risk: "Low" },
    { name: "Code of Conduct and Ethics.pdf", cat: "Code of Conduct", date: "2026-01-02", status: "Under Review", risk: "Medium" },
    { name: "New Hire Onboarding Playbook.docx", cat: "Onboarding", date: "2026-02-01", status: "Active", risk: "Low" },
    { name: "Parental and Family Care Leave Guide.pdf", cat: "Leaves", date: "2026-02-15", status: "Active", risk: "Low" },
    { name: "Corporate Expense and Travel Policy.pdf", cat: "Reimbursements", date: "2026-01-11", status: "Audited", risk: "Low" }
  ];

  // HR QA preset answers
  const hrQAAnswers = {
    "what is the leave policy?": {
      ans: "Full-time employees receive 20 days of paid annual leave per calendar year. Maternity leave provides 16 weeks of fully paid leave, while paternity leave provides 4 weeks.",
      source: "Employee Leave and PTO Policy.pdf",
      page: "1",
      conf: "98%",
      related: "Parental and Family Care Leave Guide.pdf"
    },
    "how many sick leaves are allowed?": {
      ans: "Sick leave allotment is 10 fully paid days per calendar year. A medical note from a certified doctor is required for absences exceeding 3 consecutive business days.",
      source: "Employee Leave and PTO Policy.pdf",
      page: "2",
      conf: "96%",
      related: "Employee Benefits Handbook 2026.pdf"
    },
    "what is the reimbursement process?": {
      ans: "All reimbursement requests must be submitted via Expensify before the 25th of the month. Meal per diem is capped at $75 domestic, $110 international. Receipts are required for expenses over $25.",
      source: "Corporate Expense and Travel Policy.pdf",
      page: "1",
      conf: "97%",
      related: "Slack Thread: Reimbursement Limits Discussion.json"
    },
    "how does onboarding work?": {
      ans: "Onboarding is structured over 90 days. Day 1 focuses on hardware setup and compliance courses. Week 1 maps the hire to a buddy. Month 1 requires product training completion, and Month 3 gathers core feedback.",
      source: "New Hire Onboarding Playbook.docx",
      page: "1",
      conf: "95%",
      related: "Internship Program Framework 2026.docx"
    }
  };

  const handleAskHR = (q) => {
    const query = q.toLowerCase().trim();
    setIsChatLoading(true);
    setChatQuery(q);
    
    setTimeout(() => {
      setIsChatLoading(false);
      const answerMatch = hrQAAnswers[query];
      if (answerMatch) {
        setChatAnswer(answerMatch);
      } else {
        setChatAnswer({
          ans: "Query successfully routed to OpenAI embeddings indexation. No exact HR manual matched. Querying generic organization-wide database...",
          source: "IntelliKB Core",
          page: "-",
          conf: "60%",
          related: "None"
        });
      }
    }, 900);
  };

  // Recharts Chart datasets
  const accessedPoliciesData = [
    { name: 'Leave & PTO', value: 35, fill: '#10B981' },
    { name: 'Travel & Expenses', value: 28, fill: '#3B82F6' },
    { name: 'WFH Guidelines', value: 22, fill: '#6366F1' },
    { name: 'Code of Conduct', value: 15, fill: '#F59E0B' }
  ];

  const deptQueriesData = [
    { name: 'Engineering', queries: 542, fill: '#4F46E5' },
    { name: 'Sales', queries: 320, fill: '#3B82F6' },
    { name: 'HR', queries: 115, fill: '#10B981' },
    { name: 'Operations', queries: 220, fill: '#F59E0B' },
    { name: 'Marketing', queries: 185, fill: '#EF4444' }
  ];

  const filteredHRDocs = hrPolicies.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(policySearch.toLowerCase());
    const matchesCat = selectedCat === 'All' || doc.cat === selectedCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6 rounded-3xl border border-slate-200 dark:border-slate-900 shadow-xl transition-colors duration-200 font-sans">
      
      {/* Page Welcome Header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl shadow-sm bg-gradient-to-r from-emerald-500/[0.03] to-indigo-500/[0.03]">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="px-3 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 rounded-full border border-emerald-500/20">
              BambooHR / Viva Style
            </span>
          </div>
          <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-tight mt-1">
            HR Workplace Knowledge Hub
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Audit compliance indices, verify employee handbook updates, resolve policy disputes, and manage HR vector onboarding packages.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950 px-5 py-3 rounded-2xl border border-slate-200/50 dark:border-slate-900">
          <div className="relative w-12 h-12 flex items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-sm font-bold font-display text-emerald-600 dark:text-emerald-400">96%</span>
          </div>
          <div className="text-left">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Compliance Health</span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5 leading-snug">
              Leave & benefits verified. Audit ready.
            </p>
          </div>
        </div>
      </div>

      {/* 1. TOP KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        {[
          { name: "HR Documents", value: "15 Files", trend: "+2 new", color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20" },
          { name: "Employee Handbooks", value: "2 Guides", trend: "Stable", color: "text-blue-600 bg-blue-500/10 border-blue-500/20" },
          { name: "Policies", value: "8 Rules", trend: "+1 review", color: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20" },
          { name: "Onboarding Guides", value: "4 Manuals", trend: "Verified", color: "text-violet-600 bg-violet-500/10 border-violet-500/20" },
          { name: "Questions Asked", value: "412 Queries", trend: "+18%", color: "text-pink-600 bg-pink-500/10 border-pink-500/20" },
          { name: "Knowledge Health Score", value: "96%", trend: "+1.2%", color: "text-teal-600 bg-teal-500/10 border-teal-500/20" },
          { name: "Employee Engagement", value: "92%", trend: "+2.4%", color: "text-amber-600 bg-amber-500/10 border-amber-500/20" },
          { name: "Compliance Coverage", value: "100%", trend: "Audited", color: "text-rose-600 bg-rose-500/10 border-rose-500/20" }
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col justify-between min-h-[105px] shadow-sm hover:shadow transition-all">
            <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block text-left">{kpi.name}</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className={`text-base font-extrabold font-display ${kpi.color.split(' ')[0]}`}>{kpi.value}</span>
              <span className="text-[8px] text-slate-400 font-semibold">{kpi.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 2. MAIN SPLIT GRID (KNOWLEDGE CENTER & ASSISTANT) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* HR Knowledge Center (1/3 Width) */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-slate-150 dark:border-slate-850 pb-2">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiUserCheck className="text-emerald-500" />
                HR Knowledge Directory
              </h3>
            </div>
            <div className="space-y-2">
              {[
                "Leave Policies",
                "Attendance Policies",
                "Work From Home Policies",
                "Benefits Information",
                "Reimbursement Policies",
                "Employee Handbook",
                "Code of Conduct",
                "Compliance Documents"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-900 rounded-xl hover:border-slate-300 dark:hover:border-slate-850 transition-colors">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-350">{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
              ))}
            </div>
          </div>
          <input
            ref={hrFileInputRef}
            type="file"
            accept=".pdf,.docx,.txt"
            className="hidden"
            onChange={handleHRFileUpload}
          />
          <button
            onClick={() => hrFileInputRef.current && hrFileInputRef.current.click()}
            disabled={uploadStatus === 'uploading'}
            className={`w-full mt-4 py-2.5 text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer
              ${uploadStatus === 'uploading' ? 'bg-emerald-400 cursor-not-allowed' : ''}
              ${uploadStatus === 'success'   ? 'bg-emerald-500' : ''}
              ${uploadStatus === 'error'     ? 'bg-red-500 hover:bg-red-600' : ''}
              ${!uploadStatus               ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
            `}
          >
            <FiUpload className="w-4 h-4" />
            {uploadStatus === 'uploading' && `Uploading ${uploadedFileName}...`}
            {uploadStatus === 'success'   && `✓ ${uploadedFileName} Uploaded!`}
            {uploadStatus === 'error'     && 'Upload Failed — Try Again'}
            {!uploadStatus                && 'Upload HR Policy File'}
          </button>
        </div>

        {/* AI HR Assistant Console (2/3 Width) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-850 pb-2">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiCpu className="text-emerald-500 animate-pulse" />
                AI HR Assistant Console
              </h3>
              <span className="text-[9px] font-bold text-emerald-500 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded">
                Verified HR Agent
              </span>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-2 my-4">
              {[
                "What is the leave policy?",
                "How many sick leaves are allowed?",
                "What is the reimbursement process?",
                "How does onboarding work?"
              ].map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAskHR(q)}
                  className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-900 rounded-lg text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-all cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Answer Display */}
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-2xl p-4 min-h-[160px] flex flex-col justify-between">
              {isChatLoading ? (
                <div className="flex flex-col items-center justify-center h-28 space-y-2">
                  <FiCpu className="w-8 h-8 text-emerald-500 animate-spin" />
                  <span className="text-[10px] text-slate-500 font-bold">Scanning handbooks...</span>
                </div>
              ) : chatAnswer ? (
                <div className="space-y-3">
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Answer</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {chatAnswer.ans}
                    </p>
                  </div>
                  
                  {/* Citation details */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-900 flex flex-wrap gap-x-4 gap-y-2 text-[9px] text-slate-500">
                    <span className="flex items-center gap-1">
                      📄 Source: <strong className="text-emerald-500">{chatAnswer.source}</strong>
                    </span>
                    <span>Page Number: <strong className="text-slate-700 dark:text-slate-300">{chatAnswer.page}</strong></span>
                    <span>Confidence Score: <strong className="text-blue-500">{chatAnswer.conf}</strong></span>
                    {chatAnswer.related !== 'None' && (
                      <span className="flex items-center gap-1">
                        🔗 Related Policy: <strong className="text-slate-600 dark:text-slate-350">{chatAnswer.related}</strong>
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-xs text-slate-400 italic">
                  💡 Select a preset question above or submit an inquiry to the HR copilot index.
                </div>
              )}
            </div>
          </div>

          {/* Form Input */}
          <form 
            onSubmit={(e) => { e.preventDefault(); if(chatQuery.trim()) handleAskHR(chatQuery); }}
            className="flex items-center gap-2 mt-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 px-3.5 py-1.5 rounded-xl"
          >
            <input
              type="text"
              value={chatQuery}
              onChange={(e) => setChatQuery(e.target.value)}
              placeholder="Inquire company handbooks..."
              className="flex-1 bg-transparent border-none focus:outline-none text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-700"
            />
            <button 
              type="submit"
              className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-600 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              QUERY
            </button>
          </form>
        </div>
      </div>

      {/* 3. POLICY SEARCH & ONBOARDING HUB */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Policy management Search */}
        <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-900 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiFileText className="text-emerald-500" />
                Active Policy Management Directory
              </h3>
              {/* Category */}
              <select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 text-[10px] px-2.5 py-1 rounded focus:outline-none text-slate-600"
              >
                {["All", "Leaves", "WFH", "Benefits", "Code of Conduct", "Onboarding", "Reimbursements"].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="relative mt-3">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400">
                <FiSearch className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Filter company guidelines..."
                value={policySearch}
                onChange={(e) => setPolicySearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-lg text-[10.5px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950 dark:focus:border-brand-blue"
              />
            </div>

            <div className="mt-4 space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {filteredHRDocs.map((doc, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-900/80 hover:border-slate-300 dark:hover:border-slate-800 rounded-xl flex items-center justify-between gap-4 transition-colors">
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">{doc.name}</p>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-450 dark:text-slate-500 border border-slate-200 dark:border-slate-800">
                        {doc.cat}
                      </span>
                      <span className="text-[8px] font-bold text-slate-500 px-1.5 py-0.5 rounded">
                        Updated: {doc.date}
                      </span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 text-[8px] font-bold uppercase rounded border tracking-wide flex-shrink-0 ${
                    doc.risk === 'Medium' ? 'bg-amber-500/10 border-amber-500/20 text-amber-600' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600'
                  }`}>
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Onboarding checklist Hub */}
        <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-850 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiUserCheck className="text-emerald-500" />
                New Hire Onboarding Hub
              </h3>
            </div>

            <div className="mt-4 space-y-2.5 text-left">
              {[
                { title: "New Employee Checklist", desc: "Day 1 accounts provisioning, hardware setups, workspace credentials.", state: "Active" },
                { title: "Required Policies Review", desc: "Leaves, benefits handbook, and code of conduct signatures.", state: "Required" },
                { title: "Training Welcome Guides", desc: "Standard department buddy mappings, introductory modules.", state: "Reviewing" },
                { title: "Learning Resources Wiki", desc: "Confluence sync setups, developer workspace runbooks.", state: "Optional" }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-250">{item.title}</span>
                    <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-600 border border-emerald-500/15 text-[8px] font-bold rounded">
                      {item.state}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. COMPLIANCE & KNOWLEDGE HEALTH ANALYTICS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Compliance widget */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-850 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiShield className="text-emerald-500" />
                Compliance & Audit Center
              </h3>
            </div>

            <div className="mt-4 space-y-4 text-left">
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Policy Acceptance Rate</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xl font-extrabold text-emerald-500">98.4%</span>
                  <span className="text-[10px] text-slate-500 font-semibold">120/124 Employees</span>
                </div>
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Audit Readiness Index</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1 block">✓ Compliant & Audited in 2026</span>
              </div>
              <div className="pt-3 border-t border-slate-150 dark:border-slate-850">
                <span className="text-[9px] font-bold text-rose-500 uppercase tracking-wide block">Risk Indicators Alert</span>
                <p className="text-[10px] text-slate-500 mt-0.5">Code of conduct revision has pending updates for 3 teams.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Accessed Policies Donut Chart */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-850 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiActivity className="text-emerald-500" />
                Most Accessed Policies
              </h3>
            </div>

            <div className="h-[150px] flex items-center justify-center mt-3">
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={accessedPoliciesData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={55}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {accessedPoliciesData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-2">
              {accessedPoliciesData.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.fill }} />
                  <span>{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Queries by Department Bar Chart */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-850 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiMessageSquare className="text-emerald-500" />
                Department-wise HR Queries
              </h3>
            </div>

            <div className="h-[150px] flex items-center justify-center mt-3">
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={deptQueriesData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={8} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={8} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                  <Bar dataKey="queries" fill="#10B981" radius={[3, 3, 0, 0]}>
                    {deptQueriesData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>

      {/* 5. HEALTH AND AI RECOMMENDATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Knowledge Quality & Gaps */}
        <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-850 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiInfo className="text-emerald-500" />
                Knowledge Quality Metrics
              </h3>
            </div>

            <div className="mt-4 space-y-3 text-left">
              {[
                { gap: "Workplace Anti-Harassment Refresher guidelines", state: "Missing" },
                { gap: "Outdated Travel Per-Diem Reimbursement limit values", state: "Outdated" }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[8px] font-bold text-rose-500 uppercase tracking-wide">{item.state}</span>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-350 leading-snug mt-0.5">{item.gap}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-rose-500/10 text-rose-600 text-[8px] font-bold rounded">Fix Required</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Suggestions & Recommendations */}
        <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-850 pb-3">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <FiZap className="text-emerald-500" />
                AI Recommendations Engine
              </h3>
            </div>

            <div className="mt-4 space-y-2.5 text-left">
              {[
                { title: "Employee leave policies review", desc: "A 15% question spike rolled in for holiday rollovers. Add a clear rollover FAQ section.", score: "Urgent" },
                { title: "Learning program opportunity", desc: "Suggest adding general learning materials for product training syncs.", score: "Optional" }
              ].map((rec, i) => (
                <div key={i} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl space-y-1 hover:border-slate-350 dark:hover:border-slate-800 transition-colors shadow-sm">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-snug">{rec.title}</span>
                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 text-[8px] font-bold uppercase rounded-full tracking-wider flex-shrink-0">
                      {rec.score}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-relaxed mt-1">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

// -------------------------------------------------------------
// 3. ADMIN DASHBOARD (SYSTEM COMMAND CENTER)
// -------------------------------------------------------------
const AdminDashboard = () => {
  const { documents, getKnowledgeHealthMetrics, slackLogs } = useApp();
  const { healthScore, gapsList } = getKnowledgeHealthMetrics();

  const [activeChartTab, setActiveChartTab] = useState('queries'); // queries, growth
  const [timeframe, setTimeframe] = useState('weekly');

  const recentUploads = documents.slice(0, 5);

  const categoryCounts = {};
  documents.forEach(doc => {
    doc.tags.forEach(tag => {
      categoryCounts[tag] = (categoryCounts[tag] || 0) + 1;
    });
  });

  const pieData = Object.entries(categoryCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  const COLORS = ['#2563EB', '#4F46E5', '#10B981', '#F59E0B', '#EF4444'];

  const docTypesData = [
    { name: 'PDF', value: 24, fill: '#EF4444' },
    { name: 'DOCX', value: 14, fill: '#3B82F6' },
    { name: 'TXT', value: 8, fill: '#F59E0B' },
    { name: 'URL', value: 4, fill: '#10B981' },
    { name: 'Slack Threads', value: 8, fill: '#E01E5A' }
  ];

  const deptDistData = [
    { name: 'HR', docs: 15, fill: '#10B981' },
    { name: 'Engineering', docs: 22, fill: '#4F46E5' },
    { name: 'Finance', docs: 8, fill: '#2563EB' },
    { name: 'Marketing', docs: 6, fill: '#F59E0B' },
    { name: 'Operations', docs: 7, fill: '#EF4444' }
  ];

  const userActivityData = [
    { team: 'Engineering', queries: 642, docs: 45, score: '98%', badge: 'Elite', color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20' },
    { team: 'Human Resources', queries: 321, docs: 30, score: '92%', badge: 'Active', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' },
    { team: 'Product Management', queries: 394, docs: 24, score: '94%', badge: 'Active', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
    { team: 'Marketing', queries: 185, docs: 12, score: '78%', badge: 'Rising', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20' }
  ];

  const searchPerformanceRadial = [
    { name: 'Search Success', value: 95, fill: '#10B981' },
    { name: 'Average Confidence', value: 93, fill: '#2563EB' },
    { name: 'Citation Accuracy', value: 97, fill: '#4F46E5' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="glass p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 border border-brand-blue/15 dark:border-slate-800/80 bg-gradient-to-r from-brand-blue/5 to-brand-indigo/5">
        <div>
          <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-tight">
            IntelliKB Command Center
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl leading-normal">
            Welcome to your organization's AI-Powered workplace knowledge base. Upload files, manage permissions, audit search queries, and sync direct Slack assistant feeds.
          </p>
        </div>

        <div className="flex items-center gap-4 border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3 rounded-2xl shadow-sm">
          <div className="relative w-12 h-12 flex items-center justify-center rounded-full bg-brand-blue/5 border border-brand-blue/15">
            <span className="text-sm font-bold font-display text-brand-blue">{healthScore}%</span>
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">AI KB Health Score</span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5 leading-snug">
              Completeness: Excellent. {gapsList.length} knowledge gaps identified.
            </p>
          </div>
        </div>
      </div>

      {/* KPI stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatsCard title="Total Documents" value={documents.length} icon={FiFileText} change="+8.3%" changeType="positive" sparklineData={[35, 38, 42, 45, 48, 50, documents.length]} />
        <StatsCard title="Knowledge Spaces" value="3" icon={FiLayers} change="Static" changeType="neutral" sparklineData={[3, 3, 3, 3, 3, 3, 3]} />
        <StatsCard title="Active Users (RBAC)" value="24" icon={FiUsers} change="+12.5%" changeType="positive" sparklineData={[18, 19, 21, 20, 22, 23, 24]} />
        <StatsCard title="Questions Asked" value="1,542" icon={FiMessageSquare} change="+24.8%" changeType="positive" sparklineData={[680, 720, 810, 930, 1020, 1100, 1145]} />
        <StatsCard title="AI Answers Generated" value="1,489" icon={FiCpu} change="+22.4%" changeType="positive" sparklineData={[630, 680, 770, 880, 970, 1040, 1080]} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsCard title="Question Activity & Search Volumes" subtitle="Volume of semantic inquiries handled via the Web Console vs. Slack Integration channels">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={MOCK_ANALYTICS_DATA.questionsOverTime} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWeb" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSlack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="queries" name="Web Console" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorWeb)" />
                <Area type="monotone" dataKey="slackQueries" name="Slack Integration" stroke="#4F46E5" strokeWidth={2} fillOpacity={1} fill="url(#colorSlack)" />
              </AreaChart>
            </ResponsiveContainer>
          </AnalyticsCard>
        </div>

        {/* Popular Tags */}
        <div className="lg:col-span-1">
          <AnalyticsCard title="Popular Tags Distribution" subtitle="Grouping of uploaded knowledge based on auto-extracted topic tags">
            <div className="flex justify-center items-center h-[200px] mt-6">
              <span className="text-xs text-slate-400 italic">Popular tags distribution donut chart</span>
            </div>
          </AnalyticsCard>
        </div>
      </div>

      {/* Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass p-5 bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-250 uppercase tracking-wider pb-3 border-b border-slate-100">Recent Uploaded Files</h4>
          <div className="mt-3.5 divide-y divide-slate-100">
            {recentUploads.map(doc => (
              <div key={doc.id} className="py-2.5 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-350 truncate">{doc.name}</span>
                <span className="text-[9px] font-mono text-slate-400">{doc.size}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-5 bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl">
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-250 uppercase tracking-wider pb-3 border-b border-slate-100">Popular Search Topics</h4>
          <div className="mt-3.5 divide-y divide-slate-100">
            {MOCK_QUERIES.slice(0, 5).map((q, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-350">"{q.text}"</span>
                <span className="text-[9px] font-bold text-slate-450 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full">{q.hits} hits</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-5 bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl bg-gradient-to-tr from-brand-danger/0 to-amber-500/5">
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-250 uppercase tracking-wider pb-3 border-b border-slate-100">Knowledge Gaps</h4>
          <div className="mt-3.5 space-y-2">
            {gapsList.map(gap => (
              <div key={gap.id} className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-150 rounded-xl flex justify-between items-center text-xs">
                <span>{gap.missingTopic}</span>
                <span className="text-[9px] font-bold text-emerald-500">{gap.impactScore}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
