import React from 'react';
import { useTheme } from '../App';
import { Theme } from '../types';

const Footer: React.FC = () => {
  const { theme } = useTheme();
  
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/UDITRAJMG2006',
      brandColor: 'hover:text-slate-900 dark:hover:text-white',
      icon: (
        <svg className="w-6 h-6 group" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <style>{`
            .github-arm { transform-origin: 130px 106px; transition: transform 0.3s ease-in-out; }
            .group:hover .github-arm { transform: rotate(-10deg); }
          `}</style>
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/uditraj-ghanta-b297642b1/',
      brandColor: 'hover:text-blue-600',
      icon: (
        <svg className="w-6 h-6 group" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <style>{`
            .li-dot { transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
            .group:hover .li-dot { transform: translateY(-3px); }
          `}</style>
          <circle className="li-dot" cx="2.5" cy="2.5" r="2.5" />
          <path d="M5 7H0v17h5V7zm7.982 0H8.014v17h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399H24v-10.131c0-7.88-8.922-7.593-11.018-3.714V7z"/>
        </svg>
      )
    },
    {
      name: 'X',
      url: 'https://x.com/UditrajGhanta',
      brandColor: 'hover:text-slate-900 dark:hover:text-white',
      icon: (
        <svg className="w-5 h-5 group" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
           <style>{`
            .x-path { stroke-dasharray: 100; stroke-dashoffset: 0; transition: stroke-dashoffset 0.6s ease; }
            .group:hover .x-path { animation: x-shimmer 1s infinite linear; }
            @keyframes x-shimmer {
              0% { opacity: 1; }
              50% { opacity: 0.7; }
              100% { opacity: 1; }
            }
          `}</style>
          <path className="x-path" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/uditraj2006/',
      brandColor: 'hover:text-pink-600',
      icon: (
        <svg className="w-6 h-6 group" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <style>{`
            .insta-lens { transform-origin: 12px 12px; transition: transform 0.5s ease-in-out; }
            .group:hover .insta-lens { transform: rotate(45deg); }
          `}</style>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
          <g className="insta-lens">
            <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4z" />
            <circle cx="18.406" cy="5.595" r="1.44" />
          </g>
        </svg>
      )
    }
  ];
  
  return (
    <footer className={`py-12 px-4 border-t ${
        theme === Theme.CYBER ? 'border-cyan-500/30 bg-black/50 text-cyan-500' : 
        theme === Theme.DARK ? 'border-slate-800 bg-slate-950 text-slate-400' : 
        'border-slate-200 bg-white text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <p className="font-bold text-xl mb-2">Uditraj M Ghanta</p>
          <p className="text-sm">Electronics & Telecommunication Engineer</p>
        </div>
        
        <div className="flex gap-8">
          {socialLinks.map((link) => (
            <a 
              key={link.name}
              href={link.url} 
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className={`group transform transition-all duration-300 hover:-translate-y-2 hover:scale-125 hover:rotate-6 flex items-center justify-center ${
                theme === Theme.CYBER 
                  ? 'hover:text-cyan-300 drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]' 
                  : link.brandColor
              }`}
            >
              {link.icon}
            </a>
          ))}
        </div>
        
        <p className="text-xs opacity-50">© 2026. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;