import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, Layers, X } from 'lucide-react';
import { ProjectCaseStudy } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface ProjectDetailModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onCopySnippet: (text: string) => void;
  onInspectNode?: (nodeId: string) => void;
}

const CATEGORY_LABELS = {
  infrastructure: { it: 'Infrastruttura & HomeLab', en: 'Infrastructure & HomeLab' },
  development: { it: 'Sviluppo Web', en: 'Web Development' },
  cybersecurity: { it: 'Cybersecurity & Reti', en: 'Cybersecurity & Networks' },
};

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onCopySnippet,
  onInspectNode,
}) => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setCopied(false);
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleCopy = () => {
    onCopySnippet(project.snippet);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-line shadow-2xl animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-surface/95 backdrop-blur-md border-b border-line">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted font-medium">
              <span className="text-accent font-semibold">
                {CATEGORY_LABELS[project.category][lang]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>
            <h2
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold text-ink mt-1"
            >
              {project.title[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'it' ? 'Chiudi scheda tecnica' : 'Close technical sheet'}
            className="w-11 h-11 -mr-2 -mt-1 rounded-lg inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body Content */}
        <div className="px-6 sm:px-8 py-6 sm:py-8 space-y-8">
          {project.image && !imageError && (
            <div className="overflow-hidden rounded-xl border border-line bg-surface-subtle aspect-[16/9]">
              <img
                src={project.image}
                alt={project.imageAlt ? project.imageAlt[lang] : project.title[lang]}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {project.image && imageError && (
            <div className="rounded-xl border border-line bg-surface-subtle p-8 flex items-center justify-between">
              <div className="flex items-center gap-3 text-ink-muted">
                <Layers size={20} />
                <span className="text-sm font-medium">{project.title[lang]}</span>
              </div>
              <span className="font-mono text-xs text-ink-muted tabular-nums">{project.year}</span>
            </div>
          )}

          {/* Context & Problem */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-ink">
              {lang === 'it' ? '01. Contesto e Obiettivo' : '01. Context & Objective'}
            </h3>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {project.context[lang]}
            </p>
          </div>

          {/* Decisions & Trade-Offs */}
          <div className="pt-6 border-t border-line space-y-3">
            <h3 className="text-sm font-semibold text-ink">
              {lang === 'it'
                ? '02. Decisioni Architetturali e Trade-Off'
                : '02. Architectural Decisions & Trade-Offs'}
            </h3>
            <ol className="space-y-3">
              {project.decisions[lang].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-ink-secondary leading-relaxed">
                  <span className="font-mono text-xs text-accent font-semibold tabular-nums pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Technical Reference Snippet */}
          <div className="pt-6 border-t border-line space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-sm font-semibold text-ink">
                {lang === 'it' ? '03. ' : '03. '}
                {project.snippetTitle[lang]}
              </h3>
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[36px] px-3 py-1.5 rounded-lg border border-line bg-surface-subtle hover:border-accent text-ink text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                <span>
                  {copied
                    ? lang === 'it'
                      ? 'Copiato'
                      : 'Copied'
                    : lang === 'it'
                      ? 'Copia snippet'
                      : 'Copy snippet'}
                </span>
              </button>
            </div>

            <pre className="p-4 sm:p-5 rounded-xl bg-surface-subtle border border-line overflow-x-auto text-xs sm:text-[13px] font-mono text-ink leading-relaxed">
              <code>{project.snippet}</code>
            </pre>
          </div>

          {/* Outcomes */}
          <div className="pt-6 border-t border-line space-y-3">
            <h3 className="text-sm font-semibold text-ink">
              {lang === 'it' ? '04. Risultati Concreti' : '04. Concrete Outcomes'}
            </h3>
            <ul className="space-y-2">
              {project.outcomes[lang].map((outcome, idx) => (
                <li key={idx} className="text-sm text-ink-secondary leading-relaxed flex items-start gap-2.5">
                  <span className="text-accent font-semibold" aria-hidden="true">
                    —
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack Footer & HomeLab Link */}
          <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-ink-muted leading-relaxed">
              <span className="font-semibold text-ink mr-2">Stack:</span>
              {project.stack.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="font-mono text-ink-secondary">{tech}</span>
                  {idx < project.stack.length - 1 && (
                    <span aria-hidden="true" className="mx-1.5 text-ink-muted">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {project.relatedNodeId && onInspectNode && (
              <button
                type="button"
                onClick={() => {
                  const targetNode = project.relatedNodeId!;
                  onClose();
                  onInspectNode(targetNode);
                }}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-ink text-canvas hover:bg-accent hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>
                  {lang === 'it' ? 'Vedi nella mappa HomeLab' : 'Inspect on HomeLab map'}
                </span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
