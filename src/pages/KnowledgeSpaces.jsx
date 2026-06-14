import React from 'react';
import { FiLayers, FiLock, FiUsers, FiGlobe, FiInfo, FiActivity } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import WorkspaceCard from '../components/WorkspaceCard';

const KnowledgeSpaces = () => {
  const { documents, usersList, currentUser, activeSpace } = useApp();

  // Divide documents count by space
  const personalDocsCount = documents.filter(d => d.space === 'personal').length;
  const teamDocsCount = documents.filter(d => d.space === 'team').length;
  const orgDocsCount = documents.filter(d => d.space === 'organization').length;

  // Active space object details for side summary
  const getSpaceMeta = () => {
    switch(activeSpace) {
      case 'personal':
        return {
          title: "Personal Space",
          desc: "Your private sandbox. Files here are visible only to you. Ideal for drafted guides, stock credentials, and individual task OKRs.",
          access: "Owner Only",
          auditLog: [
            { act: "Indexed stock-options.pdf", time: "Feb 12" },
            { act: "Created API test key", time: "Apr 01" }
          ]
        };
      case 'team':
        return {
          title: `${currentUser.team} Team Space`,
          desc: "Shared namespace for department members. Used for code standards, deployment scripts, planning checklists, and sprints syncs.",
          access: `Teammates (${currentUser.team})`,
          auditLog: [
            { act: "Admin updated code-review-standards.docx", time: "Mar 05" },
            { act: "Developer uploaded product-roadmap-2026.pdf", time: "Jan 20" }
          ]
        };
      default:
        return {
          title: "Organization Space",
          desc: "Universal repository visible to all domains. Used for official HR policy Handbooks, benefits files, travel claims expense guides, and brand guidelines.",
          access: "All Authenticated Users",
          auditLog: [
            { act: "HR uploaded leave-policy.pdf", time: "Jan 15" },
            { act: "HR uploaded employee-benefits-2026.pdf", time: "Jan 01" }
          ]
        };
    }
  };

  const currentSpaceMeta = getSpaceMeta();

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none">
          Knowledge Spaces Matrix
        </h2>
        <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
          Access control groups mapping document boundaries dynamically.
        </p>
      </div>

      {/* Workspace Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <WorkspaceCard
          spaceId="personal"
          title="Personal Space"
          description="Private files index. Only you can run queries against this scope. Ideal for draft research and specific budget keys."
          count={personalDocsCount}
          permissionType="Owner (Admin)"
          members={[currentUser]}
        />
        <WorkspaceCard
          spaceId="team"
          title={`${currentUser.team} Space`}
          description="Workspace shared exclusively among your direct team members. Used for codes, specs, and deploy playbooks."
          count={teamDocsCount}
          permissionType="Collaborator"
          members={usersList.filter(u => u.team === currentUser.team)}
        />
        <WorkspaceCard
          spaceId="organization"
          title="Organization Space"
          description="Company-wide directory accessible by all domains. Housing HR leave policies, dental benefits, and brand guides."
          count={orgDocsCount}
          permissionType="Reader (Public)"
          members={usersList}
        />
      </div>

      {/* Dynamic Detail Panel based on selection */}
      <div className="glass p-6 rounded-2xl border border-slate-200/55 dark:border-slate-850 bg-white dark:bg-slate-900/60 shadow-sm max-w-4xl">
        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-805 pb-3">
          <div className="p-1.5 bg-brand-blue/5 text-brand-blue rounded-lg">
            <FiInfo className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Space Configurations & Audits
            </h4>
            <span className="text-[10px] text-slate-400 font-semibold">Active context details: {currentSpaceMeta.title}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-5">
          <div className="space-y-3">
            <div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Description</span>
              <p className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed font-medium mt-1">
                {currentSpaceMeta.desc}
              </p>
            </div>
            <div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Gatekeeper Policy</span>
              <p className="text-xs text-slate-700 dark:text-slate-350 font-bold mt-0.5">
                Role Permissions Enforced: {currentSpaceMeta.access}
              </p>
            </div>
          </div>

          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1">
              <FiActivity className="w-3.5 h-3.5 text-slate-400" /> Recent Activity Logs
            </span>
            <div className="space-y-2">
              {currentSpaceMeta.auditLog.map((log, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs border border-slate-150/40 dark:border-slate-850/20">
                  <span className="text-slate-700 dark:text-slate-350 font-medium truncate max-w-[200px]" title={log.act}>{log.act}</span>
                  <span className="text-[9px] text-slate-400 font-mono flex-shrink-0">{log.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default KnowledgeSpaces;
