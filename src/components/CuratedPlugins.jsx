import React from 'react';
import { allProjectsList } from '../data/portfolioData';
import { ArrowUpRight, Puzzle, TerminalSquare, Bot, CheckCircle2 } from 'lucide-react';

const engineeringItems = [
  { id: 'woo-bundlecraft', kind: 'plugin', status: 'Completed' },
  { id: 'multiplicity-booking-plugin', kind: 'plugin', status: 'Completed' },
  { id: 'woobookify', kind: 'plugin', status: 'Completed' },
  { id: 'final-suspect-portal', kind: 'software', status: 'Completed' },
  { id: 'wc-google-sheets-sync', kind: 'plugin', status: 'Completed' },
  { id: 'finalsuspect-shipping', kind: 'plugin', status: 'Completed' },
  { id: 'my-ai-system', kind: 'ai', status: 'Completed' },
];

export default function CuratedPlugins({ onSelectProject, onOpenAllProjects }) {
  const items = engineeringItems
    .map((entry) => {
      const project = allProjectsList.find((p) => p.id === entry.id);
      return project ? { ...project, kind: entry.kind, devStatus: entry.status } : null;
    })
    .filter(Boolean);

  const getKindVisuals = (kind) => {
    switch (kind) {
      case 'software':
        return {
          label: 'FULL-STACK SOFTWARE',
          icon: <TerminalSquare className="w-4 h-4 text-sky-400" />,
          badgeClass: 'text-sky-300 bg-sky-500/10 border-sky-500/20',
          topAccent: 'border-t-2 border-t-sky-500/50',
        };
      case 'ai':
        return {
          label: 'AI & AUTOMATION',
          icon: <Bot className="w-4 h-4 text-amber-300" />,
          badgeClass: 'text-amber-300 bg-amber-500/10 border-amber-500/20',
          topAccent: 'border-t-2 border-t-amber-400/50',
        };
      default:
        return {
          label: 'WORDPRESS / WOO PLUGIN',
          icon: <Puzzle className="w-4 h-4 text-[#A3E635]" />,
          badgeClass: 'text-[#A3E635] bg-[#A3E635]/10 border-[#A3E635]/20',
          topAccent: 'border-t-2 border-t-[#A3E635]/50',
        };
    }
  };

  return (
    <section id="plugins" className="py-20 sm:py-24 border-t border-zinc-800/80">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#A3E635] block">
              02 / ENGINEERING &amp; DEVELOPMENT
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-white">
              Plugins, Software &amp; AI Systems
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Custom WordPress extensions, full-stack management portals, and automated QA workflows.
          </p>
        </div>

        {/* Visually Distinct Engineering Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const visual = getKindVisuals(item.kind);
            const isWide = idx === 6; // Give the 7th item clean full-row balance on 3-col desktop
            return (
              <article
                key={item.id}
                className={`rounded-2xl bg-[#181A1F] border border-zinc-800/90 ${visual.topAccent} hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/20 p-6 flex flex-col justify-between space-y-5 ${
                  isWide ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Category & Status */}
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono border ${visual.badgeClass}`}>
                      {visual.icon}
                      <span>{visual.label}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A3E635]" />
                      <span>{item.devStatus}</span>
                    </span>
                  </div>

                  {/* Title & Explanation */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectProject(item)}
                        className="text-left hover:text-[#A3E635] transition-colors"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <p className="text-sm text-zinc-400 leading-[1.65]">
                      {item.brief}
                    </p>
                  </div>
                </div>

                {/* Stack & Details Link */}
                <div className="space-y-4 pt-2 border-t border-zinc-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono text-zinc-300 bg-[#111214] border border-zinc-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => onSelectProject(item)}
                      className="text-[#A3E635] hover:text-[#BEF264] font-semibold transition-colors"
                    >
                      Details →
                    </button>

                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                      >
                        <span>Live Dashboard</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Archive Trigger Card */}
        <div className="mt-8 rounded-2xl bg-[#181A1F] border border-zinc-800/90 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-zinc-400">
            Explore the full archive including the React Native Quiz App and FriendVerse 3D Web App.
          </p>
          <button
            type="button"
            onClick={onOpenAllProjects}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#111214] hover:bg-zinc-900 text-[#A3E635] border border-zinc-800 hover:border-[#A3E635]/50 transition-colors self-start sm:self-auto shrink-0"
          >
            View All Projects →
          </button>
        </div>

      </div>
    </section>
  );
}
