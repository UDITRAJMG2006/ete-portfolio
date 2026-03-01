import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Theme } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Background from './components/Background';
import BackToTop from './components/BackToTop';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(Theme.DARK);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark', 'cyber');
    
    if (theme === Theme.CYBER) {
        root.classList.add('dark'); // Base on dark
    }
    root.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Router>
        <div className={`min-h-screen transition-colors duration-500 flex flex-col relative ${
            theme === Theme.CYBER ? 'bg-black text-cyan-400 border-cyan-900' : 
            theme === Theme.DARK ? 'bg-slate-950 text-slate-100' : 
            'bg-slate-50 text-slate-900'
        }`}>
          <Background />
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-20">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
            <BackToTop />
          </div>
        </div>
      </Router>
    </ThemeContext.Provider>
  );
};

export default App;