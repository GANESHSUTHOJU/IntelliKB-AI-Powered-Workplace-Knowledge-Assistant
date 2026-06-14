import React from 'react';
import { FiTrendingUp, FiActivity, FiCpu, FiMessageSquare, FiClock, FiDatabase } from 'react-icons/fi';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, Legend, PieChart, Pie, Cell 
} from 'recharts';
import { useApp } from '../context/AppContext';
import StatsCard from '../components/StatsCard';
import AnalyticsCard from '../components/AnalyticsCard';
import { MOCK_ANALYTICS_DATA, MOCK_QUERIES } from '../utils/mockData';

const Analytics = () => {
  const { documents } = useApp();

  const responseTimesData = [
    { label: "Vector Indexing", timeMs: 450, threshold: 3000 },
    { label: "Semantic Retrieval", timeMs: 820, threshold: 5000 },
    { label: "Access Check", timeMs: 120, threshold: 1000 },
    { label: "Response Generation", timeMs: 1250, threshold: 10000 },
    { label: "Total Sync Pipe", timeMs: 2640, threshold: 19000 }
  ];

  const pieColors = ['#2563EB', '#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1'];

  // Top accessed documents list (using preloaded documents tags or details)
  const topAccessedDocs = documents.slice(0, 5).map((d, i) => ({
    ...d,
    views: [450, 390, 310, 240, 195][i],
    rating: ["98%", "96%", "95%", "92%", "94%"][i]
  }));

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none">
          Analytics & Usage Reports
        </h2>
        <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
          Real-time workspace statistics, queries auditing logs, and response metrics.
        </p>
      </div>

      {/* KPI StatsCards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Queries Inbound" 
          value="1,145" 
          icon={FiMessageSquare} 
          change="+24.8%" 
          changeType="positive"
          sparklineData={[680, 720, 810, 930, 1020, 1100, 1145]}
        />
        <StatsCard 
          title="Average Latency Rate" 
          value="2.64s" 
          icon={FiClock} 
          change="-14.2%" 
          changeType="positive" // latency decrease is positive
          sparklineData={[3.2, 3.1, 2.9, 2.8, 2.7, 2.68, 2.64]}
        />
        <StatsCard 
          title="AI Vector Cache Hits" 
          value="96.4%" 
          icon={FiDatabase} 
          change="+4.1%" 
          changeType="positive"
          sparklineData={[92, 93, 93.5, 94.2, 95.1, 95.8, 96.4]}
        />
        <StatsCard 
          title="RAG Hallucination Stops" 
          value="142" 
          icon={FiCpu} 
          change="+18%" 
          changeType="positive"
          sparklineData={[95, 105, 112, 120, 130, 138, 142]}
        />
      </div>

      {/* Recharts Grid Layer 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Line Chart: Queries over time */}
        <AnalyticsCard 
          title="Questions Asked Over Time" 
          subtitle="Daily transaction volume comparing Web Console and Slack Bot channels"
        >
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={MOCK_ANALYTICS_DATA.questionsOverTime} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorWeb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSlack" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
              <Area type="monotone" dataKey="queries" name="Web Console" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorWeb)" />
              <Area type="monotone" dataKey="slackQueries" name="Slack Bot integration" stroke="#4F46E5" strokeWidth={2} fillOpacity={1} fill="url(#colorSlack)" />
            </AreaChart>
          </ResponsiveContainer>
        </AnalyticsCard>

        {/* Bar Chart: Response Latencies */}
        <AnalyticsCard 
          title="Response Time Breakdown (Sub-10s Guarantee)" 
          subtitle="Audit mapping of actual pipeline latency vs. standard SLA caps"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={responseTimesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="label" stroke="#94A3B8" fontSize={9} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
              <Bar dataKey="timeMs" name="Actual Performance (ms)" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="threshold" name="SLA Limit (ms)" fill="#EF4444" radius={[4, 4, 0, 0]} opacity={0.2} />
            </BarChart>
          </ResponsiveContainer>
        </AnalyticsCard>

      </div>

      {/* Recharts Grid Layer 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Bar Chart: Department Engagement */}
        <div className="lg:col-span-2">
          <AnalyticsCard 
            title="Department Engagement Metrics" 
            subtitle="Overall query volumes and active profiles count mapped by corporate group"
          >
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={MOCK_ANALYTICS_DATA.departmentEngagement} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={9.5} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="queries" name="Total Inquiries" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="activeUsers" name="Active Profile IDs" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </AnalyticsCard>
        </div>

        {/* Pie Chart: Top Categories */}
        <div className="lg:col-span-1">
          <AnalyticsCard 
            title="Document Space Breakdown" 
            subtitle="Overall document counts categorized by active storage scope"
          >
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={MOCK_ANALYTICS_DATA.categoryDistribution.slice(0, 4)}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {MOCK_ANALYTICS_DATA.categoryDistribution.slice(0, 4).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 mt-1">
              {MOCK_ANALYTICS_DATA.categoryDistribution.slice(0, 4).map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: pieColors[index % pieColors.length] }} />
                  <span className="text-[9.5px] text-slate-500 font-bold uppercase">{entry.name} ({entry.value})</span>
                </div>
              ))}
            </div>
          </AnalyticsCard>
        </div>

      </div>

      {/* Top Accessed Documents table */}
      <div className="glass p-5 rounded-2xl border border-slate-200/55 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3 mb-4">
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <FiActivity className="text-brand-blue" />
            Top Accessed Knowledge Files
          </h4>
          <span className="text-[10px] text-slate-400 font-semibold">Ordered by monthly hits</span>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-left">
            <thead className="bg-slate-50 dark:bg-slate-950/20 text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th scope="col" className="px-6 py-3">Document Title</th>
                <th scope="col" className="px-6 py-3">Access Space</th>
                <th scope="col" className="px-6 py-3">Format Type</th>
                <th scope="col" className="px-6 py-3 text-right">Confidence Rating</th>
                <th scope="col" className="px-6 py-3 text-right">Monthly Clicks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-350">
              {topAccessedDocs.map(doc => (
                <tr key={doc.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors">
                  <td className="px-6 py-3.5 font-bold text-slate-800 dark:text-slate-200">{doc.name}</td>
                  <td className="px-6 py-3.5 uppercase"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold">{doc.space}</span></td>
                  <td className="px-6 py-3.5 font-mono text-[10.5px]">{doc.type}</td>
                  <td className="px-6 py-3.5 text-right font-bold text-emerald-500">{doc.rating}</td>
                  <td className="px-6 py-3.5 text-right font-mono font-bold text-slate-600">{doc.views} views</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Analytics;
