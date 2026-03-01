import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../App';
import { Theme } from '../types';

interface SkillBarProps {
  name: string;
  percentage: number;
  theme: Theme;
}

const SkillBar: React.FC<SkillBarProps> = ({ name, percentage, theme }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className={`text-sm font-bold uppercase tracking-wider ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-700 dark:text-slate-300'}`}>
          {name}
        </span>
        <span className={`text-xs font-mono opacity-60 ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>
          {percentage}%
        </span>
      </div>
      <div className={`h-2 w-full rounded-full overflow-hidden ${theme === Theme.CYBER ? 'bg-cyan-950/30 border border-cyan-500/20' : 'bg-slate-200 dark:bg-slate-800'}`}>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`h-full rounded-full ${
            theme === Theme.CYBER 
              ? 'bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600'
          }`}
        />
      </div>
    </div>
  );
};

const About: React.FC = () => {
  const { theme } = useTheme();

  const getHeadingColor = () => {
    return theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-900 dark:text-white';
  };

  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const skills = [
    { name: 'Signal Processing', percentage: 92 },
    { name: 'Embedded Systems', percentage: 88 },
    { name: 'RF Engineering', percentage: 82 },
    { name: 'Digital Logic Design', percentage: 95 },
    { name: 'Control Systems', percentage: 85 },
    { name: 'PCB Design', percentage: 80 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInVariants}
        className="text-left space-y-6"
      >
        <h1 className={`text-5xl md:text-7xl font-black tracking-tight leading-tight ${getHeadingColor()}`}>
          Engineering the <br />
          <span className={`bg-clip-text text-transparent bg-gradient-to-r ${
            theme === Theme.CYBER ? 'from-cyan-400 via-emerald-400 to-cyan-400' : 'from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400'
          }`}>Future of Signals</span>
        </h1>
        <p className="text-xl opacity-70 max-w-3xl leading-relaxed">
          I am Uditraj M Ghanta, an Electronics and Telecommunication Engineering student passionate about the intersection of hardware precision and software intelligence. My work focuses on building robust systems that process, transmit, and analyze complex data in real-time.
        </p>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Bio Section */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className={`text-3xl font-bold ${getHeadingColor()}`}>My Journey</h2>
            <div className="h-1 w-20 bg-current opacity-20 rounded-full"></div>
          </div>
          <div className="space-y-6 text-lg opacity-80 leading-relaxed">
            <p>
              My fascination with electronics began with a simple curiosity about how signals travel through space. This led me to pursue a degree in ETE, where I've spent my time mastering the fundamentals of electromagnetics, semiconductor physics, and digital communications.
            </p>
            <p>
              I believe that the most impactful innovations happen at the hardware-software boundary. Whether it's optimizing an FPGA implementation or designing a low-noise amplifier, I strive for efficiency and reliability in every system I build.
            </p>
            <p>
              When I'm not in the lab, I'm usually exploring the latest advancements in AI and how they can be integrated into embedded hardware to create truly "smart" devices.
            </p>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          className="space-y-10"
        >
          <div className="space-y-4">
            <h2 className={`text-3xl font-bold ${getHeadingColor()}`}>Core Competencies</h2>
            <div className="h-1 w-20 bg-current opacity-20 rounded-full"></div>
          </div>
          <div className="space-y-8">
            {skills.map((skill) => (
              <SkillBar 
                key={skill.name} 
                name={skill.name} 
                percentage={skill.percentage} 
                theme={theme} 
              />
            ))}
          </div>
        </motion.section>
      </div>

      {/* Academic & Experience Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInVariants}
        className={`p-10 md:p-16 rounded-[3rem] border transition-all duration-500 ${
          theme === Theme.CYBER 
            ? 'border-cyan-500/30 bg-black shadow-[0_0_50px_rgba(6,182,212,0.1)]' 
            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className={`text-2xl font-bold ${getHeadingColor()}`}>Education</h3>
            <div className="space-y-4">
              <div className="relative pl-6 border-l-2 border-current/20">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-current"></div>
                <h4 className="font-bold text-lg">B.Tech in Electronics & Telecommunication</h4>
                <p className="opacity-60 text-sm">2022 — 2026 (Expected)</p>
                <p className="mt-2 opacity-80">Focusing on Digital Signal Processing, VLSI Design, and Wireless Communications.</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className={`text-2xl font-bold ${getHeadingColor()}`}>Research Interests</h3>
            <ul className="space-y-3 opacity-80">
              <li className="flex items-center gap-3">
                <span className={`w-1.5 h-1.5 rounded-full ${theme === Theme.CYBER ? 'bg-cyan-400' : 'bg-blue-500'}`}></span>
                Edge Computing for IoT
              </li>
              <li className="flex items-center gap-3">
                <span className={`w-1.5 h-1.5 rounded-full ${theme === Theme.CYBER ? 'bg-cyan-400' : 'bg-blue-500'}`}></span>
                Software Defined Radio (SDR)
              </li>
              <li className="flex items-center gap-3">
                <span className={`w-1.5 h-1.5 rounded-full ${theme === Theme.CYBER ? 'bg-cyan-400' : 'bg-blue-500'}`}></span>
                Neuromorphic Hardware
              </li>
              <li className="flex items-center gap-3">
                <span className={`w-1.5 h-1.5 rounded-full ${theme === Theme.CYBER ? 'bg-cyan-400' : 'bg-blue-500'}`}></span>
                Quantum Communication
              </li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Footer Quote */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInVariants}
        className="text-center py-10 opacity-40 italic font-mono text-sm tracking-widest"
      >
        "Signals are the language of the universe; I'm just learning to translate."
      </motion.div>
    </div>
  );
};

export default About;
