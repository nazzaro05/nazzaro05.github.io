import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  HardDrive,
  Lock,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import {
  HOMELAB_NODES,
  STACK_DOMAIN_LABELS,
  TECH_STACK,
} from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';
import { ProjectCategory, StackDomain } from '../../types';

interface HomeLabSectionProps {
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
  activeTechId: string | null;
  onSelectTech: (techId: string | null) => void;
  onOpenProject: (projectId: string) => void;
  onJumpToProjectsByTech: (category: Exclude<ProjectCategory, 'all'>, techName: string) => void;
}

const NODE_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'remote-client': ShieldCheck,
  'wireguard-vpn': Lock,
  'nginx-proxy': Network,
  'docker-host': Server,
  'linux-storage': HardDrive,
};

const DOMAINS: StackDomain[] = ['systems', 'infra', 'web', 'security'];

const HomeLabSection: React.FC<HomeLabSectionProps> = ({
  selectedNodeId,
  onSelectNode,
  activeTechId,
  onSelectTech,
  onOpenProject,
  onJumpToProjectsByTech,
}) => {
  const { lang } = useLanguage();

  const selectedNode =
    HOMELAB_NODES.find((node) => node.id === selectedNodeId) ?? HOMELAB_NODES[0];
  const activeTech = activeTechId
    ? TECH_STACK.find((item) => item.id === activeTechId) ?? null
    : null;

  const highlightedNodes = activeTech ? new Set(activeTech.relatedNodes) : null;

  const handleTechClick = (techId: string) => {
    if (activeTechId === techId) {
      onSelectTech(null);
      return;
    }
    const found = TECH_STACK.find((item) => item.id === techId);
    onSelectTech(techId);
    if (found && found.relatedNodes.length > 0) {
      onSelectNode(found.relatedNodes[0]);
    }
  };

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-12 sm:space-y-16">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono font-medium text-accent tabular-nums">
            {lang === 'it' ? '01. Infrastruttura & HomeLab' : '01. Infrastructure & HomeLab'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink">
            {lang === 'it'
              ? 'Architettura del mio cloud privato, nodo per nodo.'
              : 'Architecture of my private cloud, node by node.'}
          </h2>
        </div>

        <p className="text-sm sm:text-base text-ink-secondary max-w-md leading-relaxed">
          {lang === 'it'
            ? 'Clicca un nodo della topologia o una tecnologia nello stack per ispezionare il flusso di rete, l’isolamento dei container e le scelte di sicurezza.'
            : 'Select any topology node or stack technology to inspect traffic routing, container isolation, and real security trade-offs.'}
        </p>
      </div>

      {/* Interactive Topology Pipeline */}
      <div className="space-y-6">
        <div
          role="tablist"
          aria-label={lang === 'it' ? 'Nodi topologia HomeLab' : 'HomeLab topology nodes'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {HOMELAB_NODES.map((node, index) => {
            const Icon = NODE_ICONS[node.id] ?? Server;
            const isSelected = node.id === selectedNode.id;
            const isTechMatch = highlightedNodes ? highlightedNodes.has(node.id) : false;
            const isDimmed = highlightedNodes !== null && !isTechMatch && !isSelected;

            return (
              <div key={node.id} className="relative flex flex-col lg:flex-row items-stretch">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectNode(node.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ease-editorial cursor-pointer flex flex-col justify-between gap-4 min-h-[116px] ${
                    isSelected
                      ? 'bg-surface border-accent shadow-sm -translate-y-0.5'
                      : isTechMatch
                        ? 'bg-accent-soft border-accent/60 hover:border-accent'
                        : 'bg-surface border-line hover:border-line-strong hover:-translate-y-0.5'
                  } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs tabular-nums font-semibold ${
                        isSelected || isTechMatch ? 'text-accent' : 'text-ink-muted'
                      }`}
                    >
                      {node.order}
                    </span>
                    <Icon
                      size={17}
                      className={isSelected || isTechMatch ? 'text-accent' : 'text-ink-muted'}
                    />
                  </div>

                  <div>
                    <p className="font-display text-sm font-semibold text-ink leading-snug">
                      {node.label[lang]}
                    </p>
                    <p className="text-xs text-ink-muted mt-1 leading-snug">
                      {node.shortRole[lang]}
                    </p>
                  </div>
                </button>

                {/* Directional Flow Connector */}
                {index < HOMELAB_NODES.length - 1 && (
                  <>
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center -mr-2.5 pl-0.5 z-10 text-ink-muted/60 pointer-events-none"
                    >
                      <ArrowRight size={14} />
                    </div>
                    <div
                      aria-hidden="true"
                      className="flex sm:hidden items-center justify-center py-1 text-ink-muted/60 pointer-events-none"
                    >
                      <ArrowDown size={14} />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Synchronized Technical Inspector Panel (Flat Single-Level Elevation) */}
        <div
          role="tabpanel"
          aria-label={selectedNode.label[lang]}
          className="rounded-2xl bg-surface border border-line p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Node Overview & Highlights */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                <span className="font-mono font-semibold text-accent tabular-nums">
                  {selectedNode.order}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-ink">{selectedNode.layer[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{selectedNode.protocol}</span>
              </div>

              <h3 className="text-2xl font-bold text-ink">{selectedNode.label[lang]}</h3>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {selectedNode.summary[lang]}
              </p>

              <ul className="space-y-2.5 pt-2">
                {selectedNode.highlights[lang].map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                  >
                    <span className="font-mono text-xs text-accent font-semibold pt-0.5 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Security Hardening & Action (Separated by Hairline Divider, No Nested Cards) */}
            <div className="lg:col-span-5 lg:border-l lg:border-line lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-line flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-ink">
                    {lang === 'it'
                      ? 'Sicurezza & Scelte Operative'
                      : 'Security & Operational Rationale'}
                  </p>
                  <p className="text-sm text-ink-secondary leading-relaxed mt-2">
                    {selectedNode.securityNote[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-line">
                  <p className="text-xs font-semibold text-ink">
                    {lang === 'it' ? 'Componenti coinvolti' : 'Components involved'}
                  </p>
                  <p className="font-mono text-xs text-ink-muted mt-1.5 leading-relaxed">
                    {selectedNode.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenProject(selectedNode.relatedProjectId)}
                className="min-h-[44px] w-full sm:w-auto self-start px-4 py-2.5 rounded-lg bg-surface-subtle hover:bg-ink hover:text-canvas border border-line hover:border-ink text-ink text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>
                  {lang === 'it'
                    ? 'Apri scheda tecnica del progetto'
                    : 'Open related technical sheet'}
                </span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Clickable Stack Matrix */}
      <div className="pt-6 border-t border-line space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-ink">
              {lang === 'it' ? 'Stack Tecnologico Interattivo' : 'Interactive Technology Stack'}
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              {lang === 'it'
                ? 'Seleziona uno strumento per evidenziarne il ruolo nella topologia HomeLab.'
                : 'Select a tool to highlight where it runs in the HomeLab topology.'}
            </p>
          </div>

          {activeTech && (
            <button
              type="button"
              onClick={() => onSelectTech(null)}
              className="text-xs font-medium text-accent hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              {lang === 'it' ? 'Ripristina selezione' : 'Clear selection'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOMAINS.map((domain) => {
            const items = TECH_STACK.filter((item) => item.domain === domain);
            return (
              <div key={domain} className="space-y-3">
                <p className="text-xs font-semibold text-ink-muted pb-2 border-b border-line">
                  {STACK_DOMAIN_LABELS[domain][lang]}
                </p>
                <div className="flex flex-col gap-1.5">
                  {items.map((tech) => {
                    const isActive = activeTechId === tech.id;
                    return (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => handleTechClick(tech.id)}
                        aria-pressed={isActive}
                        className={`w-full min-h-[40px] px-3 py-2 rounded-lg text-left text-sm font-medium flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer ${
                          isActive
                            ? 'bg-ink text-canvas'
                            : 'bg-surface hover:bg-surface-subtle text-ink border border-line'
                        }`}
                      >
                        <span className="truncate">{tech.name}</span>
                        <span
                          className={`font-mono text-[11px] tabular-nums shrink-0 ${
                            isActive ? 'text-canvas/80' : 'text-ink-muted'
                          }`}
                        >
                          {tech.relatedNodes.length}n
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Technology Detail Bar */}
        {activeTech && (
          <div className="p-5 rounded-xl bg-surface border border-accent/50 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-modal-enter">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <span className="font-mono font-semibold text-accent">{activeTech.name}</span>
                <span aria-hidden="true">·</span>
                <span>{STACK_DOMAIN_LABELS[activeTech.domain][lang]}</span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {activeTech.usage[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenProject(activeTech.relatedProjectId)}
                className="min-h-[40px] px-3.5 py-2 rounded-lg border border-line bg-surface-subtle hover:border-ink text-ink text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                {lang === 'it' ? 'Apri caso studio' : 'Open case study'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onJumpToProjectsByTech(activeTech.projectCategory, activeTech.name)
                }
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>{lang === 'it' ? 'Vedi progetti' : 'Filter projects'}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeLabSection;
