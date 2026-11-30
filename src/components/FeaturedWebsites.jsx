import React from 'react';
import { featuredWebsites } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedWebsites({ onSelectProject }) {
  return (
    <section id="work" className="py-20 sm:py-24">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#A3E635] block">
              01 / SELECTED WORK
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-white">
              Client Websites
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Production websites engineered for speed, responsive layouts, and clean conversion flows.
          </p>
        </div>

        {/* Balanced 3-Card Gallery (1 Featured Wide + 2 Side-by-Side) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredWebsites.map((site, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isFeaturedWide = idx === 0;

            return (
              <article
                key={site.id}
                className={`group rounded-2xl bg-[#181A1F] border border-zinc-800/90 hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/25 p-5 sm:p-6 ${
                  isFeaturedWide
                    ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
                    : 'flex flex-col justify-between'
                }`}
              >
                <div className={isFeaturedWide ? 'lg:col-span-6' : ''}>
                  {/* Card Top Metadata */}
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-4">
                    <span className="text-[#A3E635]">PROJECT {num}</span>
                    <span>{site.category}</span>
                  </div>

                  {/* Large Screenshot with Subtle Hover Zoom */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(site)}
                    className="block w-full aspect-[16/10] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 text-left focus:outline-none focus:ring-2 focus:ring-[#A3E635]/50"
                  >
                    <img
                      src={site.screenshot}
                      alt={site.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                </div>

                <div className={isFeaturedWide ? 'lg:col-span-6 flex flex-col justify-between h-full' : 'flex flex-col justify-between flex-1'}>
                  {/* Project Info */}
                  <div className="pt-5 lg:pt-0 space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                        <button
                          type="button"
                          onClick={() => onSelectProject(site)}
                          className="text-left hover:text-[#A3E635] transition-colors"
                        >
                          {site.title}
                        </button>
                      </h3>

                      <a
                        href={site.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 hover:text-[#A3E635] shrink-0 transition-colors"
                      >
                        <span>View Website</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <p className="text-[15px] text-zinc-400 leading-[1.65]">
                      {site.brief}
                    </p>

                    <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                      <span className="font-mono uppercase text-zinc-500 mr-1.5">Contribution:</span>
                      <span className="text-zinc-300">{site.myContribution}</span>
                    </p>
                  </div>

                  {/* Technology Labels & Details Link */}
                  <div className="pt-5 mt-5 border-t border-zinc-800/80 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {site.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-zinc-300 bg-[#111214] border border-zinc-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(site)}
                      className="text-xs font-semibold text-[#A3E635] hover:text-[#BEF264] shrink-0 transition-colors"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
