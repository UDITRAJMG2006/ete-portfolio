import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../App';
import { Theme } from '../types';

const ResistorCalculator: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [bands, setBands] = useState<string[]>(['brown', 'black', 'red', 'gold']);
  
  const colors: Record<string, { val: number; mult: number; tol?: string; hex: string; text: string }> = {
    black: { val: 0, mult: 1, hex: '#000000', text: 'white' },
    brown: { val: 1, mult: 10, tol: '±1%', hex: '#8B4513', text: 'white' },
    red: { val: 2, mult: 100, tol: '±2%', hex: '#FF0000', text: 'white' },
    orange: { val: 3, mult: 1000, hex: '#FFA500', text: 'black' },
    yellow: { val: 4, mult: 10000, hex: '#FFFF00', text: 'black' },
    green: { val: 5, mult: 100000, tol: '±0.5%', hex: '#008000', text: 'white' },
    blue: { val: 6, mult: 1000000, tol: '±0.25%', hex: '#0000FF', text: 'white' },
    violet: { val: 7, mult: 10000000, tol: '±0.1%', hex: '#EE82EE', text: 'black' },
    grey: { val: 8, mult: 100000000, tol: '±0.05%', hex: '#808080', text: 'white' },
    white: { val: 9, mult: 1000000000, hex: '#FFFFFF', text: 'black' },
    gold: { val: -1, mult: 0.1, tol: '±5%', hex: '#FFD700', text: 'black' },
    silver: { val: -1, mult: 0.01, tol: '±10%', hex: '#C0C0C0', text: 'black' },
  };

  const calculateResistance = () => {
    const v1 = colors[bands[0]].val;
    const v2 = colors[bands[1]].val;
    const mult = colors[bands[2]].mult;
    const tol = colors[bands[3]].tol || '±20%';
    
    const value = (v1 * 10 + v2) * mult;
    let display = value >= 1000000 ? `${(value / 1000000).toFixed(1)} MΩ` : value >= 1000 ? `${(value / 1000).toFixed(1)} kΩ` : `${value} Ω`;
    return `${display} ${tol}`;
  };

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Resistor Color Code</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">4-Band Standard</span>
      </div>

      <div className="flex justify-center items-center h-24 relative">
        <div className="absolute w-full h-1 bg-slate-400 dark:bg-slate-700 z-0"></div>
        <div className="relative w-48 h-10 bg-[#e0c090] rounded-full border-2 border-black/10 flex items-center justify-around px-4 z-10 shadow-inner">
          {bands.map((b, i) => (
            <div 
              key={i} 
              className="w-3 h-full shadow-md transition-all duration-300"
              style={{ backgroundColor: colors[b].hex }}
            ></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {bands.map((b, i) => (
          <select 
            key={i}
            value={b}
            onChange={(e) => {
              const newBands = [...bands];
              newBands[i] = e.target.value;
              setBands(newBands);
            }}
            className={`text-[9px] font-bold p-1 rounded border focus:outline-none ${
              theme === Theme.CYBER ? 'bg-slate-900 border-cyan-500/30 text-cyan-400' : 'bg-slate-50 dark:bg-slate-800'
            }`}
          >
            {Object.keys(colors).map(c => {
               if (i === 2 && (c === 'gold' || c === 'silver')) return null; // Simplified 4-band logic
               if (i === 3 && colors[c].tol === undefined) return null;
               return <option key={c} value={c}>{c.toUpperCase()}</option>
            })}
          </select>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-current/5 border border-current/10 text-center">
        <span className="text-[10px] font-bold opacity-40 uppercase block mb-1">Calculated Resistance</span>
        <span className={`text-2xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600 dark:text-blue-400'}`}>
          {calculateResistance()}
        </span>
      </div>
    </div>
  );
};

const LogicGate: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [gate, setGate] = useState<'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR'>('AND');

  const calculateOutput = () => {
    switch(gate) {
      case 'AND': return a && b;
      case 'OR': return a || b;
      case 'NAND': return !(a && b);
      case 'NOR': return !(a || b);
      case 'XOR': return a !== b;
      default: return false;
    }
  };

  const output = calculateOutput();
  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Logic Gate Simulator</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Digital Electronics</span>
      </div>

      <div className="flex items-center justify-around py-8">
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => setA(!a)}
            className={`w-10 h-10 rounded-full font-mono font-bold transition-all border-2 ${
              a ? (theme === Theme.CYBER ? 'bg-cyan-500 border-cyan-400 text-black' : 'bg-blue-600 border-blue-400 text-white') : 'bg-transparent border-current opacity-30'
            }`}
          >
            {a ? '1' : '0'}
          </button>
          <button 
            onClick={() => setB(!b)}
            className={`w-10 h-10 rounded-full font-mono font-bold transition-all border-2 ${
              b ? (theme === Theme.CYBER ? 'bg-cyan-500 border-cyan-400 text-black' : 'bg-blue-600 border-blue-400 text-white') : 'bg-transparent border-current opacity-30'
            }`}
          >
            {b ? '1' : '0'}
          </button>
        </div>

        <div className="flex flex-col items-center">
            <select 
              value={gate}
              onChange={(e) => setGate(e.target.value as any)}
              className={`px-3 py-1 rounded-lg font-black text-sm border focus:outline-none mb-2 ${
                theme === Theme.CYBER ? 'bg-slate-900 border-cyan-500/30 text-cyan-400' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              <option>AND</option>
              <option>OR</option>
              <option>NAND</option>
              <option>NOR</option>
              <option>XOR</option>
            </select>
            <div className={`w-20 h-12 flex items-center justify-center border-2 rounded-xl transition-all ${
              output ? (theme === Theme.CYBER ? 'border-cyan-500 text-cyan-500' : 'border-blue-600 text-blue-600') : 'border-current opacity-20'
            }`}>
               <span className="text-xs font-bold">{gate}</span>
            </div>
        </div>

        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-mono font-black text-xl border-4 transition-all shadow-lg ${
          output 
            ? (theme === Theme.CYBER ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-cyan-500/20' : 'bg-blue-600/10 border-blue-600 text-blue-600 shadow-blue-600/20') 
            : 'bg-transparent border-current opacity-10'
        }`}>
          {output ? '1' : '0'}
        </div>
      </div>

      <div className="flex justify-between items-center opacity-40 text-[9px] font-mono italic">
        <span>INPUTS: A, B</span>
        <span>GATE: {gate}</span>
        <span>OUT: {output ? 'HIGH' : 'LOW'}</span>
      </div>
    </div>
  );
};

const NumeralSystemConverter: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [val, setVal] = useState<number>(42);

  const handleUpdate = (input: string, base: number) => {
    let clean = input.toLowerCase().trim();
    if (base === 16) clean = clean.replace(/^0x/, '');
    if (base === 2) clean = clean.replace(/^0b/, '');
    if (base === 8) clean = clean.replace(/^0o/, '');

    if (clean === '') {
      setVal(0);
      return;
    }

    const parsed = parseInt(clean, base);
    if (!isNaN(parsed)) {
      setVal(parsed);
    }
  };

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';
  const inputClass = `w-full px-4 py-2 rounded-xl border font-mono focus:outline-none transition-all text-sm ${
    theme === Theme.CYBER ? 'bg-transparent border-cyan-500/30 text-cyan-400 focus:border-cyan-400' : 'bg-transparent border-current/10 focus:border-blue-500'
  }`;

  const systems = [
    { label: 'Decimal', base: 10, placeholder: 'e.g. 255' },
    { label: 'Binary', base: 2, placeholder: 'e.g. 101010' },
    { label: 'Hexadecimal', base: 16, placeholder: 'e.g. 2A' },
    { label: 'Octal', base: 8, placeholder: 'e.g. 52' },
  ];

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Numeral Converter</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Cross-Base Logic</span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {systems.map((sys) => (
          <div key={sys.base} className="space-y-1 text-left">
            <div className="flex justify-between items-center px-1">
              <label className="text-[9px] font-bold opacity-50 uppercase tracking-tighter">{sys.label}</label>
              <span className="text-[8px] font-mono opacity-30">BASE {sys.base}</span>
            </div>
            <input 
              type="text"
              value={val.toString(sys.base).toUpperCase()}
              onChange={(e) => handleUpdate(e.target.value, sys.base)}
              placeholder={sys.placeholder}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div className="pt-2 flex justify-between items-center opacity-40 text-[8px] font-mono italic uppercase tracking-widest">
        <span>RAW_VAL: {val}</span>
        <span>STATUS: READY</span>
      </div>
    </div>
  );
};

const DataUnitConverter: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [val, setVal] = useState<number>(1);
  const [unit, setUnit] = useState<'B' | 'KB' | 'MB' | 'GB' | 'TB' | 'PB'>('GB');

  const conversions = {
    B: 1,
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
    TB: 1024 ** 4,
    PB: 1024 ** 5,
  };

  const bytes = val * conversions[unit];

  const format = (v: number) => {
    if (v === 0) return '0';
    if (v < 1 && v > 0) return v.toExponential(2);
    return v.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';
  const inputClass = `w-full px-4 py-2 rounded-xl border font-mono focus:outline-none transition-all text-sm ${
    theme === Theme.CYBER ? 'bg-transparent border-cyan-500/30 text-cyan-400 focus:border-cyan-400' : 'bg-transparent border-current/10 focus:border-blue-500'
  }`;

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Data Unit Analyst</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Storage Conversion</span>
      </div>

      <div className="flex gap-2 items-end">
        <div className="flex-grow space-y-1 text-left">
          <label className="text-[9px] font-bold opacity-50 uppercase">Input Value</label>
          <input 
            type="number"
            value={val}
            onChange={(e) => setVal(parseFloat(e.target.value) || 0)}
            className={inputClass}
          />
        </div>
        <select 
          value={unit}
          onChange={(e) => setUnit(e.target.value as any)}
          className={`px-4 py-2 rounded-xl border font-bold text-xs focus:outline-none mb-[1px] ${
            theme === Theme.CYBER ? 'bg-slate-900 border-cyan-500/30 text-cyan-400' : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          <option>B</option>
          <option>KB</option>
          <option>MB</option>
          <option>GB</option>
          <option>TB</option>
          <option>PB</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {Object.keys(conversions).map((u) => (
          <div key={u} className="p-3 rounded-xl bg-current/5 border border-current/10 flex flex-col items-start">
            <span className="text-[8px] font-bold opacity-40 uppercase">{u}</span>
            <span className={`text-sm font-mono font-bold truncate w-full ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600 dark:text-blue-400'}`}>
              {format(bytes / conversions[u as keyof typeof conversions])}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CapacitorCodeCalc: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [code, setCode] = useState('104');
  
  const calculateCapacitance = () => {
    if (code.length !== 3) return 'Invalid Code';
    const d1 = parseInt(code[0]);
    const d2 = parseInt(code[1]);
    const d3 = parseInt(code[2]);
    if (isNaN(d1) || isNaN(d2) || isNaN(d3)) return 'Invalid';
    
    const pF = (d1 * 10 + d2) * Math.pow(10, d3);
    if (pF >= 1000000) return `${(pF / 1000000).toFixed(2)} μF`;
    if (pF >= 1000) return `${(pF / 1000).toFixed(2)} nF`;
    return `${pF} pF`;
  };

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Capacitor Decoder</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">SMD/Ceramic Code</span>
      </div>

      <div className="space-y-4">
        <div className="space-y-1 text-left">
          <label className="text-[9px] font-bold opacity-50 uppercase">3-Digit Code</label>
          <input 
            maxLength={3}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            className={`w-full px-4 py-3 text-center text-3xl font-black rounded-xl border focus:outline-none tracking-[0.5em] ${
              theme === Theme.CYBER ? 'bg-transparent border-cyan-500/30 text-cyan-400' : 'bg-transparent border-current/10'
            }`}
          />
        </div>

        <div className="p-4 rounded-2xl bg-current/5 border border-current/10 text-center">
          <span className="text-[10px] font-bold opacity-40 uppercase block mb-1">Decoded Value</span>
          <span className={`text-2xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
            {calculateCapacitance()}
          </span>
        </div>
      </div>
    </div>
  );
};

const ReactanceCalculator: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [f, setF] = useState(1000);
  const [l, setL] = useState(10); // mH
  const [c, setC] = useState(10); // uF

  const xl = 2 * Math.PI * f * (l / 1000);
  const xc = 1 / (2 * Math.PI * f * (c / 1000000));

  const format = (v: number) => v > 1000 ? `${(v/1000).toFixed(2)} kΩ` : `${v.toFixed(2)} Ω`;
  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Reactance Analyst</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">AC Circuit Logic</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="space-y-1 text-left">
          <label className="text-[8px] font-bold opacity-40 uppercase">Freq (Hz)</label>
          <input type="number" value={f} onChange={(e) => setF(parseFloat(e.target.value) || 1)} className="w-full bg-transparent border-b border-current/20 font-mono text-xs focus:outline-none" />
        </div>
        <div className="space-y-1 text-left">
          <label className="text-[8px] font-bold opacity-40 uppercase">Ind (mH)</label>
          <input type="number" value={l} onChange={(e) => setL(parseFloat(e.target.value) || 0)} className="w-full bg-transparent border-b border-current/20 font-mono text-xs focus:outline-none" />
        </div>
        <div className="space-y-1 text-left">
          <label className="text-[8px] font-bold opacity-40 uppercase">Cap (μF)</label>
          <input type="number" value={c} onChange={(e) => setC(parseFloat(e.target.value) || 0.001)} className="w-full bg-transparent border-b border-current/20 font-mono text-xs focus:outline-none" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-current/5 border border-current/10 flex flex-col items-center">
          <span className="text-[8px] font-bold opacity-30 uppercase">Inductive (XL)</span>
          <span className={`text-sm font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
            {format(xl)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-current/5 border border-current/10 flex flex-col items-center">
          <span className="text-[8px] font-bold opacity-30 uppercase">Capacitive (XC)</span>
          <span className={`text-sm font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
            {format(xc)}
          </span>
        </div>
      </div>
    </div>
  );
};

const Matrix2x2Solver: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [matrix, setMatrix] = useState({ a: 2, b: 1, e: 10, c: 1, d: -1, f: 2 });
  
  const det = matrix.a * matrix.d - matrix.b * matrix.c;
  const x = (matrix.e * matrix.d - matrix.b * matrix.f) / det;
  const y = (matrix.a * matrix.f - matrix.e * matrix.c) / det;

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>2x2 Equation Solver</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Mesh/Nodal Analysis</span>
      </div>

      <div className="space-y-3 font-mono text-[10px]">
        <div className="flex items-center gap-2">
           <input type="number" value={matrix.a} onChange={(e) => setMatrix({...matrix, a: parseFloat(e.target.value)||0})} className="w-10 bg-current/5 border-b focus:outline-none text-center" />
           <span>x +</span>
           <input type="number" value={matrix.b} onChange={(e) => setMatrix({...matrix, b: parseFloat(e.target.value)||0})} className="w-10 bg-current/5 border-b focus:outline-none text-center" />
           <span>y =</span>
           <input type="number" value={matrix.e} onChange={(e) => setMatrix({...matrix, e: parseFloat(e.target.value)||0})} className="w-10 bg-current/5 border-b focus:outline-none text-center" />
        </div>
        <div className="flex items-center gap-2">
           <input type="number" value={matrix.c} onChange={(e) => setMatrix({...matrix, c: parseFloat(e.target.value)||0})} className="w-10 bg-current/5 border-b focus:outline-none text-center" />
           <span>x +</span>
           <input type="number" value={matrix.d} onChange={(e) => setMatrix({...matrix, d: parseFloat(e.target.value)||0})} className="w-10 bg-current/5 border-b focus:outline-none text-center" />
           <span>y =</span>
           <input type="number" value={matrix.f} onChange={(e) => setMatrix({...matrix, f: parseFloat(e.target.value)||0})} className="w-10 bg-current/5 border-b focus:outline-none text-center" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-current/5 border border-current/10 text-center">
          <span className="text-[8px] font-bold opacity-30 uppercase block">x =</span>
          <span className={`text-lg font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>{det !== 0 ? x.toFixed(2) : 'Inf'}</span>
        </div>
        <div className="p-3 rounded-xl bg-current/5 border border-current/10 text-center">
          <span className="text-[8px] font-bold opacity-30 uppercase block">y =</span>
          <span className={`text-lg font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>{det !== 0 ? y.toFixed(2) : 'Inf'}</span>
        </div>
      </div>
    </div>
  );
};

const UnitPrefixConverter: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [val, setVal] = useState(1);
  const [prefix, setPrefix] = useState<number>(-6); // micro default

  const prefixes: Record<string, number> = {
    pico: -12, nano: -9, micro: -6, milli: -3, unit: 0, kilo: 3, mega: 6, giga: 9, tera: 12
  };

  const baseVal = val * Math.pow(10, prefix);

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Prefix Scaler</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Engineering Notation</span>
      </div>

      <div className="flex gap-2">
        <input 
          type="number" 
          value={val} 
          onChange={(e) => setVal(parseFloat(e.target.value)||0)}
          className={`flex-grow px-3 py-2 rounded-xl border font-mono text-sm focus:outline-none ${theme === Theme.CYBER ? 'bg-transparent border-cyan-500/30' : 'bg-transparent border-current/10'}`}
        />
        <select 
          value={prefix} 
          onChange={(e) => setPrefix(parseInt(e.target.value))}
          className={`px-2 py-2 rounded-xl border text-xs font-bold focus:outline-none ${theme === Theme.CYBER ? 'bg-slate-900' : 'bg-slate-100'}`}
        >
          {Object.entries(prefixes).map(([name, exp]) => <option key={name} value={exp}>{name}</option>)}
        </select>
      </div>

      <div className="space-y-2">
         <div className="flex justify-between text-[10px] opacity-60 font-mono">
            <span>Base Value:</span>
            <span>{baseVal.toExponential(4)}</span>
         </div>
         <div className="h-px bg-current opacity-10"></div>
         <div className="grid grid-cols-2 gap-2">
            {['nano', 'micro', 'milli', 'kilo'].map(p => (
              <div key={p} className="text-[9px] flex justify-between px-1 opacity-70">
                <span className="capitalize">{p}:</span>
                <span className="font-mono">{(baseVal / Math.pow(10, prefixes[p])).toFixed(4)}</span>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

const ScientificConstants: React.FC<{ theme: Theme }> = ({ theme }) => {
  const constants = [
    { name: 'Speed of Light (c)', val: '2.9979e8', unit: 'm/s' },
    { name: 'Planck Const (h)', val: '6.6261e-34', unit: 'J⋅s' },
    { name: 'Electron Charge (e)', val: '1.6022e-19', unit: 'C' },
    { name: 'Permittivity (ε0)', val: '8.8542e-12', unit: 'F/m' },
    { name: 'Permeability (μ0)', val: '1.2566e-6', unit: 'H/m' },
    { name: 'Boltzmann (k)', val: '1.3806e-23', unit: 'J/K' },
  ];

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Physics Reference</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Global Constants</span>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {constants.map(c => (
          <div key={c.name} className="flex justify-between items-center py-2 border-b border-current/5 last:border-0">
             <span className="text-[9px] font-bold opacity-60">{c.name}</span>
             <div className="text-right">
                <span className={`text-[10px] font-mono font-bold block ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>{c.val}</span>
                <span className="text-[8px] opacity-40 uppercase">{c.unit}</span>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const VoltageDivider: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [vin, setVin] = useState(5);
  const [r1, setR1] = useState(1000);
  const [r2, setR2] = useState(1000);

  const vout = vin * (r2 / (r1 + r2));

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';
  const inputClass = `w-full px-3 py-1.5 rounded-lg border font-mono focus:outline-none text-xs transition-all ${
    theme === Theme.CYBER ? 'bg-transparent border-cyan-500/30 text-cyan-400 focus:border-cyan-400' : 'bg-transparent border-current/10'
  }`;

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Voltage Divider</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Analog Electronics</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1 text-left">
          <label className="text-[8px] font-bold opacity-50 uppercase">Vin (V)</label>
          <input type="number" value={vin} onChange={(e) => setVin(parseFloat(e.target.value) || 0)} className={inputClass} />
        </div>
        <div className="space-y-1 text-left">
          <label className="text-[8px] font-bold opacity-50 uppercase">R1 (Ω)</label>
          <input type="number" value={r1} onChange={(e) => setR1(parseFloat(e.target.value) || 0)} className={inputClass} />
        </div>
        <div className="space-y-1 text-left">
          <label className="text-[8px] font-bold opacity-50 uppercase">R2 (Ω)</label>
          <input type="number" value={r2} onChange={(e) => setR2(parseFloat(e.target.value) || 0)} className={inputClass} />
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-current/5 border border-current/10 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 opacity-20 bg-gradient-to-r from-transparent via-current to-transparent"></div>
        <span className="text-[10px] font-bold opacity-40 uppercase block mb-1">Output Voltage (Vout)</span>
        <span className={`text-3xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
          {vout.toFixed(3)}V
        </span>
      </div>
    </div>
  );
};

const LedResistorCalc: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [vsrc, setVsrc] = useState(5);
  const [vled, setVled] = useState(2);
  const [iled, setIled] = useState(20);

  const resistor = (vsrc - vled) / (iled / 1000);
  const power = (vsrc - vled) * (iled / 1000);

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>LED Series Resistor</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Circuit Design</span>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
           <div className="space-y-1 text-left">
             <label className="text-[8px] font-bold opacity-40 uppercase">V Source</label>
             <input type="number" value={vsrc} onChange={(e) => setVsrc(parseFloat(e.target.value) || 0)} className="w-full bg-transparent border-b border-current/20 font-mono text-sm focus:outline-none focus:border-current" />
           </div>
           <div className="space-y-1 text-left">
             <label className="text-[8px] font-bold opacity-40 uppercase">V LED</label>
             <input type="number" value={vled} onChange={(e) => setVled(parseFloat(e.target.value) || 0)} className="w-full bg-transparent border-b border-current/20 font-mono text-sm focus:outline-none focus:border-current" />
           </div>
           <div className="space-y-1 text-left">
             <label className="text-[8px] font-bold opacity-40 uppercase">I LED (mA)</label>
             <input type="number" value={iled} onChange={(e) => setIled(parseFloat(e.target.value) || 0)} className="w-full bg-transparent border-b border-current/20 font-mono text-sm focus:outline-none focus:border-current" />
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-current/5 border border-current/10 flex flex-col items-center">
             <span className="text-[8px] font-bold opacity-30 uppercase">Resistor Value</span>
             <span className={`text-xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
                {resistor > 0 ? resistor.toFixed(1) : '0'} Ω
             </span>
          </div>
          <div className="p-4 rounded-xl bg-current/5 border border-current/10 flex flex-col items-center">
             <span className="text-[8px] font-bold opacity-30 uppercase">Dissipation</span>
             <span className={`text-xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
                {power > 0 ? (power * 1000).toFixed(1) : '0'} mW
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const DbRatioConverter: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [val, setVal] = useState(1);
  const [isPower, setIsPower] = useState(true);

  const db = isPower ? 10 * Math.log10(val) : 20 * Math.log10(val);

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>dB Ratio Analyst</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Signal Metrics</span>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2 p-1 rounded-xl bg-current/5 border border-current/10">
          <button 
            onClick={() => setIsPower(true)} 
            className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${isPower ? (theme === Theme.CYBER ? 'bg-cyan-500 text-black' : 'bg-blue-600 text-white') : 'opacity-40 hover:opacity-100'}`}
          >Power</button>
          <button 
            onClick={() => setIsPower(false)} 
            className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${!isPower ? (theme === Theme.CYBER ? 'bg-cyan-500 text-black' : 'bg-blue-600 text-white') : 'opacity-40 hover:opacity-100'}`}
          >Voltage</button>
        </div>

        <div className="space-y-1 text-left">
          <label className="text-[8px] font-bold opacity-50 uppercase">Ratio (P1/P2 or V1/V2)</label>
          <input 
            type="number" 
            value={val} 
            onChange={(e) => setVal(parseFloat(e.target.value) || 0.001)} 
            className={`w-full px-4 py-2 rounded-xl border font-mono focus:outline-none transition-all ${
              theme === Theme.CYBER ? 'bg-transparent border-cyan-500/30 text-cyan-400 focus:border-cyan-400' : 'bg-transparent border-current/10'
            }`}
          />
        </div>

        <div className="p-4 rounded-2xl bg-current/5 border border-current/10 text-center">
          <span className="text-[10px] font-bold opacity-40 uppercase block mb-1">Gain / Loss</span>
          <span className={`text-2xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
            {db.toFixed(2)} dB
          </span>
        </div>
      </div>
    </div>
  );
};

const Timer555: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [r1, setR1] = useState(1000);
  const [r2, setR2] = useState(1000);
  const [c, setC] = useState(10); // in uF

  const f = 1.44 / (((r1 + 2 * r2) * c) / 1000000);
  const duty = (r1 + r2) / (r1 + 2 * r2) * 100;

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>555 Timer Astable</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Clock Generation</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
         <div className="space-y-1 text-left">
           <label className="text-[8px] font-bold opacity-40 uppercase">R1 (Ω)</label>
           <input type="number" value={r1} onChange={(e) => setR1(parseFloat(e.target.value) || 1)} className="w-full bg-transparent border-b border-current/20 font-mono text-xs focus:outline-none" />
         </div>
         <div className="space-y-1 text-left">
           <label className="text-[8px] font-bold opacity-40 uppercase">R2 (Ω)</label>
           <input type="number" value={r2} onChange={(e) => setR2(parseFloat(e.target.value) || 1)} className="w-full bg-transparent border-b border-current/20 font-mono text-xs focus:outline-none" />
         </div>
         <div className="space-y-1 text-left">
           <label className="text-[8px] font-bold opacity-40 uppercase">C (μF)</label>
           <input type="number" value={c} onChange={(e) => setC(parseFloat(e.target.value) || 0.1)} className="w-full bg-transparent border-b border-current/20 font-mono text-xs focus:outline-none" />
         </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
         <div className="p-3 rounded-xl bg-current/5 border border-current/10 flex flex-col items-center">
            <span className="text-[8px] font-bold opacity-30 uppercase">Frequency</span>
            <span className={`text-sm font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
               {f > 1000 ? `${(f/1000).toFixed(2)} kHz` : `${f.toFixed(2)} Hz`}
            </span>
         </div>
         <div className="p-3 rounded-xl bg-current/5 border border-current/10 flex flex-col items-center">
            <span className="text-[8px] font-bold opacity-30 uppercase">Duty Cycle</span>
            <span className={`text-sm font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
               {duty.toFixed(1)}%
            </span>
         </div>
      </div>
    </div>
  );
};

const ShannonCapacity: React.FC<{ theme: Theme }> = ({ theme }) => {
  const [b, setB] = useState(10); // MHz
  const [snr, setSnr] = useState(20); // dB

  const snrLinear = Math.pow(10, snr / 10);
  const capacity = b * Math.log2(1 + snrLinear);

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Channel Capacity</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Telecommunications</span>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-1 text-left">
             <label className="text-[8px] font-bold opacity-50 uppercase tracking-widest">Bandwidth (MHz)</label>
             <input type="number" value={b} onChange={(e) => setB(parseFloat(e.target.value) || 0.1)} className="w-full bg-current/5 px-3 py-2 rounded-xl border border-current/10 focus:outline-none font-mono text-sm" />
           </div>
           <div className="space-y-1 text-left">
             <label className="text-[8px] font-bold opacity-50 uppercase tracking-widest">SNR (dB)</label>
             <input type="number" value={snr} onChange={(e) => setSnr(parseFloat(e.target.value) || 0)} className="w-full bg-current/5 px-3 py-2 rounded-xl border border-current/10 focus:outline-none font-mono text-sm" />
           </div>
        </div>

        <div className="p-4 rounded-2xl bg-current/5 border border-current/10 text-center relative">
          <div className={`absolute top-0 right-0 p-1 px-2 text-[6px] font-mono opacity-20`}>C = B * log2(1 + S/N)</div>
          <span className="text-[10px] font-bold opacity-40 uppercase block mb-1">Max Bitrate</span>
          <span className={`text-2xl font-mono font-black ${theme === Theme.CYBER ? 'text-cyan-400' : 'text-blue-600'}`}>
            {capacity > 1000 ? `${(capacity/1000).toFixed(2)} Gbps` : `${capacity.toFixed(2)} Mbps`}
          </span>
        </div>
      </div>
    </div>
  );
};

const WaveformVisualizer: React.FC<{ theme: Theme }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [freq, setFreq] = useState(2);
  const [amp, setAmp] = useState(30);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = theme === Theme.CYBER ? '#06b6d4' : theme === Theme.DARK ? '#3b82f6' : '#2563eb';
      
      const midY = canvas.height / 2;
      
      for (let x = 0; x < canvas.width; x++) {
        const y = midY + Math.sin((x + offset) * (freq / 50)) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      
      ctx.stroke();
      offset += 2;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [freq, amp, theme]);

  const widgetBg = theme === Theme.CYBER ? 'bg-black/60 border-cyan-500/30' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className={`p-6 rounded-[2rem] border space-y-6 ${widgetBg}`}>
      <div className="flex justify-between items-center">
        <h3 className={`text-lg font-bold ${theme === Theme.CYBER ? 'text-cyan-400' : ''}`}>Signal Trace</h3>
        <span className="text-[10px] font-mono opacity-50 uppercase">Oscilloscope Preview</span>
      </div>

      <div className="rounded-xl overflow-hidden bg-black/40 border border-current/10">
        <canvas ref={canvasRef} width={400} height={120} className="w-full h-auto" />
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-bold opacity-50 uppercase">
            <span>Frequency</span>
            <span>{freq} Hz</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="10" 
            value={freq} 
            onChange={(e) => setFreq(parseInt(e.target.value))}
            className="w-full h-1.5 bg-current/10 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-bold opacity-50 uppercase">
            <span>Amplitude</span>
            <span>{amp} Vpp</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="50" 
            value={amp} 
            onChange={(e) => setAmp(parseInt(e.target.value))}
            className="w-full h-1.5 bg-current/10 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

const Widgets: React.FC = () => {
  const { theme } = useTheme();

  const getHeadingColor = () => {
    return theme === Theme.CYBER ? 'text-cyan-400' : 'text-slate-900 dark:text-white';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-left space-y-3">
        <h1 className={`text-4xl font-bold ${getHeadingColor()}`}>Engineering Toolbox</h1>
        <p className="opacity-60 max-w-2xl leading-relaxed">
          A collection of interactive utilities for signal analysis, component identification, and digital logic verification.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        <ResistorCalculator theme={theme} />
        <LogicGate theme={theme} />
        <NumeralSystemConverter theme={theme} />
        <CapacitorCodeCalc theme={theme} />
        <ReactanceCalculator theme={theme} />
        <WaveformVisualizer theme={theme} />
        <DataUnitConverter theme={theme} />
        <VoltageDivider theme={theme} />
        <Matrix2x2Solver theme={theme} />
        <LedResistorCalc theme={theme} />
        <UnitPrefixConverter theme={theme} />
        <DbRatioConverter theme={theme} />
        <ScientificConstants theme={theme} />
        <Timer555 theme={theme} />
        <ShannonCapacity theme={theme} />
      </div>

      <div className={`mt-16 p-8 rounded-3xl border text-center ${
        theme === Theme.CYBER ? 'border-cyan-500/20 bg-cyan-950/5' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/20'
      }`}>
        <p className={`text-xs font-mono tracking-widest opacity-40 uppercase`}>
          End of Toolbox v1.7 — New analytical models integrated
        </p>
      </div>
    </div>
  );
};

export default Widgets;