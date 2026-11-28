import React, { useState } from 'react';
import { ArrowUpRight, Layers, RotateCcw } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { ProjectCaseStudy, ProjectCategory } from '../../types';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  highlightedTechName: string | null;
  onClearTechFilter: () => void;
  onSelectProject: (projectId: string) => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: { it: string; en: string } }[] = [
  { id: 'all', label: { it: 'Tutti', en: 'All' } },
  { id: 'infrastructure', label: { it: 'Infrastruttura', en: 'Infrastructure' } },
  { id: 'development', label: { it: 'Web App', en: 'Web Apps' } },
  { id: 'cybersecurity', label: { it: 'Cybersecurity', en: 'Cybersecurity' } },
];

const CATEGORY_SHORT: Record<Exclude<ProjectCategory, 'all'>, { it: string; en: string }> = {
  infrastructure: { it: 'Infrastruttura', en: 'Infrastructure' },
  development: { it: 'Web App', en: 'Web App' },
  cybersecurity: { it: 'Cybersecurity', en: 'Cybersecurity' },
};

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  activeCategory,
  onCategoryChange,
  highlightedTechName,
  onClearTechFilter,
  onSelectProject,
}) => {
  const { lang } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const countFor = (category: ProjectCategory) =>
    category === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === category).length;

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderFeaturedCard = (project: ProjectCaseStudy) => {
    const hasImage = Boolean(project.image) && !failedImages[project.id];

    return (
      <article
        key={project.id}
        className="lg:col-span-2 group rounded-2xl bg-surface border border-line hover:border-line-strong transition-all duration-200 ease-editorial hover:-translate-y-0.5 overflow-hidden"
      >
        <button
          type="button"
          onClick={() => onSelectProject(project.id)}
          className="w-full text-left grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer"
        >
          {/* Media Half */}
          <div className="lg:col-span-6 bg-surface-subtle border-b lg:border-b-0 lg:border-r border-line overflow-hidden min-h-[220px]">
            {hasImage ? (
              <img
                src={project.image}
                alt={project.imageAlt ? project.imageAlt[lang] : project.title[lang]}
                referrerPolicy="no-referrer"
                onError={() => markImageFailed(project.id)}
                className="w-full h-full object-cover transition-transform duration-300 ease-editorial group-hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-ink-muted">
                <Layers size={28} className="mb-2" />
                <span className="font-mono text-xs">{project.year}</span>
              </div>
            )}
          </div>

          {/* Editorial Specification Half */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-accent">
                    {CATEGORY_SHORT[project.category][lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-ink-muted group-hover:text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-ink group-hover:text-accent transition-colors duration-150">
                {project.title[lang]}
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {project.summary[lang]}
              </p>
            </div>

            <div className="pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-mono text-xs text-ink-muted truncate">
                {project.stack.join(' · ')}
              </p>
              <span className="text-xs font-semibold text-ink group-hover:text-accent whitespace-nowrap shrink-0">
                {lang === 'it' ? 'Apri scheda tecnica →' : 'Open technical sheet →'}
              </span>
            </div>
          </div>
        </button>
      </article>
    );
  };

  const renderStandardCard = (project: ProjectCaseStudy) => {
    const hasImage = Boolean(project.image) && !failedImages[project.id];

    return (
      <article
        key={project.id}
        className="group rounded-2xl bg-surface border border-line hover:border-line-strong transition-all duration-200 ease-editorial hover:-translate-y-0.5 overflow-hidden flex flex-col"
      >
        <button
          type="button"
          onClick={() => onSelectProject(project.id)}
          className="w-full h-full text-left flex flex-col justify-between cursor-pointer"
        >
          <div>
            {hasImage && (
              <div className="aspect-[16/9] bg-surface-subtle border-b border-line overflow-hidden">
                <img
                  src={project.image}
                  alt={project.imageAlt ? project.imageAlt[lang] : project.title[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(project.id)}
                  className="w-full h-full object-cover transition-transform duration-300 ease-editorial group-hover:scale-[1.02]"
                />
              </div>
            )}

            <div className="p-6 sm:p-7 space-y-3">
              <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-accent">
                    {CATEGORY_SHORT[project.category][lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>
                <ArrowUpRight
                  size={17}
                  className="text-ink-muted group-hover:text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-accent transition-colors duration-150">
                {project.title[lang]}
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {project.summary[lang]}
              </p>
            </div>
          </div>

          <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-line flex items-center justify-between gap-4">
            <p className="font-mono text-xs text-ink-muted truncate">
              {project.stack.slice(0, 4).join(' · ')}
            </p>
            <span className="text-xs font-semibold text-ink group-hover:text-accent whitespace-nowrap shrink-0">
              {lang === 'it' ? 'Dettagli →' : 'Specs →'}
            </span>
          </div>
        </button>
      </article>
    );
  };

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
      {/* Header + Functional Segmented Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <p className="text-xs font-mono font-medium text-accent tabular-nums">
            {lang === 'it' ? '02. Progetti & Casi Studio' : '02. Projects & Case Studies'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink">
            {lang === 'it'
              ? 'Progetti documentati con scelte reali e configurazioni.'
              : 'Projects documented with real decisions and configs.'}
          </h2>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'it' ? 'Filtra progetti per ambito' : 'Filter projects by category'}
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface-subtle border border-line self-start lg:self-auto"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onClearTechFilter();
                  onCategoryChange(tab.id);
                }}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-surface text-ink shadow-xs font-semibold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span>{tab.label[lang]}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-70">
                  {countFor(tab.id)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contextual Notice when Jumped from Tech Stack */}
      {highlightedTechName && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-accent-soft border border-accent/30 text-xs sm:text-sm">
          <p className="text-ink">
            {lang === 'it' ? 'Ambito filtrato dalla tecnologia: ' : 'Filtered from stack tool: '}
            <span className="font-mono font-semibold text-accent">{highlightedTechName}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              onClearTechFilter();
              onCategoryChange('all');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-accent cursor-pointer whitespace-nowrap"
          >
            <RotateCcw size={13} />
            <span>{lang === 'it' ? 'Mostra tutti' : 'Show all'}</span>
          </button>
        </div>
      )}

      {/* Editorial Bento / 2-Column Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
            const shouldSpanFull = activeCategory === 'all' && idx === 0 && project.featured;
            return shouldSpanFull ? renderFeaturedCard(project) : renderStandardCard(project);
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-surface border border-line p-10 text-center space-y-4">
          <p className="text-base font-semibold text-ink">
            {lang === 'it'
              ? 'Nessun progetto corrisponde al filtro selezionato.'
              : 'No projects match the active filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              onClearTechFilter();
              onCategoryChange('all');
            }}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-ink text-canvas text-xs font-semibold cursor-pointer"
          >
            {lang === 'it' ? 'Ripristina filtri' : 'Reset filters'}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectsSection;
