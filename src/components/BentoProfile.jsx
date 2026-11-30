import React from 'react';
import { Globe, Puzzle, BrainCircuit, Layers, Cpu, Briefcase } from 'lucide-react';

export default function BentoProfile() {
  return (
    <section id="bento" className="py-20 sm:py-24 border-t border-zinc-800/80">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#A3E635] block">
              03 / CAPABILITIES BENTO
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-white">
              What I Build &amp; Work With
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            A structured snapshot of my technical domains, tools, and agency workflow.
          </p>
        </div>

        {/* Varied Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
          
          {/* Card 1: WordPress Development (7 cols) */}
          <div className="md:col-span-6 lg:col-span-7 rounded-2xl bg-[#181A1F] border border-zinc-800/90 hover:border-zinc-700 transition-colors p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-lg shadow-black/20">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-center text-[#A3E635]">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                CMS ARCHITECTURE
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">WordPress Development</h3>
              <p className="text-[15px] text-zinc-400 leading-relaxed">
                End-to-end client websites using Divi 4 &amp; Divi 5, Elementor, and custom theme templates—engineered for mobile responsiveness, clean typography, and fast page loads.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {['WordPress Core', 'Divi 4 & 5', 'Elementor', 'Core Web Vitals'].map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-mono text-zinc-300 bg-[#111214] border border-zinc-800">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Custom Plugin Development (5 cols) */}
          <div className="md:col-span-6 lg:col-span-5 rounded-2xl bg-[#181A1F] border border-zinc-800/90 hover:border-zinc-700 transition-colors p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-lg shadow-black/20">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-center text-[#A3E635]">
                <Puzzle className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                PHP &amp; WOOCOMMERCE
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Custom Plugin Development</h3>
              <p className="text-[15px] text-zinc-400 leading-relaxed">
                Modular PSR-4 plugins with custom database tables, HPOS compatibility, WooCommerce cart hooks, and strict CSRF nonce validation.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {['PHP 8+', 'WooCommerce', 'HPOS', 'MySQL'].map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-mono text-zinc-300 bg-[#111214] border border-zinc-800">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: AI & Machine Learning (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 rounded-2xl bg-[#181A1F] border border-zinc-800/90 hover:border-zinc-700 transition-colors p-6 flex flex-col justify-between space-y-4 shadow-lg shadow-black/20">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-center text-[#A3E635]">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono text-zinc-500">AI / QA</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">AI &amp; Machine Learning</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                AI/ML internship foundation combined with Python &amp; Playwright automation for DOM verification and regression testing.
              </p>
            </div>
          </div>

          {/* Card 4: Full-Stack Applications (4 cols) */}
          <div className="md:col-span-3 lg:col-span-4 rounded-2xl bg-[#181A1F] border border-zinc-800/90 hover:border-zinc-700 transition-colors p-6 flex flex-col justify-between space-y-4 shadow-lg shadow-black/20">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-center text-[#A3E635]">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono text-zinc-500">FULL-STACK</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">Full-Stack Applications</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Internal RBAC portals built with Node.js, Express, Prisma &amp; React, plus cross-platform mobile apps using React Native and Expo.
              </p>
            </div>
          </div>

          {/* Card 5: My Technology Stack (4 cols) */}
          <div className="md:col-span-6 lg:col-span-4 rounded-2xl bg-[#181A1F] border border-zinc-800/90 hover:border-zinc-700 transition-colors p-6 flex flex-col justify-between space-y-4 shadow-lg shadow-black/20">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-center text-[#A3E635]">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono text-zinc-500">TOOLKIT</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">My Technology Stack</h3>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind', 'PHP', 'Python', 'MySQL', 'Git', 'Firebase'].map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-300 bg-[#111214] border border-zinc-800">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 6: Professional Experience (12 cols wide) */}
          <div className="md:col-span-6 lg:col-span-12 rounded-2xl bg-[#181A1F] border border-zinc-800/90 hover:border-zinc-700 transition-colors p-6 sm:p-7 shadow-lg shadow-black/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#111214] border border-zinc-800 flex items-center justify-center text-[#A3E635] shrink-0 mt-0.5">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-bold text-white">Professional Experience</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#A3E635]/10 text-[#A3E635] border border-[#A3E635]/20">
                      Digital Suncity · Oct 2025 — Present
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
                    WordPress Developer delivering production Divi 4/5 websites, custom WooCommerce plugins, API integrations, and automated QA workflows—building on prior AI/ML internship training and MCA/BCA degrees.
                  </p>
                </div>
              </div>

              <a
                href="#about"
                className="text-sm font-medium text-[#A3E635] hover:text-[#BEF264] shrink-0 transition-colors"
              >
                Read full background →
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
