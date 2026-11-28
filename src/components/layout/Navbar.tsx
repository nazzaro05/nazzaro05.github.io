import React, { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { SectionId } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

interface NavbarProps {
  activeSection: SectionId;
  onOpenContact: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenContact }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { lang, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const next = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setScrollProgress(next);
      rafId = 0;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNavClick = (id: SectionId) => {
    setIsOpen(false);
    window.setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const navHeight = 64;
        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        window.scrollTo({
          top: Math.max(0, rect.top + scrollTop - navHeight),
          behavior: 'smooth',
        });
      }
    }, 40);
  };

  const navItems: { id: SectionId; label: string }[] =
    lang === 'it'
      ? [
          { id: 'home', label: 'Profilo' },
          { id: 'homelab', label: 'HomeLab' },
          { id: 'projects', label: 'Progetti' },
          { id: 'about', label: 'Percorso' },
        ]
      : [
          { id: 'home', label: 'Overview' },
          { id: 'homelab', label: 'HomeLab' },
          { id: 'projects', label: 'Projects' },
          { id: 'about', label: 'Background' },
        ];

  const ctaLabel = lang === 'it' ? 'Contatta' : 'Contact';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-canvas/92 backdrop-blur-md border-b border-line print:hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-ink hover:text-accent transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          Francesco Nazzaro
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label={lang === 'it' ? 'Navigazione principale' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-accent transition-transform duration-200 ease-editorial origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (+ Mobile Menu Button on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onOpenContact();
            }}
            className="px-4 py-2 min-h-[40px] bg-ink text-canvas hover:bg-accent hover:text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98]"
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
            aria-label={isOpen ? (lang === 'it' ? 'Chiudi menu' : 'Close menu') : (lang === 'it' ? 'Apri menu' : 'Open menu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline (Compositor-only transform) */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="h-full w-full bg-accent origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Lightweight Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-canvas border-b border-line shadow-lg animate-modal-enter">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex items-center justify-between min-h-[48px] px-4 rounded-lg text-base font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-surface-subtle text-ink font-semibold'
                      : 'text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-mono text-accent">{lang === 'it' ? 'Attiva' : 'Active'}</span>}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-line flex items-center justify-between gap-3 px-1">
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-line bg-surface text-sm font-medium text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <Globe size={16} />
                <span>{lang === 'it' ? 'Lingua: IT' : 'Language: EN'}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-line bg-surface text-sm font-medium text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                <span>
                  {theme === 'dark'
                    ? lang === 'it'
                      ? 'Tema Chiaro'
                      : 'Light Mode'
                    : lang === 'it'
                      ? 'Tema Scuro'
                      : 'Dark Mode'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
