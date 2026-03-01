import React from 'react';
import { useTheme } from '../App';
import { Theme } from '../types';

interface SkillIconProps {
  name: string;
  icon: React.ReactNode;
}

const SkillCard: React.FC<SkillIconProps> = ({ name, icon }) => {
  const { theme } = useTheme();
  
  return (
    <div className={`flex flex-col items-center justify-center p-3 rounded-lg border aspect-square transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
      theme === Theme.CYBER 
        ? 'bg-black/40 border-cyan-500/20 hover:border-cyan-500 hover:shadow-cyan-500/10' 
        : 'bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-blue-500'
    }`}>
      <div className={`text-xl mb-2 flex items-center justify-center ${
        theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-800 dark:text-slate-200'
      }`}>
        {icon}
      </div>
      <span className={`text-[9px] font-bold uppercase tracking-wider text-center ${
        theme === Theme.CYBER ? 'text-cyan-400/80' : 'text-slate-500 dark:text-slate-400'
      }`}>
        {name}
      </span>
    </div>
  );
};

const Skills: React.FC = () => {
  const { theme } = useTheme();

  const getHeadingColor = () => {
    return theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-900 dark:text-white';
  };

  const languages = [
    { name: 'JavaScript', icon: <span className="font-black text-lg">JS</span> },
    { name: 'TypeScript', icon: <span className="font-black text-lg">TS</span> },
    { name: 'Python', icon: <span className="font-black text-lg">PY</span> },
    { name: 'C', icon: <span className="font-black text-lg">C</span> },
    { name: 'C++', icon: <span className="font-black text-lg">C++</span> },
    { name: 'Java', icon: <span className="font-black text-lg">JV</span> },
    { name: 'React', icon: <span className="text-xl">⚛️</span> },
    { name: 'Node.js', icon: <span className="font-black text-sm">Node</span> },
    { name: 'Next.js', icon: <span className="font-black text-lg">N</span> },
  ];

  const tools = [
    { name: 'Git', icon: <span className="text-xl">🌿</span> },
    { name: 'GitHub', icon: <span className="text-xl">🐙</span> },
    { name: 'Vercel', icon: <span className="text-xl">▲</span> },
    { name: 'Render', icon: <span className="text-xl">☁️</span> },
    { name: 'G-Cloud', icon: <span className="text-xl">☁️</span> },
    { name: 'Arduino', icon: <span className="text-xl">♾️</span> },
    { name: 'MySQL', icon: <span className="text-lg font-bold">SQL</span> },
    { name: 'Jasmine', icon: <span className="text-xl">💮</span> },
    { name: 'Kaggle', icon: <span className="text-lg font-bold italic">K</span> },
    { name: 'G-Colab', icon: <span className="text-lg font-bold">CO</span> },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-left space-y-2">
        <h1 className={`text-3xl font-extrabold tracking-tight ${getHeadingColor()}`}>Technical Expertise</h1>
        <p className="opacity-60 max-w-xl text-base">
          Bridging the gap between software engineering and hardware design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Languages & Frameworks Section */}
        <section className={`p-6 rounded-2xl border ${
          theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-slate-50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-1.5 rounded-md border ${theme === Theme.CYBER ? 'border-cyan-500 text-cyan-400' : 'border-slate-300 dark:border-slate-700'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h2 className={`text-xl font-bold ${getHeadingColor()}`}>Languages & Frameworks</h2>
          </div>
          
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 gap-3">
            {languages.map((skill) => (
              <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
            ))}
          </div>
        </section>

        {/* Tools & Platforms Section */}
        <section className={`p-6 rounded-2xl border ${
          theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-slate-50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800 shadow-md'
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-1.5 rounded-md border ${theme === Theme.CYBER ? 'border-cyan-500 text-cyan-400' : 'border-slate-300 dark:border-slate-700'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h2 className={`text-xl font-bold ${getHeadingColor()}`}>Tools & Platforms</h2>
          </div>
          
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-4 gap-3">
            {tools.map((skill) => (
              <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
            ))}
          </div>
        </section>
      </div>

      <section className={`p-6 rounded-2xl border text-center ${
          theme === Theme.CYBER ? 'border-cyan-500/20 bg-cyan-950/5' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20'
      }`}>
        <p className={`text-[11px] font-medium opacity-60 uppercase tracking-widest ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>
          * Core ETE Competencies: Altium Designer, STM32 HAL, Vivado, MATLAB & DSP.
        </p>
      </section>
    </div>
  );
};

export default Skills;