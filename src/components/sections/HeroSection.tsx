import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Globe, Moon, Printer, Server, Sun } from 'lucide-react';
import { CONTACT_INFO, PROOF_METRICS } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onCopyEmail: () => void;
  onPrintCV: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onCopyEmail,
  onPrintCV,
}) => {
  const { lang, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [emailCopied, setEmailCopied] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1800);
  };

  return (
    <div className="pt-22 sm:pt-26 pb-16 sm:pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Compact Editorial Utility Rail (keeps Top Bar strictly 3-zone) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-ink">{CONTACT_INFO.location[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{CONTACT_INFO.availability[lang]}</span>
        </div>

        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors duration-150 cursor-pointer whitespace-nowrap"
            aria-label={lang === 'it' ? 'Cambia lingua in inglese' : 'Switch language to Italian'}
          >
            <Globe size={14} />
            <span className="font-mono font-medium">{lang === 'it' ? 'IT / EN' : 'EN / IT'}</span>
          </button>

          <span aria-hidden="true" className="text-line-strong">
            /
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors duration-150 cursor-pointer whitespace-nowrap"
            aria-label={lang === 'it' ? 'Cambia tema chiaro o scuro' : 'Toggle light or dark theme'}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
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

      {/* Main Asymmetric Split-Screen Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mt-8 sm:mt-10">
        {/* Left Column: Typography & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <p className="text-sm font-medium text-accent">
              {lang === 'it'
                ? 'Specialista IT & Telecomunicazioni · Classe 2005'
                : 'IT & Telecommunications Specialist · Born 2005'}
            </p>

            <h1 className="text-[clamp(2.25rem,4.5vw,3.65rem)] font-bold leading-[1.06] tracking-tight text-ink">
              {lang === 'it'
                ? 'Ingegneria dei sistemi, infrastrutture Linux e sicurezza di rete.'
                : 'Systems engineering, Linux infrastructure, and network security.'}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
              {lang === 'it'
                ? 'Diplomato con 100/100 in Informatica e Telecomunicazioni. Progetto e gestisco un HomeLab self-hosted con Docker, Nginx e WireGuard, sviluppo web app didattiche leggere con Vite e Bun e applico la cybersecurity sul campo.'
                : 'Graduated with 100/100 in IT & Telecommunications. I architect and run a self-hosted Linux HomeLab with Docker, Nginx, and WireGuard, build lightweight study web apps with Vite and Bun, and practice hands-on network security.'}
            </p>
          </div>

          {/* Primary CTA + Quick Recruiter Utilities */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onExploreProjects}
              className="min-h-[44px] px-6 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.98]"
            >
              <span>{lang === 'it' ? 'Esplora i Progetti' : 'Explore Projects'}</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-4 py-2.5 bg-surface hover:bg-surface-subtle text-ink border border-line hover:border-line-strong text-sm font-medium rounded-lg inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              {emailCopied ? <Check size={15} className="text-accent" /> : <Copy size={15} className="text-ink-muted" />}
              <span>
                {emailCopied
                  ? lang === 'it'
                    ? 'Email copiata'
                    : 'Email copied'
                  : lang === 'it'
                    ? 'Copia Email'
                    : 'Copy Email'}
              </span>
            </button>

            <button
              type="button"
              onClick={onPrintCV}
              className="min-h-[44px] px-4 py-2.5 bg-transparent hover:bg-surface-subtle text-ink-secondary hover:text-ink text-sm font-medium rounded-lg inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer size={15} />
              <span>{lang === 'it' ? 'Stampa CV' : 'Print CV'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Matching-Height Editorial Studio Visual */}
        <div className="lg:col-span-5">
          <figure className="relative h-full min-h-[260px] sm:min-h-[320px] lg:min-h-0 rounded-2xl overflow-hidden border border-line bg-surface-subtle">
            {!imageError ? (
              <img
                src={CONTACT_INFO.heroImage}
                alt={CONTACT_INFO.heroImageAlt[lang]}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-surface-subtle">
                <Server size={32} className="text-ink-muted mb-3" />
                <p className="font-display text-base font-semibold text-ink">
                  {lang === 'it' ? 'Infrastruttura HomeLab Linux' : 'Linux HomeLab Infrastructure'}
                </p>
                <p className="font-mono text-xs text-ink-muted mt-1">
                  Docker · Nginx · WireGuard
                </p>
              </div>
            )}

            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 pt-12 text-white">
              <p className="font-mono text-[11px] text-white/80">
                {lang === 'it' ? 'Ambiente Operativo' : 'Operating Environment'}
              </p>
              <p className="text-sm font-medium mt-0.5">
                {lang === 'it'
                  ? 'Self-Hosting · Linux · Docker · WireGuard'
                  : 'Self-Hosting · Linux · Docker · WireGuard'}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative Proof Strip Below the Split */}
      <div className="mt-12 sm:mt-16 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {PROOF_METRICS.map((metric) => (
          <div key={metric.id} className="space-y-1.5">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {metric.value}
            </p>
            <p className="text-sm font-semibold text-ink">
              {metric.label[lang]}
            </p>
            <p className="text-xs text-ink-muted leading-snug">
              {metric.context[lang]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
