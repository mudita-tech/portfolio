import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { ArrowDown, FileDown, Mail, Terminal } from 'lucide-react';

const compactTech = ['WordPress', 'Divi 4/5', 'WooCommerce', 'PHP 8', 'JavaScript', 'React', 'Python'];

export default function Hero() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = `Resume-${personalInfo.name.replace(' ', '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative rounded-2xl bg-[#181A1F] hero-surface-gradient border border-zinc-800/90 shadow-2xl shadow-black/40 p-7 sm:p-11 lg:p-14 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Introduction & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#A3E635]">
                  {personalInfo.name}
                </p>
                <p className="text-sm font-mono text-zinc-400">
                  {personalInfo.roles}
                </p>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.1]">
                {personalInfo.headline}
              </h1>

              <p className="text-[15px] sm:text-base text-zinc-400 leading-[1.7] max-w-xl">
                I design and build responsive WordPress websites, custom WooCommerce plugins, and practical full-stack tools—focused on clean code, maintainability, and real-world reliability.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#A3E635] hover:bg-[#BEF264] text-zinc-950 transition-colors"
                >
                  <span>Explore My Work</span>
                  <ArrowDown className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.resumeUrl}
                  download="Mudita_Purohit_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#111214] hover:bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-[#A3E635]" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-zinc-300 hover:text-[#A3E635] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Compact Technology Labels */}
              <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap gap-2">
                {compactTech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono text-zinc-300 bg-[#111214] border border-zinc-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Subtle Code-Inspired Technical Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#111214] border border-zinc-800/90 overflow-hidden shadow-lg">
                <div className="flex items-center justify-between px-4 py-3 bg-[#15171C] border-b border-zinc-800/80">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                    <Terminal className="w-3.5 h-3.5 text-[#A3E635]" />
                    <span>developer.manifest.json</span>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">UTF-8</span>
                </div>

                <div className="p-5 font-mono text-xs leading-[1.8] text-zinc-300 overflow-x-auto">
                  <div>&#123;</div>
                  <div className="pl-4">
                    <span className="text-zinc-500">&quot;developer&quot;:</span>{' '}
                    <span className="text-[#A3E635]">&quot;Mudita Purohit&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-500">&quot;role&quot;:</span>{' '}
                    <span className="text-zinc-200">&quot;WordPress &amp; Web Developer&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-500">&quot;agency&quot;:</span>{' '}
                    <span className="text-zinc-200">&quot;Digital Suncity&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-500">&quot;focus&quot;:</span> [
                  </div>
                  <div className="pl-8 text-zinc-300">&quot;Client Websites (Divi 4 &amp; 5)&quot;,</div>
                  <div className="pl-8 text-zinc-300">&quot;WooCommerce Plugins (PSR-4)&quot;,</div>
                  <div className="pl-8 text-zinc-300">&quot;Python QA &amp; Full-Stack Tools&quot;</div>
                  <div className="pl-4">],</div>
                  <div className="pl-4">
                    <span className="text-zinc-500">&quot;education&quot;:</span>{' '}
                    <span className="text-zinc-200">&quot;MCA &amp; BCA&quot;</span>
                  </div>
                  <div>&#125;</div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
