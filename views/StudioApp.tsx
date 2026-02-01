
import React, { useState, useEffect } from 'react';
import { GearType, PickupType, OutputType, StudioState, ToneAnalysisResult } from '../types';
import { analyzeTone } from '../services/geminiService';
import Knob from '../components/Knob';
import Stompbox from '../components/Stompbox';

const StudioApp: React.FC = () => {
  const [state, setState] = useState<StudioState>({
    step: 1,
    gear: {
      body: GearType.STRAT,
      pickups: PickupType.SINGLE_COIL,
      outputType: OutputType.INTERFACE,
      outputModel: '',
      otherModelDescription: ''
    },
    ownedPedals: [],
    target: {
      url: '',
      artist: '',
      song: '',
      section: 'Riff',
      timeRange: [0, 60],
      duration: 300
    },
    analysis: null
  });

  const [expandedSection, setExpandedSection] = useState<'guitar' | 'pickup' | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [loadingStages, setLoadingStages] = useState([
    { label: "Song is being analyzed", status: 'pending' },
    { label: "Tone is being analyzed", status: 'pending' },
    { label: "User equipment is being analyzed", status: 'pending' },
    { label: "Best possible tone for the equipment is being prepared", status: 'pending' }
  ]);

  const outputOptions = {
    [OutputType.REAL_AMP]: ['Marshall JCM800', 'Fender Twin', 'Vox AC30', 'Mesa Boogie', 'Orange AD30', 'Other'],
    [OutputType.INTERFACE]: ['Neural DSP', 'AmpliTube', 'Bias FX', 'Guitar Rig', 'Logic Pro Amp Designer', 'Other'],
    [OutputType.PROCESSOR]: ['Helix', 'Kemper', 'Quad Cortex', 'Fractal Axe-FX', 'Boss GT-1000', 'Other']
  };

  const pedalOptions = [
    { name: 'Cry Baby', type: 'Wah', color: '#1a1a1a' },
    { name: 'Tube Screamer', type: 'Overdrive', color: '#1b5e20' },
    { name: 'Big Muff', type: 'Fuzz', color: '#455a64' },
    { name: 'Phase 90', type: 'Modulation', color: '#ef6c00' },
    { name: 'Rat', type: 'Distortion', color: '#212121' },
    { name: 'Hall of Fame', type: 'Reverb', color: '#283593' },
    { name: 'Boss DD-3', type: 'Delay', color: '#ffffff', textColor: 'black' },
    { name: 'Dynacomp', type: 'Compressor', color: '#b71c1c' },
  ];

  const handleNext = () => {
    if (state.step === 3) {
      runLoadingSequence();
    } else if (state.step < 5) {
      setState(s => ({ ...s, step: s.step + 1 }));
    }
  };

  const handleSearch = () => {
    if (!state.target.url) return;
    setIsSearching(true);
    // Simulate metadata extraction logic
    setTimeout(() => {
      const url = state.target.url.toLowerCase();
      setState(s => ({ 
        ...s, 
        target: { 
          ...s.target, 
          artist: url.includes('floyd') ? 'Pink Floyd' : url.includes('dc') ? 'AC/DC' : 'Unknown Artist',
          song: url.includes('floyd') ? 'Comfortably Numb' : url.includes('dc') ? 'Back in Black' : 'Unknown Track'
        } 
      }));
      setIsSearching(false);
    }, 800);
  };

  const runLoadingSequence = async () => {
    setState(s => ({ ...s, step: 4 }));
    
    for (let i = 0; i < 4; i++) {
      await new Promise(r => setTimeout(r, 1200));
      setLoadingStages(prev => {
        const next = [...prev];
        next[i].status = 'complete';
        return next;
      });
    }

    await new Promise(r => setTimeout(r, 800));
    
    try {
      const result = await analyzeTone(state);
      setState(s => ({ ...s, analysis: result, step: 5 }));
    } catch (err) {
      console.error(err);
      setState(s => ({ ...s, step: 3 }));
    }
  };

  const isStepValid = () => {
    if (state.step === 1) return state.gear.outputModel !== '';
    if (state.step === 3) return state.target.url !== '' && state.target.artist !== '';
    return true;
  };

  const ProgressIndicator = () => (
    <div className="flex justify-center mb-16">
      <div className="flex items-center gap-4 bg-white/5 p-2 rounded-full border border-white/10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 px-4 py-2 rounded-full transition-all">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${state.step >= s ? 'bg-red-600 text-white' : 'bg-white/10 text-zinc-600'}`}>
              {s}
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest ${state.step >= s ? 'text-white' : 'text-zinc-600'}`}>
              {s === 1 ? 'Configuration' : s === 2 ? 'Pedalboard' : 'Target'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-40 px-4 md:px-20 max-w-[1400px] mx-auto animate-fadeIn">
      {state.step <= 3 && <ProgressIndicator />}
      
      {/* PAGE 1: GUITAR & OUTPUT SELECTION */}
      {state.step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="space-y-6">
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-10">Instrument Setup</h2>
            
            {/* Guitar Body Accordion */}
            <div className="glass-card rounded-[30px] overflow-hidden border border-white/10">
              <button 
                onClick={() => setExpandedSection(expandedSection === 'guitar' ? null : 'guitar')}
                className="w-full p-6 flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 block mb-1">Guitar Type</label>
                  <span className="text-lg font-bold">{state.gear.body}</span>
                </div>
                <svg className={`w-5 h-5 transition-transform ${expandedSection === 'guitar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
              </button>
              {expandedSection === 'guitar' && (
                <div className="p-6 grid grid-cols-2 gap-3 bg-black/20 animate-fadeIn">
                  {Object.values(GearType).map(type => (
                    <button 
                      key={type}
                      onClick={() => {
                        setState(s => ({ ...s, gear: { ...s.gear, body: type }}));
                        setExpandedSection(null);
                      }}
                      className={`p-4 rounded-xl border transition-all text-xs font-bold ${state.gear.body === type ? 'bg-white text-black border-white' : 'bg-black/40 text-zinc-400 border-white/5 hover:border-white/10'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pickup Accordion */}
            <div className="glass-card rounded-[30px] overflow-hidden border border-white/10">
              <button 
                onClick={() => setExpandedSection(expandedSection === 'pickup' ? null : 'pickup')}
                className="w-full p-6 flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 block mb-1">Pickups</label>
                  <span className="text-lg font-bold">{state.gear.pickups}</span>
                </div>
                <svg className={`w-5 h-5 transition-transform ${expandedSection === 'pickup' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
              </button>
              {expandedSection === 'pickup' && (
                <div className="p-6 grid grid-cols-2 gap-3 bg-black/20 animate-fadeIn">
                  {Object.values(PickupType).map(type => (
                    <button 
                      key={type}
                      onClick={() => {
                        setState(s => ({ ...s, gear: { ...s.gear, pickups: type }}));
                        setExpandedSection(null);
                      }}
                      className={`p-4 rounded-xl border transition-all text-xs font-bold ${state.gear.pickups === type ? 'bg-red-600 text-white border-red-600' : 'bg-black/40 text-zinc-400 border-white/5 hover:border-white/10'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-12">
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-10">Signal Chain</h2>
            <div className="space-y-8">
              <div className="flex gap-4 p-2 bg-white/5 rounded-2xl border border-white/5">
                {Object.values(OutputType).map(type => (
                  <button 
                    key={type}
                    onClick={() => setState(s => ({ ...s, gear: { ...s.gear, outputType: type, outputModel: '' }}))}
                    className={`flex-1 py-3 rounded-xl transition-all text-[9px] font-black uppercase tracking-widest ${state.gear.outputType === type ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    {type.split(' ')[0]}
                  </button>
                ))}
              </div>

              {state.gear.outputType && (
                <div className="glass-card p-10 rounded-[40px] border-white/10 shadow-2xl animate-fadeIn">
                  <div className="flex justify-between items-center mb-8">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Model Selection</label>
                    <span className="text-[9px] font-bold text-red-500 bg-red-500/10 px-3 py-1 rounded-full uppercase tracking-widest">Popular first</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {outputOptions[state.gear.outputType].map(model => (
                      <button 
                        key={model}
                        onClick={() => setState(s => ({ ...s, gear: { ...s.gear, outputModel: model }}))}
                        className={`p-4 rounded-xl border text-[11px] font-bold transition-all text-left px-6 ${state.gear.outputModel === model ? 'bg-red-600 border-red-600 text-white' : 'bg-black/40 border-white/5 hover:border-white/20 text-zinc-400'}`}
                      >
                        {model}
                      </button>
                    ))}
                  </div>
                  {state.gear.outputModel === 'Other' && (
                    <div className="mt-8 pt-8 border-t border-white/5 animate-slideUp">
                      <input 
                        type="text" 
                        placeholder="Specify your gear model..."
                        className="w-full bg-black/60 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-600 outline-none transition-all"
                        value={state.gear.otherModelDescription}
                        onChange={(e) => setState(s => ({ ...s, gear: { ...s.gear, otherModelDescription: e.target.value }}))}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PAGE 2: PEDALBOARD SELECTION */}
      {state.step === 2 && (
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black tracking-tighter uppercase mb-4">Board Assembly</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px]">Tap to mount your existing gear</p>
          </div>
          
          <div className="relative p-12 md:p-20 bg-[#121212] rounded-[60px] border-4 border-[#1a1a1a] shadow-[inset_0_4px_30px_rgba(0,0,0,0.8),0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
            {/* Grid/Board Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]"></div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 relative z-10">
              {pedalOptions.map(p => (
                <div key={p.name} className="flex justify-center">
                  <Stompbox 
                    name={p.name}
                    type={p.type}
                    color={p.color}
                    isActive={state.ownedPedals.includes(p.name)}
                    onClick={() => {
                      const next = state.ownedPedals.includes(p.name)
                        ? state.ownedPedals.filter(x => x !== p.name)
                        : [...state.ownedPedals, p.name];
                      setState(s => ({ ...s, ownedPedals: next }));
                    }}
                  />
                </div>
              ))}
            </div>
            
            {/* Board rails aesthetic */}
            <div className="absolute left-0 right-0 h-[2px] bg-white/5 top-1/4"></div>
            <div className="absolute left-0 right-0 h-[2px] bg-white/5 top-2/4"></div>
            <div className="absolute left-0 right-0 h-[2px] bg-white/5 top-3/4"></div>
          </div>
        </div>
      )}

      {/* PAGE 3: TARGET SONG INPUT */}
      {state.step === 3 && (
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black tracking-tighter uppercase mb-4">Target Analysis</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Analyze link for metadata</p>
          </div>
          <div className="glass-card p-12 rounded-[50px] space-y-12 shadow-2xl">
            <div className="relative">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-4 block">Streaming Link (YT / Spotify)</label>
              <div className="flex gap-3">
                <input 
                  type="text" 
                  placeholder="Paste URL here..."
                  className="flex-1 bg-black/60 border border-white/10 p-6 rounded-2xl text-lg font-bold focus:border-red-600 outline-none transition-all"
                  value={state.target.url}
                  onChange={(e) => setState(s => ({ ...s, target: { ...s.target, url: e.target.value }}))}
                />
                <button 
                  onClick={handleSearch}
                  disabled={!state.target.url || isSearching}
                  className={`px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${state.target.url && !isSearching ? 'bg-red-600 hover:bg-red-500 shadow-lg active:scale-95' : 'bg-white/5 text-zinc-700'}`}
                >
                  {isSearching ? '...' : 'Search'}
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 animate-fadeIn">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-2">Verified Artist</label>
                <div className={`w-full bg-black/40 border border-white/5 p-5 rounded-2xl text-sm font-bold min-h-[56px] flex items-center ${state.target.artist ? 'text-white' : 'text-zinc-700'}`}>
                  {state.target.artist || "Waiting for search..."}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-2">Verified Track</label>
                <div className={`w-full bg-black/40 border border-white/5 p-5 rounded-2xl text-sm font-bold min-h-[56px] flex items-center ${state.target.song ? 'text-white' : 'text-zinc-700'}`}>
                  {state.target.song || "Waiting for search..."}
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-6 block text-center">Focus Area</label>
              <div className="flex gap-4">
                {['Riff', 'Solo', 'Intro', 'Time'].map((sec: any) => (
                  <button 
                    key={sec}
                    onClick={() => setState(s => ({ ...s, target: { ...s.target, section: sec }}))}
                    className={`flex-1 py-4 rounded-xl border text-[11px] font-black uppercase transition-all ${state.target.section === sec ? 'bg-red-600 border-red-600 shadow-lg' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>

            {state.target.section === 'Time' && (
              <div className="animate-slideUp pt-4">
                <div className="flex justify-between items-center mb-6">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Precision Window</label>
                  <span className="text-[10px] font-mono text-red-500 font-bold">Selected: 01:20 - 02:45</span>
                </div>
                <div className="flex items-center gap-6 px-4">
                  <span className="text-[10px] font-mono text-zinc-500">00:00</span>
                  <div className="flex-1 h-1 bg-white/5 rounded-full relative">
                    <div className="absolute left-1/4 right-1/4 h-full bg-red-600/50 rounded-full"></div>
                    <div className="absolute left-1/4 -top-1.5 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-red-600 cursor-pointer"></div>
                    <div className="absolute right-1/4 -top-1.5 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-red-600 cursor-pointer"></div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">05:00</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PAGE 4: LOADING / ANALYSIS SCREEN */}
      {state.step === 4 && (
        <div className="max-w-2xl mx-auto pt-20 flex flex-col items-center">
          <div className="w-24 h-24 border-[6px] border-red-600 border-t-transparent rounded-full animate-spin mb-20 shadow-[0_0_50px_rgba(255,59,48,0.2)]"></div>
          <div className="w-full space-y-6">
            {loadingStages.map((stage, i) => (
              <div key={i} className={`flex items-center justify-between p-8 rounded-[35px] transition-all duration-700 ${stage.status === 'complete' ? 'bg-green-500/10 border border-green-500/20' : 'bg-white/5 opacity-40'}`}>
                <span className={`text-[12px] font-black uppercase tracking-widest ${stage.status === 'complete' ? 'text-green-500' : 'text-zinc-500'}`}>{stage.label}</span>
                {stage.status === 'complete' && (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="mt-16 text-zinc-600 font-black uppercase tracking-[0.6em] text-[10px] animate-pulse">Neural synthesis active</p>
        </div>
      )}

      {/* PAGE 5: RESULTS SCREEN - Kept from original logic */}
      {state.step === 5 && state.analysis && (
        <div className="animate-slideUp space-y-20 pb-40">
          <div className="text-center">
            <h4 className="text-red-600 font-black uppercase tracking-[0.5em] text-sm mb-4">{state.target.artist}</h4>
            <h1 className="text-6xl md:text-[100px] font-black tracking-tighter text-white uppercase leading-none">{state.target.song}</h1>
          </div>

          {state.analysis.missingPedals.length > 0 && (
            <div className="max-w-4xl mx-auto p-10 rounded-[50px] bg-red-600/10 border border-red-600/30 flex items-center gap-8 animate-pulse shadow-2xl">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              </div>
              <div>
                <h3 className="text-2xl font-black text-red-600 uppercase tracking-tight">Technical Deficit.</h3>
                <p className="text-base font-medium text-zinc-500 mt-1">Tone requires gear not in your current rig: <span className="text-white font-bold">{state.analysis.missingPedals.join(', ')}</span></p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 glass-card p-16 rounded-[60px] border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
                 <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2z"/></svg>
              </div>
              <div className="flex justify-between items-start mb-16 relative z-10">
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tight">{state.analysis.ampSettings.model}</h3>
                  <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Primary Audio Engine</p>
                </div>
                <div className="w-3 h-3 rounded-full bg-red-600 neon-pulse"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-16 mb-16 relative z-10">
                <Knob label="Gain" value={state.analysis.ampSettings.gain} />
                <Knob label="Bass" value={state.analysis.ampSettings.bass} />
                <Knob label="Mid" value={state.analysis.ampSettings.mid} />
                <Knob label="Treble" value={state.analysis.ampSettings.treble} />
                <Knob label="Presence" value={state.analysis.ampSettings.presence} />
                <Knob label="Reverb" value={state.analysis.ampSettings.reverb} />
              </div>
              
              <div className="p-10 bg-black/60 rounded-[40px] border border-white/10 relative z-10">
                <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.4em] mb-4">Engineer Analysis</p>
                <p className="text-lg leading-relaxed text-zinc-400 font-medium italic">"{state.analysis.ampSettings.description}"</p>
              </div>
            </div>

            <div className="lg:col-span-4 glass-card p-16 rounded-[60px] flex flex-col items-center justify-between text-center border-white/10 shadow-2xl">
              <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.5em] mb-12 block">GUITAR CALIBRATION</span>
              
              <div className="w-full space-y-10">
                <div className="p-10 bg-black/60 rounded-[40px] border border-white/10 shadow-xl">
                  <span className="text-[9px] font-black text-zinc-700 uppercase mb-4 block tracking-widest">Toggle Selector</span>
                  <p className="text-2xl font-black text-white italic tracking-tight">{state.analysis.guitarSetup.pickupPosition}</p>
                </div>
                <div className="flex gap-10 justify-center">
                   <Knob label="Volume" value={state.analysis.guitarSetup.volume} size="sm" />
                   <Knob label="Tone" value={state.analysis.guitarSetup.tone} size="sm" />
                </div>
              </div>

              <div className="mt-16 flex flex-col items-center gap-6">
                 <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center text-red-600 shadow-inner">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                 </div>
                 <p className="text-[11px] text-zinc-500 font-black uppercase tracking-[0.2em] leading-relaxed max-w-[180px]">{state.analysis.guitarSetup.explanation}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h3 className="text-xl font-black uppercase tracking-[0.6em] text-zinc-700 mb-20">Signal Roadmap</h3>
            <div className="flex flex-wrap justify-center gap-14">
              {state.analysis.pedalChain.map((p, i) => (
                <div key={i} className={`relative flex flex-col items-center gap-8 transition-all duration-1000 ${p.isActive ? 'scale-110' : 'opacity-40 grayscale blur-[2px] scale-95'}`}>
                   <Stompbox 
                     name={p.name} 
                     type={p.type} 
                     color={p.color} 
                     isActive={p.isActive}
                     settings={p.settings}
                   />
                   <div className="max-w-[160px] text-center">
                      <p className={`text-[10px] font-black uppercase tracking-[0.4em] mb-3 ${p.isActive ? 'text-red-500' : 'text-zinc-600'}`}>{p.isActive ? 'Active' : 'Bypassed'}</p>
                      <p className="text-[11px] font-bold text-zinc-500 leading-relaxed px-4">{p.reason}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto glass-card p-16 rounded-[60px] relative overflow-hidden shadow-2xl border-white/10">
             <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
                <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5z"/></svg>
             </div>
             <h3 className="text-[10px] font-black text-red-600 uppercase tracking-[0.5em] mb-10">Artist Heritage</h3>
             <p className="text-2xl font-medium leading-relaxed text-zinc-300 italic tracking-tight">"{state.analysis.artistBio}"</p>
          </div>

          <div className="flex justify-center pt-20">
             <button className="px-24 py-8 apple-button rounded-full font-black tracking-[0.5em] uppercase shadow-[0_0_60px_rgba(255,59,48,0.4)] hover:scale-105 active:scale-95 transition-all">Save Tone Preset</button>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      {state.step < 4 && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-10 bg-black/60 backdrop-blur-2xl border border-white/10 p-5 rounded-full z-50 shadow-2xl">
          {state.step > 1 && (
            <button 
              onClick={() => setState(s => ({ ...s, step: s.step - 1 }))}
              className="px-12 py-5 glass-card rounded-full text-[11px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-all active:scale-95"
            >
              Back
            </button>
          )}
          <button 
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`px-20 py-5 rounded-full font-black text-[11px] tracking-[0.3em] uppercase transition-all shadow-xl ${isStepValid() ? 'bg-white text-black hover:scale-105 active:scale-95' : 'bg-white/5 text-zinc-800 cursor-not-allowed'}`}
          >
            {state.step === 3 ? 'Start Neural Mapping' : 'Next Stage'}
          </button>
        </div>
      )}
    </div>
  );
};

export default StudioApp;
