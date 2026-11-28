import React from 'react';
import {
  CONTACT_INFO,
  EDUCATION_AND_COURSES,
  LANGUAGES_INFO,
  PROJECTS,
  STACK_DOMAIN_LABELS,
  TECH_STACK,
  VOLUNTEERING_INFO,
} from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { StackDomain } from '../../types';

const PrintCV: React.FC = () => {
  const { lang } = useLanguage();
  const domains: StackDomain[] = ['systems', 'infra', 'web', 'security'];

  return (
    <div className="hidden print:block bg-white text-black text-[11pt] leading-snug max-w-none">
      {/* Header */}
      <div className="border-b-2 border-black pb-3 mb-5 flex justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-black">
            {CONTACT_INFO.name}
          </h1>
          <p className="text-sm font-medium text-neutral-700 mt-0.5">
            {lang === 'it'
              ? 'Specialista IT & Telecomunicazioni · Sistemi Linux, HomeLab & Cybersecurity'
              : 'IT & Telecommunications Specialist · Linux Systems, HomeLab & Cybersecurity'}
          </p>
        </div>
        <div className="text-right text-xs text-neutral-700 font-mono space-y-0.5">
          <p>{CONTACT_INFO.email}</p>
          <p>{CONTACT_INFO.githubLabel}</p>
          <p>{CONTACT_INFO.location[lang]}</p>
        </div>
      </div>

      {/* Profile */}
      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-300 pb-1 mb-2">
          {lang === 'it' ? 'Profilo' : 'Profile'}
        </h2>
        <p className="text-xs text-neutral-800 leading-relaxed">
          {lang === 'it'
            ? 'Diplomato con 100/100 in Informatica e Telecomunicazioni (ITT Guido Dorso). Progetto e amministro un HomeLab Linux self-hosted basato su Docker, Nginx e WireGuard VPN, sviluppo piattaforme web didattiche ad alte prestazioni con Vite e Bun e approfondisco la sicurezza delle reti su laboratori pratici.'
            : 'Graduated with 100/100 in IT & Telecommunications (ITT Guido Dorso). I build and administer a self-hosted Linux HomeLab powered by Docker, Nginx, and WireGuard VPN, develop high-performance educational web apps with Vite and Bun, and practice network security through hands-on labs.'}
        </p>
      </section>

      {/* Technical Stack */}
      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-300 pb-1 mb-2">
          {lang === 'it' ? 'Competenze Tecniche' : 'Technical Skills'}
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
          {domains.map((domain) => (
            <div key={domain}>
              <span className="font-semibold text-black">
                {STACK_DOMAIN_LABELS[domain][lang]}:{' '}
              </span>
              <span className="text-neutral-800">
                {TECH_STACK.filter((t) => t.domain === domain)
                  .map((t) => t.name)
                  .join(' · ')}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Key Projects */}
      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-300 pb-1 mb-2">
          {lang === 'it' ? 'Progetti Tecnici Principali' : 'Selected Technical Projects'}
        </h2>
        <div className="space-y-2.5">
          {PROJECTS.map((project) => (
            <div key={project.id} className="text-xs">
              <div className="flex justify-between font-semibold text-black">
                <span>{project.title[lang]}</span>
                <span className="font-mono text-neutral-600">{project.year}</span>
              </div>
              <p className="text-neutral-800 mt-0.5">{project.summary[lang]}</p>
              <p className="font-mono text-[10px] text-neutral-600 mt-0.5">
                {project.stack.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Courses */}
      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-300 pb-1 mb-2">
          {lang === 'it' ? 'Istruzione e Certificazioni' : 'Education & Certifications'}
        </h2>
        <div className="space-y-1.5 text-xs">
          {EDUCATION_AND_COURSES.map((entry) => (
            <div key={entry.id} className="flex justify-between gap-4">
              <div>
                <span className="font-semibold text-black">{entry.title[lang]}</span>
                <span className="text-neutral-700"> — {entry.organization}</span>
              </div>
              <span className="font-mono text-neutral-600 shrink-0">{entry.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Volunteering & Languages */}
      <div className="grid grid-cols-2 gap-6 text-xs">
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-300 pb-1 mb-2">
            {lang === 'it' ? 'Volontariato' : 'Volunteering'}
          </h2>
          <p className="font-semibold text-black">{VOLUNTEERING_INFO.organization}</p>
          <p className="text-neutral-700">{VOLUNTEERING_INFO.duration[lang]}</p>
          <ul className="mt-1 space-y-0.5 text-neutral-800">
            {VOLUNTEERING_INFO.certifications.map((cert) => (
              <li key={cert.year}>
                {cert.title[lang]} ({cert.year})
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-neutral-300 pb-1 mb-2">
            {lang === 'it' ? 'Lingue' : 'Languages'}
          </h2>
          <ul className="space-y-1">
            {LANGUAGES_INFO.map((l) => (
              <li key={l.code} className="flex justify-between">
                <span className="font-semibold text-black">{l.name[lang]}</span>
                <span className="text-neutral-800">{l.level[lang]}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default PrintCV;
