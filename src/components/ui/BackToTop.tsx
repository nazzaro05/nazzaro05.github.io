import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={lang === 'it' ? 'Torna in cima' : 'Back to top'}
      className={`fixed bottom-5 right-5 z-40 w-11 h-11 rounded-lg bg-surface border border-line text-ink hover:border-accent hover:text-accent shadow-sm flex items-center justify-center transition-all duration-200 ease-editorial cursor-pointer print:hidden ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp size={18} />
    </button>
  );
};

export default BackToTop;
