import React, { useState, useMemo } from 'react';
import { 
  KNOWLEDGE_GRAPH_NODES, 
  KNOWLEDGE_GRAPH_EDGES, 
  MOCK_DOCUMENTS 
} from '../utils/mockData';
import { FiSliders, FiFileText, FiUsers, FiTag, FiLayers, FiMaximize2, FiInfo } from 'react-icons/fi';

const KnowledgeGraph = () => {
  const [activeFilter, setActiveFilter] = useState('all'); // all, document, team, project, topic
  const [selectedNode, setSelectedNode] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  const width = 750;
  const height = 480;
  const centerX = width / 2;
  const centerY = height / 2;

  // 1. Calculate positions deterministically based on concentric rings
  const positionedNodes = useMemo(() => {
    const teams = KNOWLEDGE_GRAPH_NODES.filter(n => n.type === 'team');
    const projects = KNOWLEDGE_GRAPH_NODES.filter(n => n.type === 'project');
    const topics = KNOWLEDGE_GRAPH_NODES.filter(n => n.type === 'topic');
    const docs = KNOWLEDGE_GRAPH_NODES.filter(n => n.type === 'document');

    const coords = {};

    // Center Teams (Inner Ring - Radius 90)
    teams.forEach((node, i) => {
      const angle = (i / teams.length) * 2 * Math.PI;
      coords[node.id] = {
        ...node,
        x: centerX + Math.cos(angle) * 85,
        y: centerY + Math.sin(angle) * 85,
        radius: 18,
        color: '#818CF8' // Indigo
      };
    });

    // Intermediate Ring - Topics & Projects (Radius 165)
    const midNodes = [...projects, ...topics];
    midNodes.forEach((node, i) => {
      const angle = (i / midNodes.length) * 2 * Math.PI + Math.PI/4;
      coords[node.id] = {
        ...node,
        x: centerX + Math.cos(angle) * 160,
        y: centerY + Math.sin(angle) * 160,
        radius: 15,
        color: node.type === 'project' ? '#EC4899' : '#10B981' // Pink / Emerald
      };
    });

    // Outer Ring - Documents (Radius 240)
    docs.forEach((node, i) => {
      const angle = (i / docs.length) * 2 * Math.PI;
      coords[node.id] = {
        ...node,
        x: centerX + Math.cos(angle) * 235,
        y: centerY + Math.sin(angle) * 235,
        radius: 12,
        color: '#3B82F6' // Blue
      };
    });

    return coords;
  }, [centerX, centerY]);

  // 2. Filter nodes and edges based on toolbar filters
  const filteredNodes = useMemo(() => {
    if (activeFilter === 'all') return positionedNodes;
    
    const filtered = {};
    Object.entries(positionedNodes).forEach(([id, node]) => {
      if (node.type === activeFilter) {
        filtered[id] = node;
      }
    });
    return filtered;
  }, [positionedNodes, activeFilter]);

  const visibleEdges = useMemo(() => {
    return KNOWLEDGE_GRAPH_EDGES.filter(edge => {
      const sourceNode = positionedNodes[edge.source];
      const targetNode = positionedNodes[edge.target];
      if (!sourceNode || !targetNode) return false;

      // Filtered edges are shown if either connected node matches active filter (or in 'all')
      if (activeFilter === 'all') return true;
      return sourceNode.type === activeFilter || targetNode.type === activeFilter;
    });
  }, [positionedNodes, activeFilter]);

  // Find relationships for selected node details panel
  const relatedDocumentsList = useMemo(() => {
    if (!selectedNode) return [];
    
    // Find edges where selectedNode is source or target
    const connections = KNOWLEDGE_GRAPH_EDGES.filter(edge => 
      edge.source === selectedNode.id || edge.target === selectedNode.id
    );

    const relatedIds = connections.map(edge => 
      edge.source === selectedNode.id ? edge.target : edge.source
    );

    // Get the documents from main mock database if they are in these ids
    return MOCK_DOCUMENTS.filter(doc => 
      relatedIds.includes(doc.id) || 
      doc.tags.includes(selectedNode.label) || 
      (selectedNode.type === 'team' && doc.space === 'team' && doc.tags.includes(selectedNode.label.split(' ')[0]))
    );
  }, [selectedNode]);

  const getNodeIcon = (type) => {
    switch(type) {
      case 'team': return <FiUsers className="w-4 h-4 text-indigo-500" />;
      case 'project': return <FiLayers className="w-4 h-4 text-pink-500" />;
      case 'topic': return <FiTag className="w-4 h-4 text-emerald-500" />;
      default: return <FiFileText className="w-4 h-4 text-brand-blue" />;
    }
  };

  // Check if edge is highlighted based on selection or hover
  const isEdgeHighlighted = (source, target) => {
    if (!selectedNode && !hoveredNode) return false;
    const activeId = selectedNode?.id || hoveredNode?.id;
    return source === activeId || target === activeId;
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      
      {/* Graph Visual Panel */}
      <div className="xl:col-span-2 glass p-5 rounded-2xl flex flex-col border border-slate-200/55 dark:border-slate-800/80 shadow-sm">
        
        {/* Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-850 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-brand-blue">
              <FiMaximize2 className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                Workplace Knowledge Web
              </h4>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                Dynamic visual graphing of files, projects, and department nodes.
              </p>
            </div>
          </div>

          {/* Filtering buttons */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl">
            {['all', 'document', 'team', 'project', 'topic'].map(filter => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setSelectedNode(null);
                }}
                className={`
                  px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all
                  ${activeFilter === filter 
                    ? 'bg-white dark:bg-slate-900 text-brand-blue shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}
                `}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic SVG Drawing Area */}
        <div className="relative flex-1 w-full bg-slate-50/50 dark:bg-slate-950/20 rounded-xl overflow-hidden mt-4 border border-slate-150/40 dark:border-slate-850/30 flex items-center justify-center min-h-[400px]">
          <svg className="w-full h-full max-h-[440px] select-none" viewBox={`0 0 ${width} ${height}`}>
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* 1. Draw Edges (Links) */}
            {visibleEdges.map((edge, idx) => {
              const s = positionedNodes[edge.source];
              const t = positionedNodes[edge.target];
              if (!s || !t) return null;
              
              const isHighlighted = isEdgeHighlighted(edge.source, edge.target);

              return (
                <line
                  key={`edge_${idx}`}
                  x1={s.x}
                  y1={s.y}
                  x2={t.x}
                  y2={t.y}
                  stroke={isHighlighted ? '#6366F1' : '#CBD5E1'}
                  strokeWidth={isHighlighted ? '2.5' : '1'}
                  strokeOpacity={isHighlighted ? '0.9' : '0.3'}
                  className="transition-all duration-200 dark:stroke-slate-700/60"
                  style={{
                    stroke: isHighlighted ? '#6366F1' : undefined
                  }}
                />
              );
            })}

            {/* 2. Draw Nodes (circles + labels) */}
            {Object.entries(filteredNodes).map(([id, node]) => {
              const isSelected = selectedNode?.id === id;
              const isHovered = hoveredNode?.id === id;
              const isNodeHighlighted = isSelected || isHovered;

              return (
                <g 
                  key={id}
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-pointer"
                  onClick={() => setSelectedNode(node)}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  {/* Outer glow ring for active nodes */}
                  {isNodeHighlighted && (
                    <circle
                      r={node.radius + 6}
                      fill="none"
                      stroke="#818CF8"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                      className="graph-node-pulse"
                    />
                  )}

                  {/* Core Node Circle */}
                  <circle
                    r={node.radius}
                    fill={node.color}
                    stroke={isSelected ? '#FFFFFF' : 'none'}
                    strokeWidth={isSelected ? '2.5' : '0'}
                    filter={isNodeHighlighted ? 'url(#glow)' : 'none'}
                    className="transition-all duration-300 shadow-lg"
                  />

                  {/* Type abbreviation code */}
                  <text
                    dy="3"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9px"
                    fontWeight="bold"
                    className="font-mono pointer-events-none"
                  >
                    {node.type.substring(0, 1).toUpperCase()}
                  </text>

                  {/* Node Label Text */}
                  <text
                    y={node.radius + 14}
                    textAnchor="middle"
                    fill={isNodeHighlighted ? '#6366F1' : '#64748B'}
                    fontSize="9.5px"
                    fontWeight={isNodeHighlighted ? 'bold' : 'normal'}
                    className="font-sans select-none pointer-events-none transition-colors duration-200 dark:fill-slate-400"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
          
          {/* Chart Legend Overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-3 bg-white/80 dark:bg-slate-900/80 px-3 py-2 border border-slate-200/50 dark:border-slate-800/80 backdrop-blur-sm rounded-xl text-[9px] font-bold uppercase tracking-wider text-slate-500">
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-brand-blue" /> Doc</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-400" /> Team</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-500" /> Project</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Topic</div>
          </div>
        </div>
      </div>

      {/* Node Details Inspection Sidebar Card */}
      <div className="xl:col-span-1 flex flex-col gap-4">
        {selectedNode ? (
          <div className="glass p-5 rounded-2xl flex flex-col border border-slate-200/55 dark:border-slate-800/80 shadow-sm flex-1 min-h-[300px]">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800/60 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  {getNodeIcon(selectedNode.type)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-150 uppercase tracking-wide">
                    {selectedNode.type} Node
                  </h4>
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {selectedNode.label}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedNode(null)}
                className="text-[10px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Clear
              </button>
            </div>

            {/* Dynamic Relation Details */}
            <div className="mt-4 flex-1 space-y-4">
              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <FiInfo className="w-3.5 h-3.5" /> Context Group
                </label>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mt-1">
                  Categorized under **{selectedNode.group}**
                </p>
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  Associated Knowledge Base Documents ({relatedDocumentsList.length})
                </label>
                
                <div className="mt-2 space-y-1.5 max-h-64 overflow-y-auto">
                  {relatedDocumentsList.length > 0 ? (
                    relatedDocumentsList.map(doc => (
                      <div 
                        key={doc.id}
                        onClick={() => {
                          // redirect to doc path
                          window.location.hash = `#/documents?id=${doc.id}`;
                        }}
                        className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800/40 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-150/40 dark:border-slate-850/20 cursor-pointer transition-all duration-150"
                      >
                        <FiFileText className="w-3.5 h-3.5 text-brand-blue flex-shrink-0" />
                        <span className="text-xs text-slate-700 dark:text-slate-350 truncate font-medium">
                          {doc.name}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 dark:text-slate-500 italic mt-1">
                      No explicit files are linked to this node. Link one by tagging it during document edit sessions.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-slate-200/55 dark:border-slate-800/80 shadow-sm flex-1 min-h-[300px]">
            <div className="p-3 bg-slate-100 dark:bg-slate-850 rounded-full text-slate-400 mb-3">
              <FiInfo className="w-6 h-6 animate-pulse-slow" />
            </div>
            <h4 className="text-xs font-bold text-slate-750 dark:text-slate-300 uppercase tracking-wider">
              Node Inspector
            </h4>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 max-w-xs mt-1 font-medium">
              Click on any node in the circular graph visualizer to inspect linked documents, dependencies, and project scope details.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default KnowledgeGraph;
