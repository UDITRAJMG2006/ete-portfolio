
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../App';
import { Theme } from '../types';

const FORMSPREE_ID: string = 'mnjnpevr'; 

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  submit?: string;
}

const SystemMonitor: React.FC<{ theme: Theme }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [logs, setLogs] = useState<string[]>(['INITIALIZING_ETE_COMM_MODEM...', 'SIGNAL_LOCK: ESTABLISHED']);
  const logMessages = [
    'SCANNING_FOR_INTERNSHIPS...',
    'BUFFERING_CREATIVE_ENERGY...',
    'OPTIMIZING_SIGNAL_TO_NOISE_RATIO...',
    'UPLINK_STATUS: ACTIVE',
    'PARSING_INCOMING_PACKETS...',
    'HARDWARE_ABSTRACTION_LAYER: STABLE',
    'COFFEE_LEVEL: CRITICAL',
    'COMPILING_RESUME_V3.2...',
    'PINGING_FUTURE_EMPLOYER...',
    'FREQUENCY_HOPPING_ACTIVE...'
  ];

  // Oscilloscope Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let offset = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = theme === Theme.CYBER ? '#06b6d4' : '#3b82f6';
      
      const midY = canvas.height / 2;
      ctx.moveTo(0, midY);

      for (let x = 0; x < canvas.width; x++) {
        // Compose multiple sine waves for a realistic signal look
        const y = midY + 
          Math.sin((x + offset) * 0.05) * 15 + 
          Math.sin((x + offset) * 0.12) * 8 + 
          (Math.random() * 2); // Add a bit of noise
        ctx.lineTo(x, y);
      }
      
      ctx.stroke();
      offset += 4;
      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationId);
  }, [theme]);

  // Scrolling Log Animation
  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsg = logMessages[Math.floor(Math.random() * logMessages.length)];
      setLogs(prev => [...prev.slice(-4), `> ${randomMsg}`]);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const widgetBg = theme === Theme.CYBER 
    ? 'bg-black border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.1)]' 
    : 'bg-slate-900 border-slate-800 shadow-2xl';

  const accentColor = theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-400';

  return (
    <div className={`hidden lg:flex flex-col h-full rounded-3xl border p-6 space-y-6 overflow-hidden sticky top-24 transition-all duration-500 ${widgetBg}`}>
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className={`text-[10px] font-mono font-black tracking-widest uppercase ${accentColor}`}>
            ETE_SYSTEM_MONITOR_v4
          </span>
        </div>
        <span className="text-[9px] font-mono opacity-40">LATENCY: 12ms</span>
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-[8px] font-bold opacity-40 uppercase tracking-tighter">
            <span>Uplink Frequency Trace</span>
            <span>2.485 GHz</span>
          </div>
          <div className="relative rounded-xl overflow-hidden bg-black/40 border border-white/5 h-24">
            <canvas ref={canvasRef} width={400} height={96} className="w-full h-full opacity-80" />
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
          </div>
        </div>

        <div className="space-y-3">
          <span className="text-[8px] font-bold opacity-40 uppercase tracking-tighter block">Real-time Telemetry Log</span>
          <div className="bg-black/40 rounded-xl border border-white/5 p-4 font-mono text-[10px] space-y-2 min-h-[140px]">
            {logs.map((log, i) => (
              <div key={i} className={`${i === logs.length - 1 ? accentColor : 'text-white/40'} animate-in fade-in slide-in-from-left-2 duration-500`}>
                {log}
              </div>
            ))}
            <div className={`animate-pulse inline-block w-2 h-3 bg-current ml-1 align-middle ${accentColor}`}></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-left">
            <span className="text-[7px] font-bold opacity-30 uppercase block">Encryption</span>
            <span className="text-[10px] font-mono text-white/70">AES-256-GCM</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-left">
            <span className="text-[7px] font-bold opacity-30 uppercase block">Packets</span>
            <span className="text-[10px] font-mono text-white/70">OK / 0 DROPS</span>
          </div>
        </div>
      </div>

      <div className="flex-grow"></div>
      
      <div className="flex justify-between items-center opacity-30 text-[8px] font-mono italic">
        <span>© 2026 UG_CORE</span>
        <span className="animate-pulse">LOCAL_MODE_ACTIVE</span>
      </div>
    </div>
  );
};

