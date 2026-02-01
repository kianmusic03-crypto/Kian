
import React from 'react';

const PlansPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-40 pb-40 px-4 md:px-20 animate-[fadeIn_0.5s_ease-out]">
      <div className="max-w-7xl mx-auto text-center mb-32">
        <h1 className="hero-text text-6xl md:text-[110px] font-extrabold tracking-tighter leading-none mb-10">THE SOUND <br/> OF POWER.</h1>
        <p className="text-zinc-500 text-2xl font-medium max-w-3xl mx-auto">Subscriptions engineered for the pursuit of perfection.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[1400px] mx-auto items-center">
        {/* Beginner */}
        <div className="glass-card p-14 rounded-[60px] flex flex-col h-fit transition-all hover:scale-[1.02]">
          <h2 className="text-2xl font-black mb-2 uppercase">Beginner</h2>
          <p className="text-zinc-600 text-[10px] mb-10 uppercase tracking-[0.3em] font-black">THE BEDROOM RIG</p>
          <div className="text-5xl font-black mb-14 flex items-baseline gap-2">$2.99 <span className="text-base font-medium text-zinc-700">/mo</span></div>
          
          <ul className="space-y-6 mb-16 flex-1 text-zinc-400">
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> 20 Neural Analyses / mo</li>
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> 10 Cloud Presets</li>
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> Single Gear Profile</li>
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> Standard Amp Models</li>
          </ul>
          
          <button className="w-full py-5 border border-white/10 rounded-full font-bold text-[11px] tracking-widest uppercase hover:bg-white/5 transition-all">Start Playing</button>
        </div>

        {/* Premium */}
        <div className="glass-card p-16 rounded-[60px] border-2 border-red-600 flex flex-col transform scale-105 shadow-[0_0_80px_rgba(255,59,48,0.2)] relative z-10 transition-all hover:scale-[1.07]">
          <div className="bg-red-600 text-[9px] font-black uppercase tracking-[0.5em] text-white px-6 py-2 rounded-full absolute -top-4 left-1/2 -translate-x-1/2">MOST POPULAR</div>
          <h2 className="text-3xl font-black mb-2 uppercase">Premium</h2>
          <p className="text-zinc-400 text-[10px] mb-10 uppercase tracking-[0.3em] font-black">THE STUDIO PRO</p>
          <div className="text-6xl font-black mb-14 flex items-baseline gap-2">$4.99 <span className="text-base font-medium text-zinc-700">/mo</span></div>
          
          <ul className="space-y-7 mb-16 flex-1">
            <li className="flex gap-4 text-sm font-black"><span className="text-red-600">✓</span> 50 Neural Analyses / mo</li>
            <li className="flex gap-4 text-sm font-black"><span className="text-red-600">✓</span> 20 Cloud Presets</li>
            <li className="flex gap-4 text-sm font-black"><span className="text-red-600">✓</span> Multi-Gear Profiles</li>
            <li className="flex gap-4 text-sm font-black"><span className="text-red-600">✓</span> Advanced Boutique Models</li>
            <li className="flex gap-4 text-sm font-black"><span className="text-red-600">✓</span> Priority Neural Processing</li>
          </ul>
          
          <button className="w-full py-6 apple-button rounded-full font-bold text-xs tracking-[0.2em] uppercase">Get Started</button>
        </div>

        {/* Expert */}
        <div className="glass-card p-14 rounded-[60px] flex flex-col h-fit transition-all hover:scale-[1.02]">
          <h2 className="text-2xl font-black mb-2 uppercase">Expert</h2>
          <p className="text-zinc-600 text-[10px] mb-10 uppercase tracking-[0.3em] font-black">THE STAGE LEGEND</p>
          <div className="text-5xl font-black mb-14 flex items-baseline gap-2">$9.99 <span className="text-base font-medium text-zinc-700">/mo</span></div>
          
          <ul className="space-y-6 mb-16 flex-1 text-zinc-400">
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> Unlimited Neural Analyses</li>
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> Unlimited Presets</li>
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> Global Tone Sync</li>
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> Experimental Gear Access</li>
            <li className="flex gap-4 text-sm font-bold"><span className="text-red-600">✓</span> 24/7 Priority Tech Support</li>
          </ul>
          
          <button className="w-full py-5 border border-white/10 rounded-full font-bold text-[11px] tracking-widest uppercase hover:bg-white/5 transition-all">Go Expert</button>
        </div>
      </div>
    </div>
  );
};

export default PlansPage;
