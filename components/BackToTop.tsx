import React, { useState, useEffect } from 'react';
import { useTheme } from '../App';
import { Theme } from '../types';

const BackToTop: React.FC = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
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

  const getButtonStyles = () => {
    const base = "fixed bottom-8 right-8 z-50 p-3 rounded-2xl border shadow-2xl transition-all duration-500 transform backdrop-blur-md focus:outline-none focus:ring-2 active:scale-90";
    const visibility = isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none";
    
    if (theme === Theme.CYBER) {
      return `${base} ${visibility} border-cyan-500/50 bg-black/80 text-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:bg-cyan-500/10 focus:ring-cyan-500/50`;
    } else if (theme === Theme.DARK) {
      return `${base} ${visibility} border-slate-700 bg-slate-900/80 text-white hover:bg-slate-800 focus:ring-blue-500/50`;
    } else {
      return `${base} ${visibility} border-slate-200 bg-white/80 text-slate-600 hover:bg-slate-50 focus:ring-blue-500/50`;
    }
  };

  return (
    <button
      onClick={scrollToTop}
      className={getButtonStyles()}
      aria-label="Back to top"
    >
      <svg 
        className="w-6 h-6" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="2.5" 
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        ></path>
      </svg>
      {/* Decorative pulse for Cyber theme */}
      {theme === Theme.CYBER && isVisible && (
        <span className="absolute -inset-1 rounded-2xl bg-cyan-400/20 animate-pulse -z-10"></span>
      )}
    </button>
  );
};

export default BackToTop;