const Contact: React.FC = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Related to Internship',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (email: string) => {
    return String(email).toLowerCase().match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: FormErrors = {};
    setIsSuccess(false);

    if (!formData.name.trim()) newErrors.name = "We need your name to know who we're talking to.";
    if (!formData.email.trim()) {
      newErrors.email = "An email address is required for us to reply.";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "This email format looks a bit off.";
    }
    if (!formData.message.trim()) newErrors.message = "Please share what's on your mind!";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (FORMSPREE_ID === 'YOUR_ID_HERE') {
      setErrors({ submit: "Form ID not configured." });
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', subject: 'Related to Internship', message: '' });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        const data = await response.json();
        setErrors({ submit: data.error || "Transmission failed." });
      }
    } catch (err) {
      setErrors({ submit: "Network error." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors] || errors.submit) {
      setErrors(prev => {
        // Fix: Use 'updatedErrors' instead of reserved keyword 'new'
        const updatedErrors = { ...prev };
        delete updatedErrors[name as keyof FormErrors];
        delete updatedErrors.submit;
        return updatedErrors;
      });
    }
  };

  const getHeadingColor = () => theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-900 dark:text-white';
  const inputBaseClasses = `w-full px-4 py-3 rounded-xl border focus:outline-none transition-all duration-300 ease-out focus:ring-2 focus:scale-[1.01] focus:shadow-lg will-change-transform`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-left mb-16">
        <h1 className={`text-4xl font-bold mb-4 ${getHeadingColor()}`}>Connect with me</h1>
        <p className="opacity-60 max-w-2xl">I'm always open to discussing signals, circuits, and systems.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        {/* Left: Contact Form */}
        <div className="lg:col-span-3 space-y-12">
          <div className={`p-8 md:p-12 rounded-3xl border transition-all duration-500 ${
              theme === Theme.CYBER 
                ? 'border-cyan-500/30 bg-black shadow-[0_0_30px_rgba(6,182,212,0.1)]' 
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl'
          }`}>
            <h2 className={`text-2xl font-bold mb-8 ${getHeadingColor()}`}>Send a Message</h2>
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              {errors.submit && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-500 text-sm animate-in fade-in duration-300">
                  {errors.submit}
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2 text-left">
                  <label className={`text-sm font-medium opacity-70 ml-1 ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Name</label>
                  <input name="name" value={formData.name} onChange={handleChange} type="text" className={`${inputBaseClasses} ${errors.name ? 'border-red-500 ring-red-500/20' : (theme === Theme.CYBER ? 'bg-slate-900 border-cyan-500/30 text-cyan-400 focus:ring-cyan-500/50' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700')}`} placeholder="John Doe" />
                  {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                </div>
                <div className="space-y-2 text-left">
                  <label className={`text-sm font-medium opacity-70 ml-1 ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Email</label>
                  <input name="email" value={formData.email} onChange={handleChange} type="email" className={`${inputBaseClasses} ${errors.email ? 'border-red-500 ring-red-500/20' : (theme === Theme.CYBER ? 'bg-slate-900 border-cyan-500/30 text-cyan-400 focus:ring-cyan-500/50' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700')}`} placeholder="john@example.com" />
                  {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                </div>
              </div>
              
              <div className="space-y-2 text-left">
                <label className={`text-sm font-medium opacity-70 ml-1 ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Subject</label>
                <select name="subject" value={formData.subject} onChange={handleChange} className={`${inputBaseClasses} ${theme === Theme.CYBER ? 'bg-slate-900 border-cyan-500/30 text-cyan-400' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
                  <option>Related to Internship</option>
                  <option>Project Collaboration</option>
                  <option>Research Discussion</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2 text-left">
                <label className={`text-sm font-medium opacity-70 ml-1 ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows={6} className={`${inputBaseClasses} resize-none ${errors.message ? 'border-red-500 ring-red-500/20' : (theme === Theme.CYBER ? 'bg-slate-900 border-cyan-500/30 text-cyan-400 focus:ring-cyan-500/50' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700')}`} placeholder="How can I help you?"></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
              </div>

              <div className="min-h-[24px]">
                {isSuccess && (
                  <p className={`${theme === Theme.CYBER ? 'text-cyan-400' : 'text-emerald-500'} text-sm font-medium flex items-center gap-2 animate-in slide-in-from-left duration-300`}>
                    Signal received. I will reach out shortly.
                  </p>
                )}
              </div>

              <button type="submit" disabled={isSubmitting} className={`w-full py-4 rounded-xl font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${theme === Theme.CYBER ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.5)]' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                {isSubmitting ? "Transmitting..." : "Send Message"}
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className={`p-6 rounded-2xl border ${theme === Theme.CYBER ? 'border-cyan-500/20 bg-cyan-950/10' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50'}`}>
              <p className={`font-bold text-lg mb-1 ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Email</p>
              <p className="text-sm opacity-70">uditrajghanta2006@gmail.com</p>
            </div>
            <div className={`p-6 rounded-2xl border ${theme === Theme.CYBER ? 'border-cyan-500/20 bg-cyan-950/10' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50'}`}>
              <p className={`font-bold text-lg mb-1 ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Location</p>
              <p className="text-sm opacity-70">Virar, MH, IN</p>
            </div>
          </div>
        </div>

        {/* Right: The "Cool" Monitor Window */}
        <div className="lg:col-span-2">
          <SystemMonitor theme={theme} />
        </div>
      </div>
    </div>
  );
};

export default Contact;
