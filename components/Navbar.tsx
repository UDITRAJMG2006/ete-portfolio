import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../App';
import { Theme } from '../types';

const Navbar: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  const cycleTheme = () => {
    if (theme === Theme.DARK) setTheme(Theme.LIGHT);
    else if (theme === Theme.LIGHT) setTheme(Theme.CYBER);
    else setTheme(Theme.DARK);
  };

  const getActiveLinkColor = () => {
    if (theme === Theme.CYBER) return 'text-cyan-400';
    return 'text-blue-600 dark:text-blue-400 font-bold';
  };

  const getBaseTextColor = () => {
    if (theme === Theme.CYBER) return 'text-cyan-400/70';
    return 'text-slate-600 dark:text-slate-300';
  };

  const getNavbarStyles = () => {
    const base = "fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-500 ease-in-out border-b";
    const height = isScrolled ? "h-12 shadow-md" : "h-16";
    
    let themeClasses = "";
    if (theme === Theme.CYBER) {
      const border = isScrolled ? "border-cyan-500/10" : "border-cyan-500/30";
      const bg = isScrolled ? "bg-black/60" : "bg-black/80";
      const shadow = isScrolled ? "shadow-[0_4px_15px_rgba(6,182,212,0.05)]" : "shadow-[0_4px_20px_rgba(6,182,212,0.1)]";
      themeClasses = `${border} ${bg} ${shadow}`;
    } else if (theme === Theme.DARK) {
      const border = isScrolled ? "border-slate-800/50" : "border-slate-800";
      const bg = isScrolled ? "bg-slate-950/60" : "bg-slate-950/80";
      themeClasses = `${border} ${bg}`;
    } else {
      const border = isScrolled ? "border-slate-200/50" : "border-slate-200";
      const bg = isScrolled ? "bg-white/60" : "bg-white/80";
      themeClasses = `${border} ${bg}`;
    }

    return `${base} ${height} ${themeClasses}`;
  };

  return (
    <nav className={getNavbarStyles()}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center group transition-transform duration-300 hover:scale-105">
              <span className={`font-black tracking-tighter transition-all duration-500 select-none ${
                isScrolled ? 'text-2xl' : 'text-3xl'
              }`}>
                <span className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">UG</span>
                <span className="text-blue-600">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-all duration-300 hover:opacity-100 ${
                  location.pathname === link.path 
                  ? getActiveLinkColor()
                  : getBaseTextColor()
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={cycleTheme}
              aria-label="Toggle Theme"
              className={`rounded-full border transition-all hover:scale-110 active:scale-95 ${
                isScrolled ? 'p-1.5' : 'p-2'
              } ${
                theme === Theme.CYBER ? 'border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 shadow-[0_0_10px_rgba(6,182,212,0.2)]' :
                theme === Theme.DARK ? 'border-slate-700 text-yellow-400 hover:bg-slate-800' :
                'border-slate-200 text-blue-600 hover:bg-slate-100'
              }`}
            >
              <span className={isScrolled ? 'text-sm' : 'text-base'}>
                {theme === Theme.DARK ? '🌙' : theme === Theme.LIGHT ? '☀️' : '⚡'}
              </span>
            </button>
          </div>

          {/* Mobile menu controls */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={cycleTheme}
              className={`transition-all hover:scale-110 active:scale-90 ${isScrolled ? 'text-lg' : 'text-xl'}`}
            >
              {theme === Theme.DARK ? '🌙' : theme === Theme.LIGHT ? '☀️' : '⚡'}
            </button>
            
            {/* Animated Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`relative flex flex-col justify-center items-center w-8 h-8 rounded-lg focus:outline-none transition-all duration-300 ${
                theme === Theme.CYBER ? 'text-cyan-400' : 
                theme === Theme.LIGHT ? 'text-slate-600' : 
                'text-slate-200'
              }`}
              aria-label="Toggle menu"
            >
              <div className="flex flex-col gap-1.5 items-center justify-center">
                {/* Top Bar */}
                <div className={`bg-current h-[2px] rounded-full transition-all duration-300 origin-center ${
                  isOpen 
                    ? 'w-6 rotate-45 translate-y-[8px]' 
                    : isScrolled ? 'w-5' : 'w-6'
                } ${theme === Theme.CYBER ? 'shadow-[0_0_8px_rgba(6,182,212,0.5)]' : ''}`}></div>
                
                {/* Middle Bar */}
                <div className={`bg-current h-[2px] rounded-full transition-all duration-300 ${
                  isOpen 
                    ? 'w-0 opacity-0 -translate-x-2' 
                    : isScrolled ? 'w-5' : 'w-6'
                } ${theme === Theme.CYBER ? 'shadow-[0_0_8px_rgba(6,182,212,0.5)]' : ''}`}></div>
                
                {/* Bottom Bar */}
                <div className={`bg-current h-[2px] rounded-full transition-all duration-300 origin-center ${
                  isOpen 
                    ? 'w-6 -rotate-45 -translate-y-[8px]' 
                    : isScrolled ? 'w-5' : 'w-6'
                } ${theme === Theme.CYBER ? 'shadow-[0_0_8px_rgba(6,182,212,0.5)]' : ''}`}></div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown with staggered list animation */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out border-t ${
          isOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        } ${
          theme === Theme.CYBER ? 'bg-black/95 border-cyan-500/30' : 
          theme === Theme.DARK ? 'bg-slate-950/95 border-slate-800' : 
          'bg-white/95 border-slate-200'
        }`}
      >
        <div className="p-4 space-y-2">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={{ 
                  transitionDelay: isOpen ? `${index * 75}ms` : '0ms',
                  transform: isOpen ? 'translateX(0)' : 'translateX(-20px)'
                }}
                className={`flex items-center py-3 px-5 rounded-xl text-base font-bold transition-all duration-300 ${
                  isActive 
                  ? (theme === Theme.CYBER 
                      ? 'bg-cyan-500/10 text-cyan-400 shadow-[inset_0_0_15px_rgba(6,182,212,0.1)] border border-cyan-500/20' 
                      : 'bg-blue-50 text-blue-600 dark:bg-slate-900 border border-blue-500/10')
                  : 'opacity-60 hover:opacity-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  {isActive && (
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                      theme === Theme.CYBER ? 'bg-cyan-400' : 'bg-blue-600'
                    }`}></span>
                  )}
                  {link.name}
                </span>
              </Link>
            );
          })}
          
          {/* Decorative Terminal Detail */}
          <div 
            style={{ 
              transitionDelay: isOpen ? `${navLinks.length * 75}ms` : '0ms',
              opacity: isOpen ? 0.2 : 0 
            }}
            className="pt-4 text-center transition-opacity duration-500"
          >
            <span className="text-[8px] font-mono tracking-widest uppercase">
              -- Navigation System Loaded --
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;