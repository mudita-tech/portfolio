import React from 'react';
import { experience, education, skillGroups, personalInfo } from '../data/portfolioData';
import { FileDown, GraduationCap, Briefcase } from 'lucide-react';

export default function About({ onOpenResume }) {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = `Resume-${personalInfo.name.replace(' ', '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="py-20 sm:py-24 border-t border-zinc-800/80">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#A3E635] block">
              04 / ABOUT &amp; EXPERIENCE
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-white">
              Background &amp; Credentials
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Education, agency work at Digital Suncity, AI/ML internship, and core technical stack.
          </p>
        </div>

        {/* Two Main Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card 1: About Me, Education & Downloadable Resume */}
          <div className="lg:col-span-5 rounded-2xl bg-[#181A1F] border border-zinc-800/90 p-7 sm:p-8 shadow-lg shadow-black/25 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A3E635] block">
                  About Me
                </span>
                <p className="text-[15px] text-zinc-300 leading-[1.7]">
                  {personalInfo.bio}
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-800/80 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
                  <GraduationCap className="w-4 h-4 text-[#A3E635]" />
                  <span>Education</span>
                </div>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.degree} className="p-4 rounded-xl bg-[#111214] border border-zinc-800/80 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {edu.degree}
                        </p>
                        <span className="text-[11px] font-mono text-[#A3E635] shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-zinc-300">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {edu.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center gap-4">
              <a
                href={personalInfo.resumeUrl}
                download="Mudita_Purohit_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#A3E635] hover:bg-[#BEF264] text-zinc-950 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
              {onOpenResume && (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  Preview CV →
                </button>
              )}
            </div>
          </div>

          {/* Card 2: Professional Experience & Technical Skills */}
          <div className="lg:col-span-7 rounded-2xl bg-[#181A1F] border border-zinc-800/90 p-7 sm:p-8 shadow-lg shadow-black/25 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A3E635]">
                <Briefcase className="w-4 h-4" />
                <span>Professional Experience</span>
              </div>

              <div className="space-y-6 divide-y divide-zinc-800/80">
                {experience.map((exp, index) => (
                  <div key={exp.position} className={index > 0 ? 'pt-6 space-y-2.5' : 'space-y-2.5'}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="text-lg font-bold text-white">
                        {exp.position} — {exp.company}
                      </h3>
                      <span className="text-xs font-mono text-[#A3E635]">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2 text-sm text-zinc-400">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="text-zinc-600 select-none">—</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-800/80 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">
                Technical Skills
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillGroups.map((group) => (
                  <div key={group.category} className="p-4 rounded-xl bg-[#111214] border border-zinc-800/80 space-y-2">
                    <h4 className="text-xs font-semibold text-white">
                      {group.category}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {group.skills.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
