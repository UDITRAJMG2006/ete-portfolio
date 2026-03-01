import React, { useState } from 'react';
import { useTheme } from '../App';
import { Theme } from '../types';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

const Blog: React.FC = () => {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const posts: BlogPost[] = [
    {
      id: '1',
      title: 'Signal Integrity in High-Speed PCB Design',
      excerpt: 'Exploring the critical factors of impedance control, cross-talk, and signal reflection in modern ETE applications.',
      date: 'May 12, 2025',
      category: 'Electronics',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '2',
      title: 'RF Communication: From Theory to Implementation',
      excerpt: 'A deep dive into antenna theory and the practical challenges of deploying sub-GHz communication modules.',
      date: 'April 28, 2025',
      category: 'Telecomm',
      readTime: '12 min',
      image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '3',
      title: 'Efficient FFT Algorithms for Real-time DSP',
      excerpt: 'Optimizing Fast Fourier Transform computations for embedded systems with limited processing power.',
      date: 'March 15, 2025',
      category: 'Signal Processing',
      readTime: '10 min',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '4',
      title: 'The Future of 6G and Beyond',
      excerpt: 'Speculating on the hardware requirements and frequency spectrum shifts for the next generation of mobile networks.',
      date: 'February 10, 2025',
      category: 'Future Tech',
      readTime: '6 min',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getHeadingColor = () => {
    return theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-900 dark:text-white';
  };

  const cardBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/20' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-left">
        <div className="space-y-2">
          <h1 className={`text-4xl font-bold ${getHeadingColor()}`}>Updates and Blogs</h1>
        </div>

        <div className="w-full md:w-72 relative">
          <input 
            type="text" 
            placeholder="Search publications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full px-10 py-2 rounded-xl border focus:outline-none transition-all ${
              theme === Theme.CYBER 
                ? 'bg-black border-cyan-500/30 text-cyan-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30' 
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:border-blue-500'
            }`}
          />
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredPosts.map((post) => (
          <article 
            key={post.id}
            className={`group flex flex-col sm:flex-row gap-6 p-4 rounded-[2rem] border transition-all duration-500 hover:scale-[1.01] ${cardBg} ${
              theme === Theme.CYBER ? 'hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]' : 'shadow-lg hover:shadow-2xl'
            }`}
          >
            <div className="w-full sm:w-48 h-48 sm:h-auto rounded-2xl overflow-hidden shrink-0">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            
            <div className="flex flex-col justify-between py-2 text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${
                    theme === Theme.CYBER ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  }`}>
                    {post.category}
                  </span>
                  <span className="text-[10px] opacity-40 font-mono">{post.date}</span>
                </div>
                
                <h2 className={`text-xl font-bold leading-tight group-hover:underline transition-colors ${getHeadingColor()}`}>
                  {post.title}
                </h2>
                
                <p className="text-sm opacity-60 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <span className="text-[10px] font-mono opacity-40">{post.readTime} read</span>
                <button className={`text-xs font-bold flex items-center gap-1 transition-all ${
                  theme === Theme.CYBER ? 'text-cyan-400 hover:gap-2' : 'text-blue-600 dark:text-blue-400 hover:gap-2'
                }`}>
                  ACCESS DATA
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="py-20 text-center opacity-40 italic">
          No records found matching your current query parameters.
        </div>
      )}

      <div className={`mt-20 p-8 rounded-3xl border text-center relative overflow-hidden ${
        theme === Theme.CYBER ? 'border-cyan-500/20 bg-cyan-950/5' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/20'
      }`}>
        <h3 className={`text-2xl font-bold mb-2 ${getHeadingColor()}`}>Engineering Newsletter</h3>
        <p className="opacity-60 text-sm mb-6">Periodic updates on hardware breakthroughs and research findings.</p>
        <div className="max-w-md mx-auto flex gap-3">
          <input 
            type="email" 
            placeholder="engineer@domain.com"
            className={`flex-grow px-4 py-2 rounded-xl border focus:outline-none transition-all ${
              theme === Theme.CYBER 
                ? 'bg-black border-cyan-500/30 text-cyan-400' 
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
            }`}
          />
          <button className={`px-6 py-2 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 ${
            theme === Theme.CYBER ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'bg-blue-600 text-white'
          }`}>
            JOIN
          </button>
        </div>
        
        {/* Decorative elements */}
        <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 blur-2xl rounded-full ${theme === Theme.CYBER ? 'bg-cyan-500' : 'bg-blue-500'}`}></div>
        <div className={`absolute bottom-0 left-0 w-24 h-24 opacity-10 blur-2xl rounded-full ${theme === Theme.CYBER ? 'bg-cyan-500' : 'bg-blue-500'}`}></div>
      </div>
    </div>
  );
};

export default Blog;