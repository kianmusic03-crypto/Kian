
import React from 'react';

interface KnobProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Knob: React.FC<KnobProps> = ({ label, value, min = 0, max = 10, unit = '', size = 'md' }) => {
  const percentage = ((value - min) / (max - min)) * 100;
  const rotation = -135 + (percentage * 2.7); 

  const sizeClass = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16';
  const labelClass = size === 'sm' ? 'text-[9px]' : 'text-[11px]';

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative group">
        {/* Shadow Ring */}
        <div className={`${sizeClass} rounded-full bg-zinc-900 border border-white/5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8),0_1px_2px_rgba(255,255,255,0.05)] flex items-center justify-center`}>
          {/* Main Body */}
          <div 
            className="w-[85%] h-[85%] rounded-full bg-[#1c1c1e] shadow-xl relative transition-transform duration-500 ease-out flex items-center justify-center"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {/* Fine texture lines equivalent */}
            <div className="absolute inset-0 rounded-full border border-white/5 opacity-30"></div>
            
            {/* The Indicator - Sleek Slot */}
            <div className="absolute top-1 w-[2px] h-3 bg-red-600 rounded-full shadow-[0_0_8px_#ff3b30]"></div>
          </div>
        </div>
        
        {/* Digital Readout */}
        <div className="mt-3 text-center">
           <span className="text-[10px] font-bold text-zinc-300 font-mono tracking-tighter">
             {value.toFixed(1)}{unit}
           </span>
        </div>
      </div>
      
      <span className={`${labelClass} font-bold uppercase tracking-[0.2em] text-zinc-600`}>
        {label}
      </span>
    </div>
  );
};

export default Knob;
