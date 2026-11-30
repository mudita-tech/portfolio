import React, { useEffect } from 'react';
import { X, FileDown } from 'lucide-react';
import { personalInfo, education, experience, skillGroups } from '../data/portfolioData';

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = `Resume-${personalInfo.name.replace(' ', '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/75 backdrop-blur-sm" />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#181A1F] border border-zinc-800 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[88vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-[#12141B]">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">
              Curriculum Vitae
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              {personalInfo.name} · {personalInfo.roles}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.resumeUrl}
              download="Mudita_Purohit_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-950 bg-[#A3E635] hover:bg-[#BEF264] transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              aria-label="Close"
              className="p-2 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-sm">
          
          {/* Summary */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Summary
            </h4>
            <p className="text-zinc-300 leading-relaxed text-xs sm:text-sm">
              {personalInfo.bio}
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-4 pt-4 border-t border-zinc-800">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Experience
            </h4>
            {experience.map((exp) => (
              <div key={exp.position} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                  <span className="font-semibold text-white">
                    {exp.position} — <span className="text-[#FB923C]">{exp.company}</span>
                  </span>
                  <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                </div>
                <ul className="space-y-1 pt-1">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                      <span className="text-zinc-600 select-none">—</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3 pt-4 border-t border-zinc-800">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Education
            </h4>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div key={edu.degree}>
                  <span className="font-semibold text-white text-xs sm:text-sm">{edu.degree}</span>
                  <p className="text-xs text-zinc-400">{edu.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-800">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Technical Skills
            </h4>
            <div className="space-y-2 text-xs text-zinc-400">
              {skillGroups.map((g) => (
                <div key={g.category}>
                  <span className="font-semibold text-zinc-200">{g.category}:</span>{' '}
                  <span>{g.skills.join(' · ')}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-zinc-800 bg-[#12141B] flex items-center justify-between text-xs text-zinc-400">
          <span>{personalInfo.email}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 transition-colors font-medium"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
