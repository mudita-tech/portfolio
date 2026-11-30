import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#181A1F] border border-zinc-800 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-[#111214]">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A3E635]">
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white leading-tight">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-zinc-950 bg-[#A3E635] hover:bg-[#BEF264] transition-colors"
              >
                <span>Visit live site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              aria-label="Close"
              className="p-2 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          
          {/* Visual Showcase (only when genuine screenshot exists) */}
          {project.screenshot && (
            <div className="w-full overflow-hidden border border-zinc-800 bg-zinc-950">
              <img
                src={project.screenshot}
                alt={project.title}
                className="w-full h-64 sm:h-80 object-cover object-top"
              />
            </div>
          )}

          {/* Overview & Problem */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Overview
              </h4>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.overview || project.brief}
              </p>
            </div>

            {project.problemSolved && (
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Problem &amp; Context
                </h4>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.problemSolved}
                </p>
              </div>
            )}
          </div>

          {/* Role & Contribution */}
          <div className="p-5 bg-[#12141B] border border-zinc-800 space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              My Role &amp; Contribution
            </h4>
            <p className="text-sm font-medium text-zinc-100 leading-relaxed">
              {project.myContribution}
            </p>
          </div>

          {/* Key Features */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Implementation Details
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="text-sm text-zinc-300 flex items-start gap-2.5 leading-relaxed">
                    <span className="text-zinc-600 select-none">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Technologies
            </h4>
            <p className="text-sm font-mono text-zinc-400">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {/* Challenges & Outcome */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
            {project.challengesSolutions && (
              <div className="space-y-1.5">
                <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Challenges &amp; Solutions
                </h5>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {project.challengesSolutions}
                </p>
              </div>
            )}

            {project.outcome && (
              <div className="space-y-1.5">
                <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Outcome
                </h5>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {project.outcome}
                </p>
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-zinc-800 bg-[#12141B] flex items-center justify-between">
          <div className="text-xs text-zinc-500 font-mono">
            {project.status || 'Verified Project'}
          </div>
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex sm:hidden items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-zinc-100 text-zinc-950"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
