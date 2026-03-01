import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../App';
import { Theme } from '../types';

const DecibelMeter: React.FC<{ theme: Theme, widgetBg: string }> = ({ theme, widgetBg }) => {
  const [db, setDb] = useState(-100);
  const [isListening, setIsListening] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);

  const startMeter = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;
      
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      
      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);
      
      setIsListening(true);
      
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      const update = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;
        const calculatedDb = average > 0 ? 20 * Math.log10(average / 255) : -100;
        setDb(calculatedDb);
        animationRef.current = requestAnimationFrame(update);
      };
      update();
    } catch (err) {
      console.error("Mic access denied:", err);
      alert("Microphone access is required to use the dB Meter. Please check your browser settings.");
    }
  };

  const stopMeter = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    if (audioContextRef.current) audioContextRef.current.close();
    setIsListening(false);
    setDb(-100);
  };

  useEffect(() => {
    return () => stopMeter();
  }, []);

  const normalizedDb = Math.max(0, (db + 100));

  return (
    <div className={`relative w-full max-w-[160px] p-4 rounded-3xl border shadow-2xl backdrop-blur-md flex flex-col items-center justify-between transition-all duration-500 transform hover:scale-[1.02] ${widgetBg}`}>
      <div className="text-[9px] font-mono font-bold tracking-widest uppercase opacity-50 mb-2">dB Meter</div>
      
      <div className="flex-grow w-full flex flex-col-reverse gap-1 px-2 py-2 bg-black/20 rounded-xl border border-current/5">
        {Array.from({ length: 15 }).map((_, i) => {
          const threshold = (i / 15) * 100;
          const isActive = normalizedDb > threshold;
          let colorClass = theme === Theme.CYBER ? 'bg-cyan-500' : 'bg-blue-500';
          if (i > 10) colorClass = 'bg-yellow-500';
          if (i > 13) colorClass = 'bg-red-500';
          
          return (
            <div 
              key={i} 
              className={`h-2 w-full rounded-sm transition-all duration-75 ${
                isActive ? `${colorClass} shadow-[0_0_8px_rgba(255,255,255,0.3)] opacity-100` : 'bg-current/10 opacity-20'
              }`}
            />
          );
        })}
      </div>

      <div className="mt-4 flex flex-col items-center">
        <span className={`text-2xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600 dark:text-blue-400'}`}>
          {isListening ? (db + 100).toFixed(1) : "--"}
          <span className="text-[10px] ml-1 opacity-50">dB</span>
        </span>
        
        <button 
          onClick={isListening ? stopMeter : startMeter}
          className={`mt-3 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
            isListening 
              ? 'bg-red-500/20 text-red-500 border border-red-500/50' 
              : (theme === Theme.CYBER ? 'bg-cyan-500 text-black' : 'bg-blue-600 text-white')
          }`}
        >
          {isListening ? "Stop" : "Listen"}
        </button>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  const { theme } = useTheme();
  
  const [activeTab, setActiveTab] = useState<'ohm' | 'resonance' | 'dbm'>('ohm');
  const [ohm, setOhm] = useState({ v: '5', r: '1000' });
  const current = parseFloat(ohm.v) / parseFloat(ohm.r) || 0;

  const [res, setRes] = useState({ l: '0.000001', c: '0.000000001' }); 
  const frequency = 1 / (2 * Math.PI * Math.sqrt(parseFloat(res.l) * parseFloat(res.c))) || 0;

  const [power, setPower] = useState('1');
  const dbmValue = 10 * Math.log10(parseFloat(power) / 0.001) || 0;

  const getHeadingColor = () => {
    if (theme === Theme.CYBER) return 'text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]';
    if (theme === Theme.DARK) return 'text-white';
    return 'text-slate-900';
  };

  const widgetBg = theme === Theme.CYBER ? 'bg-black/80 border-cyan-500/50' : 'bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800';

  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center">
      <div className="max-w-7xl px-4 sm:px-6 lg:px-12 py-12 relative z-10 mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 flex flex-col items-start text-left">
            <div className="flex items-center gap-6 justify-start">
              <div className="relative group">
                <div className={`absolute -inset-4 rounded-full blur-2xl opacity-30 transition-all duration-700 group-hover:opacity-60 ${
                  theme === Theme.CYBER ? 'bg-cyan-400' : 'bg-blue-400'
                }`}></div>

                <div className="absolute -inset-1.5 rounded-full overflow-hidden animate-[spin_4s_linear_infinite]">
                  <div className={`w-full h-full bg-[conic-gradient(transparent_0deg,currentColor_90deg,transparent_180deg)] ${
                    theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-500'
                  }`}></div>
                </div>
                
                <div className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 z-10 shadow-xl transition-all duration-500 ${
                  theme === Theme.CYBER 
                    ? 'border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
                    : 'border-white/20 shadow-lg'
                }`}>
                  <img 
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800" 
                    alt="Uditraj M Ghanta" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </div>

              <div className="text-left">
                <h2 className={`text-3xl md:text-5xl font-black tracking-tight transition-colors duration-500 ${getHeadingColor()}`}>
                  Uditraj M Ghanta
                </h2>
                <div className={`inline-flex items-center gap-2 mt-1 px-3 py-0.5 rounded-full text-xs font-mono border ${
                    theme === Theme.CYBER ? 'border-cyan-500 text-cyan-400 bg-cyan-500/10' : 
                    'border-blue-500/30 text-blue-600 bg-blue-50 dark:bg-blue-900/10 dark:text-blue-400'
                }`}>
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme === Theme.CYBER ? 'bg-cyan-400' : 'bg-blue-400'}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${theme === Theme.CYBER ? 'bg-cyan-500' : 'bg-blue-500'}`}></span>
                  </span>
                  ETE Engineering Portfolio
                </div>
              </div>
            </div>
            
            <h1 className={`text-2xl md:text-4xl font-bold tracking-tight leading-tight text-left transition-colors duration-500 ${getHeadingColor()}`}>
              Bridging Hardware Logic with <br />
              <span className={`bg-clip-text text-transparent bg-gradient-to-r ${
                  theme === Theme.CYBER ? 'from-cyan-400 via-emerald-400 to-cyan-400' : 'from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400'
              }`}>Embedded Intelligence</span>
            </h1>
            
            <p className="text-lg opacity-70 max-w-xl leading-relaxed text-left">
              Specializing in high-speed digital systems, RF communications, and real-time signal processing. Dedicated to engineering efficient hardware-software interfaces.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4 justify-start">
              <Link to="/projects" className={`px-8 py-3 rounded-xl font-bold transition-all hover:scale-105 hover:shadow-xl active:scale-95 ${
                  theme === Theme.CYBER ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.5)]' : 'bg-blue-600 text-white'
              }`}>
                View My Projects
              </Link>
              <Link to="/contact" className={`px-8 py-3 rounded-xl font-bold border transition-all hover:scale-105 ${
                  theme === Theme.CYBER ? 'border-cyan-500 text-cyan-500 hover:bg-cyan-500/10' : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}>
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="relative flex flex-col md:flex-row gap-6 justify-center items-stretch group">
            <div className={`absolute w-full h-full max-w-2xl rounded-full blur-[120px] opacity-20 transition-all duration-700 group-hover:opacity-40 -z-10 ${
              theme === Theme.CYBER ? 'bg-cyan-500' : 'bg-blue-600'
            }`}></div>
            
            <div className={`relative w-full max-md:max-w-full p-6 rounded-3xl border shadow-2xl backdrop-blur-md space-y-6 transition-all duration-500 transform group-hover:scale-[1.01] ${widgetBg}`}>
              <div className="flex justify-between items-center border-b pb-4 opacity-80 border-current/10">
                <div className="flex items-center gap-2">
                  <svg className={`w-4 h-4 ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-500'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M2 12h20M12 2v20" />
                  </svg>
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase">Lab Assistant v1.0</span>
                </div>
                <span className="text-[10px] font-mono opacity-50">STATUS: CALIBRATED</span>
              </div>

              <div className="flex gap-2 p-1 rounded-xl bg-current/5 border border-current/10">
                {[
                  { id: 'ohm', label: "Ohm's Law" },
                  { id: 'resonance', label: "Resonant Freq" },
                  { id: 'dbm', label: "dBm Converter" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                      activeTab === tab.id 
                        ? (theme === Theme.CYBER ? 'bg-cyan-500 text-black' : 'bg-blue-600 text-white shadow-lg')
                        : 'opacity-50 hover:opacity-100 hover:bg-current/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="min-h-[160px] flex flex-col justify-center space-y-4">
                {activeTab === 'ohm' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold opacity-50 uppercase">Voltage (V)</label>
                        <input 
                          type="number" 
                          value={ohm.v}
                          onChange={(e) => setOhm({...ohm, v: e.target.value})}
                          className={`w-full bg-transparent border border-current/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-current transition-colors font-mono ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold opacity-50 uppercase">Resistance (Ω)</label>
                        <input 
                          type="number" 
                          value={ohm.r}
                          onChange={(e) => setOhm({...ohm, r: e.target.value})}
                          className={`w-full bg-transparent border border-current/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-current transition-colors font-mono ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}
                        />
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-current/5 border border-current/10 flex flex-col items-center">
                      <span className="text-[10px] font-bold opacity-40 uppercase">Resulting Current (I)</span>
                      <span className={`text-3xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600 dark:text-blue-400'}`}>
                        {(current * 1000).toFixed(2)} mA
                      </span>
                    </div>
                  </>
                )}

                {activeTab === 'resonance' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold opacity-50 uppercase">Inductance (H)</label>
                        <input 
                          type="number" 
                          step="0.00000001"
                          value={res.l}
                          onChange={(e) => setRes({...res, l: e.target.value})}
                          className={`w-full bg-transparent border border-current/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-current transition-colors font-mono ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold opacity-50 uppercase">Capacitance (F)</label>
                        <input 
                          type="number" 
                          step="0.00000001"
                          value={res.c}
                          onChange={(e) => setRes({...res, c: e.target.value})}
                          className={`w-full bg-transparent border border-current/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-current transition-colors font-mono ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}
                        />
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-current/5 border border-current/10 flex flex-col items-center">
                      <span className="text-[10px] font-bold opacity-40 uppercase">Resonant Frequency</span>
                      <span className={`text-3xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600 dark:text-blue-400'}`}>
                        {frequency > 1000000 ? `${(frequency/1000000).toFixed(2)} MHz` : frequency > 1000 ? `${(frequency/1000).toFixed(2)} kHz` : `${frequency.toFixed(2)} Hz`}
                      </span>
                    </div>
                  </>
                )}

                {activeTab === 'dbm' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold opacity-50 uppercase">Power Level (Watts)</label>
                      <input 
                        type="number" 
                        value={power}
                        onChange={(e) => setPower(e.target.value)}
                        className={`w-full bg-transparent border border-current/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-current transition-colors font-mono ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}
                      />
                    </div>
                    <div className="p-4 rounded-2xl bg-current/5 border border-current/10 flex flex-col items-center">
                      <span className="text-[10px] font-bold opacity-40 uppercase">Equivalent Level</span>
                      <span className={`text-3xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600 dark:text-blue-400'}`}>
                        {dbmValue.toFixed(2)} dBm
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-2 flex justify-between items-center opacity-40 text-[8px] font-mono italic">
                <span>ETE_UNIT_SYNC: TRUE</span>
                <span>DATA_STREAM: ACTIVE</span>
              </div>
            </div>

            <DecibelMeter theme={theme} widgetBg={widgetBg} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;