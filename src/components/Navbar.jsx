import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Engineering', href: '#plugins' },
  { label: 'Profile', href: '#bento' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['work', 'plugins', 'bento', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      let current = '';
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = sectionId;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#111214]/90 backdrop-blur-md border-b border-zinc-800/80 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white hover:text-[#A3E635] transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[#A3E635]" />
          <span>Mudita Purohit</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.label}
                href={item.href}
                className={`transition-colors duration-150 ${
                  isActive
                    ? 'text-[#A3E635] font-medium'
                    : 'hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#181A1F] text-zinc-200 border border-zinc-800 hover:border-[#A3E635]/60 hover:text-white transition-colors"
            >
              Resume
            </button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          className="md:hidden p-1.5 text-zinc-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#181A1F] border-b border-zinc-800 px-6 py-5 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[15px] font-medium text-zinc-300 hover:text-[#A3E635]"
            >
              {item.label}
            </a>
          ))}
          {onOpenResume && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="block text-[15px] font-medium text-[#A3E635] pt-2 border-t border-zinc-800 w-full text-left"
            >
              Resume / CV
            </button>
          )}
        </div>
      )}
    </header>
  );
}
