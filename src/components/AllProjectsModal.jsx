import React, { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { allProjectsList } from '../data/portfolioData';

const categories = ['All', 'Websites', 'WordPress Plugins', 'WooCommerce', 'AI Solutions', 'Full-Stack Applications'];

export default function AllProjectsModal({ onClose, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const filtered = allProjectsList.filter((p) => {
    const matchesCat =
      selectedCategory === 'All' ||
      p.category === selectedCategory ||
      (selectedCategory === 'WooCommerce' &&
        (p.category === 'WooCommerce' || p.category === 'WooCommerce Plugin' || p.category === 'WooCommerce Extension'));
    const matchesQuery =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brief.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/75 backdrop-blur-sm" />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl rounded-2xl bg-[#181A1F] border border-zinc-800 shadow-2xl flex flex-col max-h-[88vh] z-10 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 bg-[#12141B] flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">
              Complete Project Archive
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Websites, custom WordPress &amp; WooCommerce plugins, automation tools, and applications.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-6 py-3 border-b border-zinc-800 bg-[#0B0D12] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-medium transition-colors border ${
                  selectedCategory === cat
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                    : 'bg-[#12141B] text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#12141B] border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-[#FB923C]"
            />
          </div>
        </div>

        {/* List of Projects */}
        <div className="flex-1 overflow-y-auto p-6 divide-y divide-zinc-800/80">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                onClose();
                onSelectProject(item);
              }}
              className="py-4 first:pt-0 group cursor-pointer flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 hover:bg-zinc-900/60 -mx-2 px-2 transition-colors"
            >
              <div className="space-y-1 pr-4">
                <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                  <span>{item.category}</span>
                  {item.status && (
                    <>
                      <span>/</span>
                      <span className="text-zinc-400">{item.status}</span>
                    </>
                  )}
                </div>
                <h4 className="text-base font-semibold text-white group-hover:text-[#FB923C] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                  {item.brief}
                </p>
              </div>

              <div className="shrink-0 pt-2 sm:pt-0">
                <span className="text-xs font-medium text-zinc-300 group-hover:text-[#FB923C]">
                  Details →
                </span>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-zinc-500">
              No matching projects found.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-zinc-800 bg-[#12141B] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
