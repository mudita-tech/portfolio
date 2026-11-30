import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { verifiedProjects } from '../data/portfolioData';
import ProjectPlaceholder from './ProjectPlaceholder';
import CaseStudyModal from './CaseStudyModal';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  Boxes, 
  CalendarClock, 
  Sheet, 
  Truck, 
  CalendarCheck, 
  ScanEye, 
  Cpu, 
  UserCheck, 
  Database, 
  Smartphone, 
  Code2, 
  Layers,
  CheckCircle2,
  Filter
} from 'lucide-react';

const filterCategories = [
  'All Projects',
  'Websites',
  'WordPress Plugins',
  'WooCommerce',
  'AI Solutions',
  'Full-Stack Applications'
];

const pluginIcons = {
  Boxes: Boxes,
  CalendarClock: CalendarClock,
  Sheet: Sheet,
  Truck: Truck,
  CalendarCheck: CalendarCheck,
  ScanEye: ScanEye,
  Cpu: Cpu,
  UserCheck: UserCheck,
  Database: Database,
  Smartphone: Smartphone,
  Sparkles: Sparkles,
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  // Filter logic
  const filteredProjects = activeFilter === 'All Projects'
    ? verifiedProjects
    : verifiedProjects.filter(p => {
        if (activeFilter === 'Websites') return p.category === 'Websites';
        if (activeFilter === 'WordPress Plugins') return p.category === 'WordPress Plugins';
        if (activeFilter === 'WooCommerce') return p.category === 'WooCommerce';
        if (activeFilter === 'AI Solutions') return p.category === 'AI Solutions';
        if (activeFilter === 'Full-Stack Applications') return p.category === 'Full-Stack Applications';
        return true;
      });

  // Category subsets for curated section display when "All Projects" is selected
  const websitesList = verifiedProjects.filter(p => p.section === 'websites');
  const pluginsList = verifiedProjects.filter(p => p.section === 'plugins');
  const aiList = verifiedProjects.filter(p => p.section === 'ai-solutions');
  const fullstackList = verifiedProjects.filter(p => p.section === 'fullstack');

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-[#070b13]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-400">
            Portfolio Showcase
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Verified Work & Engineering Portfolio
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            From live client websites and custom WooCommerce plugins to full-stack platforms and automated AI verification workflows.
          </p>

          {/* Functional Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/25 scale-105'
                    : 'bg-white dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================
            VIEW MODE: FILTERED GRID (When user chooses specific tab)
        ======================================================== */}
        {activeFilter !== 'All Projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
                Showing {filteredProjects.length} Verified {activeFilter}
              </span>
              <button
                onClick={() => setActiveFilter('All Projects')}
                className="text-xs font-mono text-brand-600 dark:text-brand-400 hover:underline"
              >
                Reset to Full Showcase
              </button>
            </div>

            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="group flex flex-col glass-panel rounded-2xl overflow-hidden hover:shadow-2xl hover:border-brand-500/40 transition-all duration-300"
                  >
                    {/* Visual Preview */}
                    <div
                      onClick={() => setSelectedCaseStudy(project)}
                      className="cursor-pointer relative overflow-hidden bg-slate-950"
                    >
                      {project.screenshot ? (
                        <img
                          src={project.screenshot}
                          alt={project.title}
                          className="w-full h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <ProjectPlaceholder projectId={project.id} title={project.title} />
                      )}
                      
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3.5 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-md flex items-center gap-1.5">
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-brand-600 dark:text-brand-400 font-bold uppercase">
                            {project.category}
                          </span>
                          {project.status && (
                            <span className="text-[10px] text-slate-500 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                              {project.status}
                            </span>
                          )}
                        </div>

                        <h3
                          onClick={() => setSelectedCaseStudy(project)}
                          className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                          {project.brief}
                        </p>

                        {/* Contribution snapshot */}
                        <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/80">
                          <strong className="text-slate-700 dark:text-slate-300">Role:</strong> {project.myContribution}
                        </div>
                      </div>

                      {/* Tech & Actions */}
                      <div className="space-y-3 pt-3 border-t border-slate-200/80 dark:border-slate-800">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((t) => (
                            <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedCaseStudy(project)}
                            className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white text-slate-800 dark:text-slate-200 transition-colors flex items-center justify-center gap-1.5"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2.5 rounded-xl text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white transition-colors"
                              title="Visit Live Site"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {/* ========================================================
            VIEW MODE: ALL PROJECTS (Curated Architectural Sections)
        ======================================================== */}
        {activeFilter === 'All Projects' && (
          <div className="space-y-28">

            {/* ----------------------------------------------------
                SECTION 1: FEATURED WEBSITES
            ---------------------------------------------------- */}
            <div id="section-websites" className="space-y-8">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
                    Section 01
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Featured Client Websites
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Live production websites engineered and customized for verified clients across industries.
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded-full w-fit">
                  <ShieldCheck className="w-4 h-4" /> Live Verified Websites
                </span>
              </div>

              {/* Websites Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {websitesList.map((site) => (
                  <div
                    key={site.id}
                    className="group glass-panel rounded-2xl overflow-hidden hover:shadow-2xl hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Large Screenshot Preview */}
                    <div
                      onClick={() => setSelectedCaseStudy(site)}
                      className="cursor-pointer relative overflow-hidden bg-slate-950 aspect-[16/10]"
                    >
                      <img
                        src={site.screenshot}
                        alt={site.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                        <span className="px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold shadow-lg flex items-center gap-2">
                          <span>Explore Case Study</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-brand-600 dark:text-brand-400 font-semibold uppercase">
                            {site.type}
                          </span>
                          <span className="text-slate-400">Live Client Site</span>
                        </div>

                        <h4
                          onClick={() => setSelectedCaseStudy(site)}
                          className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors cursor-pointer"
                        >
                          {site.title}
                        </h4>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {site.brief}
                        </p>

                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 text-xs space-y-1">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">My Contribution:</span>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            {site.myContribution}
                          </p>
                        </div>
                      </div>

                      {/* Tech & Actions */}
                      <div className="space-y-4 pt-3 border-t border-slate-200/80 dark:border-slate-800">
                        <div className="flex flex-wrap gap-1.5">
                          {site.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setSelectedCaseStudy(site)}
                            className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
                          >
                            View Case Study
                          </button>
                          <a
                            href={site.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-md shadow-brand-600/20 transition-all hover:scale-105"
                          >
                            <span>Visit Live Website</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ----------------------------------------------------
                SECTION 2: PLUGINS I'VE DEVELOPED ("Building Beyond Websites")
            ---------------------------------------------------- */}
            <div id="section-plugins" className="space-y-8">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
                  Section 02 • Core Engineering
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Building Beyond Websites
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 italic">
                  "Custom plugins and tailored solutions that solve real business problems."
                </p>
              </div>

              {/* Custom Plugins Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {pluginsList.map((plugin) => {
                  const Icon = pluginIcons[plugin.icon] || Boxes;

                  return (
                    <div
                      key={plugin.id}
                      className="group glass-panel rounded-2xl overflow-hidden hover:shadow-2xl hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Interactive Visual Identity Mockup or Screenshot */}
                      <div
                        onClick={() => setSelectedCaseStudy(plugin)}
                        className="cursor-pointer relative overflow-hidden bg-slate-950 aspect-[16/10]"
                      >
                        {plugin.screenshot ? (
                          <img
                            src={plugin.screenshot}
                            alt={plugin.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <ProjectPlaceholder projectId={plugin.id} title={plugin.title} />
                        )}
                        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-xs font-bold shadow-md flex items-center gap-1.5">
                            <span>View Details</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>

                      {/* Plugin Details */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[11px] font-semibold text-brand-600 dark:text-brand-400 uppercase">
                              {plugin.subCategory}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                              {plugin.version}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4
                              onClick={() => setSelectedCaseStudy(plugin)}
                              className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors cursor-pointer"
                            >
                              {plugin.title}
                            </h4>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                            {plugin.brief}
                          </p>

                          {/* Highlights Preview */}
                          <div className="pt-2 space-y-1">
                            {plugin.highlights.slice(0, 2).map((h, i) => (
                              <div key={i} className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                                <span className="text-brand-500 mt-0.5">•</span>
                                <span className="line-clamp-1">{h}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Card Footer */}
                        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                          <div className="flex flex-wrap gap-1.5">
                            {plugin.technologies.slice(0, 3).map((tech) => (
                              <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedCaseStudy(plugin)}
                              className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-brand-600/10 dark:bg-brand-950/40 hover:bg-brand-600 hover:text-white text-brand-600 dark:text-brand-300 transition-colors flex items-center justify-center gap-1.5"
                            >
                              <span>View Architecture</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                            {plugin.liveUrl && (
                              <a
                                href={plugin.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-2.5 rounded-xl text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-sm transition-colors flex items-center gap-1"
                                title="Open Live Dashboard"
                              >
                                <span>Dashboard</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ----------------------------------------------------
                SECTION 3: AI & INTELLIGENT SOLUTIONS
            ---------------------------------------------------- */}
            <div id="section-ai" className="space-y-8">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
                  Section 03 • Emerging Tech
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  AI & Intelligent Software Solutions
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Automated visual testing engines, agentic CLI systems, and computer vision architectures.
                </p>
              </div>

              {/* AI Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {aiList.map((aiProject) => {
                  const Icon = pluginIcons[aiProject.icon] || Cpu;

                  return (
                    <div
                      key={aiProject.id}
                      className="group glass-panel rounded-2xl overflow-hidden hover:shadow-2xl hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div
                        onClick={() => setSelectedCaseStudy(aiProject)}
                        className="cursor-pointer relative overflow-hidden"
                      >
                        <ProjectPlaceholder projectId={aiProject.id} title={aiProject.title} />
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[11px] font-semibold text-brand-600 dark:text-brand-400 uppercase">
                              {aiProject.subCategory}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                              aiProject.status.includes('Active')
                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                : aiProject.status.includes('Core')
                                ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                                : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                            }`}>
                              {aiProject.status}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4
                              onClick={() => setSelectedCaseStudy(aiProject)}
                              className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors cursor-pointer"
                            >
                              {aiProject.title}
                            </h4>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                            {aiProject.brief}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                          <div className="flex flex-wrap gap-1.5">
                            {aiProject.technologies.slice(0, 3).map((tech) => (
                              <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <button
                            onClick={() => setSelectedCaseStudy(aiProject)}
                            className="w-full py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-brand-600 hover:text-white text-slate-800 dark:text-slate-200 transition-colors flex items-center justify-center gap-1.5"
                          >
                            <span>Explore Implementation</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ----------------------------------------------------
                SECTION 4: FULL-STACK PROJECTS
            ---------------------------------------------------- */}
            <div id="section-fullstack" className="space-y-8">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold">
                  Section 04 • Software Architecture
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Full-Stack Applications & Systems
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Enterprise management portals, cross-platform mobile applications, and 3D web platforms.
                </p>
              </div>

              {/* Full-Stack Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {fullstackList.map((app) => {
                  const Icon = pluginIcons[app.icon] || Database;

                  return (
                    <div
                      key={app.id}
                      className="group glass-panel rounded-2xl overflow-hidden hover:shadow-2xl hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div
                        onClick={() => setSelectedCaseStudy(app)}
                        className="cursor-pointer relative overflow-hidden"
                      >
                        <ProjectPlaceholder projectId={app.id} title={app.title} />
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[11px] font-semibold text-brand-600 dark:text-brand-400 uppercase">
                              {app.subCategory}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-blue-500/10 text-blue-500 border border-blue-500/20">
                              {app.badge}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <h4
                              onClick={() => setSelectedCaseStudy(app)}
                              className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors cursor-pointer"
                            >
                              {app.title}
                            </h4>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                            {app.brief}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                          <div className="flex flex-wrap gap-1.5">
                            {app.technologies.slice(0, 3).map((tech) => (
                              <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <button
                            onClick={() => setSelectedCaseStudy(app)}
                            className="w-full py-2.5 rounded-xl text-xs font-semibold bg-brand-600/10 hover:bg-brand-600 hover:text-white text-brand-600 dark:text-brand-300 transition-colors flex items-center justify-center gap-1.5"
                          >
                            <span>Read Full Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Comprehensive Phase 7 Case Study Modal */}
      {selectedCaseStudy && (
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}
    </section>
  );
}
