import React, { useState } from 'react';
import { useTheme } from '../App';
import { Theme, Project } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend
} from 'recharts';

const Projects: React.FC = () => {
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const projects: (Project & { complexity: number; impact: number })[] = [
    {
      id: '1',
      title: 'Hydraulic Crane (Arduino)',
      category: 'IoT',
      description: 'Expansion of Fluids based Project to demonstrate the absolute limits of Hydraulics for Industrial Usage.',
      image: 'https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=800&auto=format&fit=crop',
      tags: ['IoT', 'Arduino', 'Hydraulics'],
      complexity: 82,
      impact: 75
    },
    {
      id: '2',
      title: 'SIH (Waste Segregation)',
      category: 'IoT',
      description: 'ESP32 based Project to monitor, analyze, and segregate making the work easier.',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800&auto=format&fit=crop',
      tags: ['IoT', 'ESP32', 'Automation'],
      complexity: 94,
      impact: 88
    },
    {
      id: '3',
      title: 'Soil Irrigation System',
      category: 'Signal Processing',
      description: 'A low-cost, Microcontroller free Project to meet the needs of small farms and industries.',
      image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?q=80&w=800&auto=format&fit=crop',
      tags: ['Signal Processing', 'Analog', 'Sensors'],
      complexity: 65,
      impact: 92
    }
  ];

  const categories = ['All', 'Embedded', 'Telecomm', 'Signal Processing', 'IoT'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const getHeadingColor = () => {
    return theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-900 dark:text-white';
  };

  const chartColors = {
    complexity: theme === Theme.CYBER ? '#06b6d4' : theme === Theme.DARK ? '#3b82f6' : '#2563eb',
    impact: theme === Theme.CYBER ? '#10b981' : theme === Theme.DARK ? '#818cf8' : '#4f46e5',
  };

  const chartData = projects.map(p => ({
    name: p.title.split('(')[0].trim(),
    Complexity: p.complexity,
    Impact: p.impact
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-4 border rounded-xl shadow-2xl backdrop-blur-md ${
          theme === Theme.CYBER ? 'bg-black/90 border-cyan-500/50 text-cyan-400' : 'bg-white/95 dark:bg-slate-900/95 border-slate-200 dark:border-slate-800'
        }`}>
          <p className="font-bold mb-2 text-sm">{label}</p>
          <div className="space-y-1">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
                <span className="opacity-70">{entry.name}:</span>
                <span className="font-mono font-bold">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 text-left">
        <div className="space-y-2">
          <h1 className={`text-4xl font-bold ${getHeadingColor()}`}>Engineering Lab</h1>
          <p className="opacity-60 max-w-md text-slate-600 dark:text-slate-400">A quantification of technical complexity and real-world impact across diverse electronics projects.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 shadow-sm ${
                activeFilter === cat 
                ? (theme === Theme.CYBER ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'bg-blue-600 text-white')
                : (theme === Theme.CYBER ? 'bg-cyan-900/20 text-cyan-500 border border-cyan-500/30' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700')
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Analytics Section */}
      <section className={`p-8 rounded-[2rem] border transition-all duration-500 ${
        theme === Theme.CYBER ? 'border-cyan-500/30 bg-black/40 shadow-[0_0_40px_rgba(6,182,212,0.1)]' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 shadow-xl'
      }`}>
        <div className="mb-6 flex items-center justify-between">
            <h2 className={`text-xl font-bold flex items-center gap-2 ${getHeadingColor()}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Project Telemetry
            </h2>
            <div className="flex gap-4 text-[10px] font-mono opacity-50 uppercase tracking-widest">
                <span>Metric: Technical Scale</span>
                <span>Signal: Active</span>
            </div>
        </div>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === Theme.CYBER ? 'rgba(6,182,212,0.1)' : 'rgba(0,0,0,0.05)'} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: theme === Theme.DARK || theme === Theme.CYBER ? '#94a3b8' : '#64748b' }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 11, fill: theme === Theme.DARK || theme === Theme.CYBER ? '#94a3b8' : '#64748b' }}
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
              <Legend verticalAlign="top" height={36}/>
              <Bar 
                dataKey="Complexity" 
                name="System Complexity"
                fill={chartColors.complexity} 
                radius={[6, 6, 0, 0]} 
                animationDuration={1500}
                barSize={45}
              />
              <Bar 
                dataKey="Impact" 
                name="Social Impact"
                fill={chartColors.impact} 
                radius={[6, 6, 0, 0]} 
                animationDuration={2000}
                barSize={45}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            className={`group rounded-3xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 ${
              theme === Theme.CYBER 
                ? 'border-cyan-500/20 bg-black/60 hover:border-cyan-500 shadow-lg hover:shadow-cyan-500/20' 
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md hover:shadow-xl'
            }`}
          >
            <div className="relative h-56 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  theme === Theme.CYBER ? 'bg-cyan-500 text-black' : 'bg-blue-600 text-white'
                }`}>
                  {project.category}
                </span>
              </div>
            </div>
            
            <div className="p-6 space-y-4 text-left">
              <h3 className={`text-xl font-bold ${getHeadingColor()}`}>{project.title}</h3>
              <p className="text-sm opacity-70 leading-relaxed min-h-[60px]">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map(tag => (
                  <span 
                    key={tag} 
                    className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
                      theme === Theme.CYBER 
                        ? 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5' 
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;