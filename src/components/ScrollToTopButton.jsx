import React, { useState, useEffect, useContext } from 'react';
import { ArrowUp } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const ScrollToTopButton = () => {
  const { darkMode } = useContext(AppContext);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          type="button"
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white shadow-xl hover:shadow-[0_4px_16px_rgba(255,77,28,0.35)] transition-all hover:-translate-y-1 transform animate-fadeIn focus:outline-none"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
};

export default ScrollToTopButton;
