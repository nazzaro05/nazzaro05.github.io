import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CONTACT_INFO, PROJECTS } from './data/portfolioData';
import { ProjectCategory, SectionId } from './types';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import HomeLabSection from './components/sections/HomeLabSection';
import ProjectsSection from './components/sections/ProjectsSection';
import AboutSection from './components/sections/AboutSection';
import BackToTop from './components/ui/BackToTop';
import ContactModal from './components/ui/ContactModal';
import ProjectDetailModal from './components/ui/ProjectDetailModal';
import Toast from './components/ui/Toast';
import PrintCV from './components/ui/PrintCV';

const SECTION_IDS: SectionId[] = ['home', 'homelab', 'projects', 'about'];

const copyTextToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
};

const scrollToElementId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const navHeight = 64;
  const rect = el.getBoundingClientRect();
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  window.scrollTo({
    top: Math.max(0, rect.top + scrollTop - navHeight),
    behavior: 'smooth',
  });
};

const AppContent: React.FC = () => {
  const { lang } = useLanguage();
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('docker-host');
  const [activeTechId, setActiveTechId] = useState<string | null>(null);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('all');
  const [highlightedTechName, setHighlightedTechName] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Lightweight IntersectionObserver scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        root: null,
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keep document title synchronized with active section and language
  useEffect(() => {
    const titles: Record<SectionId, { it: string; en: string }> = {
      home: {
        it: 'Francesco Nazzaro — IT, Sistemi & Infrastrutture',
        en: 'Francesco Nazzaro — IT, Systems & Infrastructure',
      },
      homelab: {
        it: 'HomeLab & Architettura — Francesco Nazzaro',
        en: 'HomeLab & Architecture — Francesco Nazzaro',
      },
      projects: {
        it: 'Progetti & Casi Studio — Francesco Nazzaro',
        en: 'Projects & Case Studies — Francesco Nazzaro',
      },
      about: {
        it: 'Percorso & Profilo — Francesco Nazzaro',
        en: 'Background & Profile — Francesco Nazzaro',
      },
    };
    document.title = titles[activeSection][lang];
  }, [activeSection, lang]);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(CONTACT_INFO.email);
    showToast(
      ok
        ? lang === 'it'
          ? `Email copiata: ${CONTACT_INFO.email}`
          : `Email copied: ${CONTACT_INFO.email}`
        : CONTACT_INFO.email
    );
  }, [lang, showToast]);

  const handleCopySnippet = useCallback(
    async (snippet: string) => {
      const ok = await copyTextToClipboard(snippet);
      if (ok) {
        showToast(
          lang === 'it'
            ? 'Configurazione copiata negli appunti'
            : 'Configuration copied to clipboard'
        );
      }
    },
    [lang, showToast]
  );

  const handlePrintCV = useCallback(() => {
    window.print();
  }, []);

  const handleJumpToProjectsByTech = useCallback(
    (category: Exclude<ProjectCategory, 'all'>, techName: string) => {
      setProjectCategory(category);
      setHighlightedTechName(techName);
      scrollToElementId('projects');
    },
    []
  );

  const handleInspectNodeFromProject = useCallback((nodeId: string) => {
    setSelectedNodeId(nodeId);
    setActiveTechId(null);
    window.setTimeout(() => scrollToElementId('homelab'), 60);
  }, []);

  const activeProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) ?? null
    : null;

  return (
    <>
      <div className="min-h-screen bg-canvas text-ink-secondary font-sans print:hidden">
        <Navbar
          activeSection={activeSection}
          onOpenContact={() => setIsContactOpen(true)}
        />

        <main>
          <section id="home" className="scroll-mt-16">
            <HeroSection
              onExploreProjects={() => scrollToElementId('projects')}
              onCopyEmail={handleCopyEmail}
              onPrintCV={handlePrintCV}
            />
          </section>

          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="h-px bg-line" />
          </div>

          <section id="homelab" className="scroll-mt-16">
            <HomeLabSection
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
              activeTechId={activeTechId}
              onSelectTech={setActiveTechId}
              onOpenProject={setSelectedProjectId}
              onJumpToProjectsByTech={handleJumpToProjectsByTech}
            />
          </section>

          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="h-px bg-line" />
          </div>

          <section id="projects" className="scroll-mt-16">
            <ProjectsSection
              activeCategory={projectCategory}
              onCategoryChange={setProjectCategory}
              highlightedTechName={highlightedTechName}
              onClearTechFilter={() => setHighlightedTechName(null)}
              onSelectProject={setSelectedProjectId}
            />
          </section>

          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="h-px bg-line" />
          </div>

          <section id="about" className="scroll-mt-16">
            <AboutSection
              onOpenContact={() => setIsContactOpen(true)}
              onPrintCV={handlePrintCV}
            />
          </section>
        </main>

        <Footer onCopyEmail={handleCopyEmail} />
        <BackToTop />

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          onCopyEmail={handleCopyEmail}
          onPrintCV={handlePrintCV}
        />

        <ProjectDetailModal
          project={activeProject}
          onClose={() => setSelectedProjectId(null)}
          onCopySnippet={handleCopySnippet}
          onInspectNode={handleInspectNodeFromProject}
        />

        <Toast message={toastMessage} />
      </div>

      {/* Dedicated A4 Print View */}
      <PrintCV />
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
