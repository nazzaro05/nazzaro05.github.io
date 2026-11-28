import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Printer, X } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { useLanguage } from '../../contexts/LanguageContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onPrintCV: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onCopyEmail,
  onPrintCV,
}) => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-surface border border-line shadow-2xl p-6 sm:p-8 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-line">
          <div>
            <p className="text-xs font-medium text-ink-muted">
              {CONTACT_INFO.location[lang]}
              <span aria-hidden="true"> · </span>
              {lang === 'it' ? 'Contatto Diretto' : 'Direct Contact'}
            </p>
            <h2
              id="contact-modal-title"
              className="text-2xl font-bold text-ink mt-1"
            >
              {lang === 'it' ? 'Parliamo del tuo team' : 'Let’s talk about your team'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'it' ? 'Chiudi finestra contatti' : 'Close contact dialog'}
            className="w-11 h-11 -mr-2 -mt-2 rounded-lg inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed mt-5">
          {lang === 'it'
            ? 'Disponibile per colloqui tecnici, posizioni junior e stage in ambito sistemistica Linux, infrastrutture IT, sviluppo web e cybersecurity.'
            : 'Available for technical interviews, junior positions, and internships across Linux systems administration, IT infrastructure, web development, and cybersecurity.'}
        </p>

        <div className="mt-6 space-y-3">
          {/* Email Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-surface-subtle border border-line">
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">Email</p>
              <p className="font-mono text-sm font-medium text-ink truncate mt-0.5">
                {CONTACT_INFO.email}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-surface border border-line hover:border-accent text-ink text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                <span>
                  {copied
                    ? lang === 'it'
                      ? 'Copiata'
                      : 'Copied'
                    : lang === 'it'
                      ? 'Copia'
                      : 'Copy'}
                </span>
              </button>
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                  lang === 'it'
                    ? 'Opportunità IT — Contatto dal Portfolio'
                    : 'IT Opportunity — Portfolio Inquiry'
                )}`}
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap"
              >
                <Mail size={14} />
                <span>{lang === 'it' ? 'Scrivi' : 'Email'}</span>
              </a>
            </div>
          </div>

          {/* GitHub & Print CV Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-line bg-surface hover:border-line-strong hover:bg-surface-subtle text-ink text-sm font-medium inline-flex items-center justify-between gap-2 transition-colors duration-150 whitespace-nowrap"
            >
              <span>GitHub</span>
              <ExternalLink size={15} className="text-ink-muted shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                window.setTimeout(onPrintCV, 120);
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-line bg-surface hover:border-accent hover:text-accent text-ink text-sm font-medium inline-flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>{lang === 'it' ? 'Stampa / Salva CV' : 'Print / Save CV'}</span>
              <Printer size={15} className="shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
