import React from 'react';
import { ArrowRight, Printer } from 'lucide-react';
import {
  CONTACT_INFO,
  EDUCATION_AND_COURSES,
  LANGUAGES_INFO,
  VOLUNTEERING_INFO,
} from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';

interface AboutSectionProps {
  onOpenContact: () => void;
  onPrintCV: () => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact, onPrintCV }) => {
  const { lang } = useLanguage();

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-12">
      {/* Section Header */}
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono font-medium text-accent tabular-nums">
          {lang === 'it' ? '03. Percorso & Profilo' : '03. Background & Credentials'}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink">
          {lang === 'it'
            ? 'Formazione tecnica solida, disciplina operativa e voglia di costruire.'
            : 'Solid technical foundations, operational discipline, and bias to build.'}
        </h2>
        <p className="text-base text-ink-secondary leading-relaxed pt-1">
          {lang === 'it'
            ? 'Nato nel 2005 e diplomato con il massimo dei voti in Informatica e Telecomunicazioni. Unisco lo studio continuo di sistemi Linux, reti e sviluppo web a un forte senso di responsabilità maturato anche nel volontariato di emergenza.'
            : 'Born in 2005 and graduated with top marks in IT & Telecommunications. I pair continuous study across Linux systems, networking, and web development with operational reliability forged in emergency response volunteering.'}
        </p>
      </div>

      {/* 2-Column Editorial Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Chronological Education & Certifications */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-lg font-bold text-ink pb-3 border-b border-line">
            {lang === 'it' ? 'Istruzione, Corsi e Certificazioni' : 'Education, Courses & Certifications'}
          </h3>

          <ol className="divide-y divide-line">
            {EDUCATION_AND_COURSES.map((item) => (
              <li
                key={item.id}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                    {item.period}
                  </span>
                </div>
                <div className="sm:col-span-9 space-y-1">
                  <p className="text-sm sm:text-base font-semibold text-ink">
                    {item.title[lang]}
                  </p>
                  <p className="text-xs font-medium text-accent">{item.organization}</p>
                  <p className="text-sm text-ink-secondary leading-relaxed pt-0.5">
                    {item.detail[lang]}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right Column: Volunteering, Languages & Recruiter Action Card */}
        <div className="lg:col-span-5 space-y-10">
          {/* Volunteering */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-ink pb-3 border-b border-line">
              {lang === 'it' ? 'Volontariato & Affidabilità' : 'Volunteering & Reliability'}
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-base font-semibold text-ink">
                  {VOLUNTEERING_INFO.organization}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  {VOLUNTEERING_INFO.duration[lang]}
                </p>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {VOLUNTEERING_INFO.description[lang]}
              </p>
              <ul className="space-y-2 pt-1">
                {VOLUNTEERING_INFO.certifications.map((cert) => (
                  <li
                    key={cert.year}
                    className="flex items-baseline justify-between gap-4 text-sm text-ink"
                  >
                    <span>{cert.title[lang]}</span>
                    <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-ink pb-3 border-b border-line">
              {lang === 'it' ? 'Lingue' : 'Languages'}
            </h3>
            <ul className="divide-y divide-line">
              {LANGUAGES_INFO.map((item) => (
                <li
                  key={item.code}
                  className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.name[lang]}</p>
                    <p className="text-xs text-ink-muted mt-0.5">{item.level[lang]}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-ink tabular-nums shrink-0">
                    {item.code}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recruiter Fast-Track Surface */}
          <div className="rounded-2xl bg-surface border border-line p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-mono font-medium text-accent">
                {lang === 'it' ? 'Per Recruiter & Aziende' : 'For Recruiters & Hiring Teams'}
              </p>
              <h4 className="text-lg font-bold text-ink">
                {lang === 'it'
                  ? 'Pronto per il prossimo colloquio tecnico.'
                  : 'Ready for your next technical interview.'}
              </h4>
            </div>

            <p className="text-sm text-ink-secondary leading-relaxed">
              {CONTACT_INFO.availability[lang]}.{' '}
              {lang === 'it'
                ? 'Rispondo rapidamente via email con CV aggiornato e dettagli sui progetti.'
                : 'Fast response via email with up-to-date resume and project walkthroughs.'}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenContact}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>{lang === 'it' ? 'Contatta ora' : 'Get in touch'}</span>
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={onPrintCV}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-surface-subtle hover:bg-ink hover:text-canvas border border-line text-ink text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <Printer size={15} />
                <span>{lang === 'it' ? 'Salva CV PDF' : 'Save CV PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
