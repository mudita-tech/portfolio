import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 py-10">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-zinc-500">
        <div>
          © {currentYear} {personalInfo.name} — WordPress &amp; Web Developer
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#work" className="hover:text-zinc-200 transition-colors">Work</a>
          <a href="#plugins" className="hover:text-zinc-200 transition-colors">Engineering</a>
          <a href="#bento" className="hover:text-zinc-200 transition-colors">Profile</a>
          <a href="#about" className="hover:text-zinc-200 transition-colors">About</a>
          <a href="#contact" className="hover:text-zinc-200 transition-colors">Contact</a>
          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-[#A3E635] transition-colors"
            >
              Resume
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
