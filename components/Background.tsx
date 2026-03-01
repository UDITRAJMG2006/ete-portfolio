import React from 'react';
import { useTheme } from '../App';
import { Theme } from '../types';

const Background: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* CYBER THEME BACKGROUND */}
      {theme === Theme.CYBER && (
        <>
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="cyber-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#06b6d4" strokeWidth="0.5" />
                  <circle cx="0" cy="0" r="1.5" fill="#06b6d4" className="animate-flicker" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cyber-grid)" />
            </svg>
          </div>
          {/* Scanline Effect */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500/20 blur-[1px] animate-scanline"></div>
          {/* Floating Data Streams */}
          <div className="absolute inset-0 flex justify-around opacity-10">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className="w-[1px] h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
                style={{ 
                  animation: `scanline ${10 + i * 2}s linear infinite`,
                  animationDelay: `${i * -1.5}s`
                }}
              ></div>
            ))}
          </div>
        </>
      )}

      {/* DARK THEME BACKGROUND */}
      {theme === Theme.DARK && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/10 blur-[120px] animate-pulse-slow [animation-delay:3s]"></div>
          {/* Particle Drift */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <div 
                key={i}
                className="absolute rounded-full bg-white/5 blur-[2px] animate-drift"
                style={{
                  width: `${Math.random() * 10 + 2}px`,
                  height: `${Math.random() * 10 + 2}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDuration: `${15 + Math.random() * 20}s`,
                  animationDelay: `${Math.random() * -20}s`
                }}
              ></div>
            ))}
          </div>
        </>
      )}

      {/* LIGHT THEME BACKGROUND */}
      {theme === Theme.LIGHT && (
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-[100px] animate-float-blob"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-50 rounded-full blur-[100px] animate-float-blob [animation-delay:5s]"></div>
          <div className="absolute top-3/4 left-1/2 w-72 h-72 bg-slate-100 rounded-full blur-[80px] animate-float-blob [animation-delay:10s]"></div>
        </div>
      )}
    </div>
  );
};

export default Background;