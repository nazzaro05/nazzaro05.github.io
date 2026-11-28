import React from 'react';
import { ArrowUp, Github, Globe, Mail, Moon, Sun } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

interface FooterProps {
  onCopyEmail: () => void;
}

const Footer: React.FC<FooterProps> = ({ onCopyEmail }) => {
  const { lang, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-canvas py-12 px-4 sm:px-6 print:hidden">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-ink">{CONTACT_INFO.name}</p>
            <p className="text-xs text-ink-muted mt-1">
              {CONTACT_INFO.location[lang]}
              <span aria-hidden="true"> · </span>
              {lang === 'it' ? 'Portfolio Tecnico' : 'Technical Portfolio'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 text-ink-secondary hover:text-ink transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Mail size={15} />
              <span>{CONTACT_INFO.email}</span>
            </button>

            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-ink-secondary hover:text-ink transition-colors duration-150 whitespace-nowrap"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Globe size={15} />
              <span>{lang === 'it' ? 'EN' : 'IT'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              <span>
                {theme === 'dark'
                  ? lang === 'it'
                    ? 'Chiaro'
                    : 'Light'
                  : lang === 'it'
                    ? 'Scuro'
                    : 'Dark'}
              </span>
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <p className="tabular-nums">
            © 2026 {CONTACT_INFO.name}.{' '}
            {lang === 'it' ? 'Tutti i diritti riservati.' : 'All rights reserved.'}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors duration-150 self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <ArrowUp size={14} />
            <span>{lang === 'it' ? 'Torna in cima' : 'Back to top'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
