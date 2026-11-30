import React from 'react';
import { motion } from 'framer-motion';
import { skillGroups } from '../data/portfolioData';
import { Globe, Boxes, Code2, Sparkles } from 'lucide-react';

export default function Skills() {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Website Development':
        return <Globe className="w-5 h-5 text-brand-400" />;
      case 'WordPress & WooCommerce':
        return <Boxes className="w-5 h-5 text-emerald-400" />;
      case 'Frontend Development':
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'AI & Software Solutions':
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      default:
        return <Code2 className="w-5 h-5 text-brand-400" />;
    }
  };

  const getAccentColor = (index) => {
    switch (index) {
      case 0:
        return 'group-hover:border-brand-500/40 hover:shadow-brand-500/5';
      case 1:
        return 'group-hover:border-emerald-500/40 hover:shadow-emerald-500/5';
      case 2:
        return 'group-hover:border-cyan-500/40 hover:shadow-cyan-500/5';
      case 3:
        return 'group-hover:border-amber-500/40 hover:shadow-amber-500/5';
      default:
        return 'group-hover:border-brand-500/40';
    }
  };

  return (
    <section id="skills" className="py-24 sm:py-32 relative border-t border-slate-200/60 dark:border-slate-800/60">
      
      {/* Subtle ambient lighting */}
      <div className="absolute right-0 top-1/2 w-96 h-96 section-glow -translate-y-1/2 pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-xl mb-16 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold">
            Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            A verified breakdown of platforms, architecture standards, and development tools I employ in production.
          </p>
        </div>

        {/* 4 Bento Capability Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillGroups.map((group, idx) => (
            <div
              key={group.category}
              className={`group p-7 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] shadow-xl backdrop-blur-xl transition-all duration-300 ${getAccentColor(idx)} flex flex-col justify-between space-y-6`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200/60 dark:border-white/5">
                    {getCategoryIcon(group.category)}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    Category 0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {group.description}
                  </p>
                </div>
              </div>

              {/* Elevated Skill Pills */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-white/5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-white/10 hover:border-brand-500/50 hover:bg-white dark:hover:bg-slate-700/80 transition-all shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}