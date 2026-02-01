
import React from 'react';

interface StompboxProps {
  name: string;
  type: string;
  color?: string;
  isActive?: boolean;
  onClick?: () => void;
  settings?: { [key: string]: string | number };
}

const Stompbox: React.FC<StompboxProps> = ({ 
  name, 
  type, 
  color = '#e67e22', 
  isActive = false, 
  onClick,
  settings 
}) => {
  return (
    <div 
      onClick={onClick}
      className={`
        relative w-36 h-56 rounded-2xl border-2 p-4 flex flex-col items-center cursor-pointer transition-all duration-500 group
        ${isActive ? 'border-red-600 shadow-[0_0_40px_rgba(255,59,48,0.3)]' : 'border-white/5 grayscale opacity-60 hover:opacity-100 hover:grayscale-0'}
      `}
      style={{ backgroundColor: color }}
    >
      {/* Decorative metal texture overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/30 pointer-events-none rounded-2xl"></div>
      
      {/* Brand/Type Label */}
      <div className="w-full text-center py-1.5 bg-black/60 rounded-lg mb-6 border border-white/10">
        <span className="text-[10px] font-black uppercase tracking-widest text-white/80">{type}</span>
      </div>

      {/* Control Dials (Simulated knobs) */}
      <div className="flex flex-wrap justify-center gap-4 mb-6 relative z-10">
        {[1, 2, 3].map(i => (
          <div key={i} className="w-8 h-8 rounded-full bg-zinc-900 border-2 border-white/20 relative shadow-lg">
             <div className="absolute top-1 left-1/2 -translate-x-1/2 w-[2px] h-2 bg-red-600 rounded-full shadow-[0_0_5px_#ff3b30]"></div>
          </div>
        ))}
      </div>

      {/* Name plate */}
      <h4 className="text-[12px] font-black uppercase tracking-[0.2em] text-white text-center mb-auto relative z-10 drop-shadow-md">{name}</h4>

      {/* Settings Textbox if available */}
      {settings && (
        <div className="w-full bg-black/40 rounded-lg p-2 mb-4 h-10 overflow-hidden relative z-10">
           <p className="text-[8px] font-mono text-zinc-300 leading-tight">
             {Object.entries(settings).map(([k, v]) => `${k}:${v}`).join(' ')}
           </p>
        </div>
      )}

      {/* The Actual Foot Switch */}
      <div className="relative flex flex-col items-center">
        {/* Active LED */}
        <div className={`w-2.5 h-2.5 rounded-full mb-3 transition-all duration-500 shadow-xl ${isActive ? 'bg-red-500 shadow-[0_0_15px_#ff3b30]' : 'bg-red-900/40'}`}></div>
        
        {/* Metal Switch */}
        <div className="w-10 h-10 rounded-full bg-zinc-400 border-4 border-zinc-600 shadow-[0_4px_10px_rgba(0,0,0,0.5)] flex items-center justify-center">
           <div className="w-6 h-6 rounded-full bg-zinc-300 border border-white/20"></div>
        </div>
      </div>
    </div>
  );
};

export default Stompbox;
