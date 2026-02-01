
import React, { useState, useEffect } from 'react';

const TOP_SONGS = [
  { artist: "Pink Floyd", song: "Comfortably Numb", tag: "SOLO", cover: "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png" },
  { artist: "AC/DC", song: "Back in Black", tag: "RIFF", cover: "https://upload.wikimedia.org/wikipedia/commons/3/3e/ACDC_Back_in_Black.png" },
  { artist: "Dire Straits", song: "Sultans of Swing", tag: "CLEAN", cover: "https://upload.wikimedia.org/wikipedia/en/c/c5/Dire_Straits_-_Dire_Straits.jpg" },
  { artist: "Guns N' Roses", song: "Sweet Child O' Mine", tag: "LEAD", cover: "https://upload.wikimedia.org/wikipedia/en/e/e1/Appetite_for_Destruction.jpg" },
  { artist: "Led Zeppelin", song: "Stairway to Heaven", tag: "LEGEND", cover: "https://upload.wikimedia.org/wikipedia/en/2/26/Led_Zeppelin_-_Led_Zeppelin_IV.jpg" }
];

const REVIEWS_POOL = [
  { name: "Arda T.", text: "The accuracy of the JCM800 setting is frightening. My live rig has never sounded better.", stars: 5 },
  { name: "Sarah Miller", text: "Finally an AI that understands P90 pickups. Pure magic.", stars: 5 },
  { name: "John Mayer Fan", text: "Got the Gravity tone in 2 seconds. Unreal.", stars: 4 },
  { name: "Heavy Riffage", text: "The noise gate suggestions are a life saver for high gain.", stars: 5 },
  { name: "Studio Guy", text: "Essential tool for any session guitarist.", stars: 4 },
  { name: "Guitarist99", text: "Best $3 I ever spent. Better than most $100 plugins.", stars: 5 },
  { name: "Blues Master", text: "The SRV presets are spot on. Highly recommend.", stars: 5 },
  { name: "Metal Head", text: "Tightest low end I've ever dialed in.", stars: 5 },
  { name: "Indie Kid", text: "The shoegaze presets are dreamy. Love it.", stars: 4 },
  { name: "Session Pro", text: "Speed up your workflow 10x.", stars: 5 },
  { name: "Vintage Fan", text: "Captured my '65 Deluxe perfectly.", stars: 5 },
  { name: "Jazz Cat", text: "Cleanest digital processing I've heard.", stars: 4 },
  { name: "Rockstar 101", text: "This is the future of guitar tech.", stars: 5 },
  { name: "Tone Chaser", text: "My search for the perfect tone ends here.", stars: 5 },
  { name: "Pedal Geek", text: "The pedal ordering logic is genius.", stars: 5 }
];

const LandingPage: React.FC<{ onStart: () => void, onExplore: () => void, onSignUp: () => void }> = ({ onStart, onExplore, onSignUp }) => {
  const [activeUsers, setActiveUsers] = useState(1248);
  const [displayedReviews, setDisplayedReviews] = useState(REVIEWS_POOL.slice(0, 3));
  const [userRating, setUserRating] = useState(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleReviewRefresh = () => {
    const shuffled = [...REVIEWS_POOL].sort(() => 0.5 - Math.random());
    setDisplayedReviews(shuffled.slice(0, 3));
  };

  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_rgba(255,59,48,0.25)_0%,_transparent_65%)]"></div>
        
        <div className="relative z-10 text-center max-w-6xl">
          <h1 className="hero-text rock-glow text-6xl md:text-9xl lg:text-[140px] font-extrabold tracking-tighter leading-[0.85] mb-8 animate-slideUp">
            TONEMASTER AI
          </h1>
          <p className="text-white text-xl md:text-3xl font-medium tracking-tight mb-12 opacity-0 animate-fadeIn sparkle-text" style={{animationDelay: '0.4s'}}>
            Precision audio engineering for the modern guitarist.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16 opacity-0 animate-fadeIn" style={{animationDelay: '0.6s'}}>
            <button onClick={onSignUp} className="px-14 py-5 apple-button font-black text-sm tracking-[0.2em] uppercase rounded-full shadow-[0_0_40px_rgba(255,59,48,0.5)] active:scale-95">
              Join the Stage
            </button>
            <button onClick={onStart} className="px-14 py-5 text-white border border-white/20 glass-card hover:bg-white/10 transition-all font-black text-sm tracking-[0.2em] uppercase rounded-full active:scale-95">
              Open Studio
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 text-red-500 font-bold tracking-[0.3em] text-[11px] uppercase opacity-0 animate-fadeIn" style={{animationDelay: '0.8s'}}>
            <span className="w-2 h-2 bg-red-600 rounded-full neon-pulse shadow-[0_0_10px_#ff3b30]"></span>
            {activeUsers.toLocaleString()} GUITARISTS CURRENTLY IN SESSION
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-40 px-4 md:px-20 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              title: "Neural Engine", 
              desc: "Instant frequency deconstruction using high-fidelity AI models trained on 10,000+ records.", 
              icon: <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg> 
            },
            { 
              title: "Opti-Gear", 
              desc: "Tailored roadmaps for your specific pickups, body woods, and amplifier topology.", 
              icon: <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> 
            },
            { 
              title: "Cloud Vault", 
              desc: "The world's largest preset database, fully interactive and analyzed for your rig.", 
              icon: <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg> 
            },
            { 
              title: "Zero Latency", 
              desc: "Pure digital transparency with real-time feedback and ultra-low CPU overhead.", 
              icon: <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> 
            }
          ].map((f, i) => (
            <div key={i} className="glass-card p-12 rounded-[40px] transition-all hover:-translate-y-2 group shadow-xl">
              <div className="mb-8 p-4 bg-red-600/10 rounded-2xl w-fit group-hover:scale-110 transition-transform">{f.icon}</div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explore Teaser */}
      <section className="py-40 bg-black overflow-hidden border-t border-white/5">
        <div className="px-4 md:px-20 mb-20 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">Legendary Masterpieces.</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Deconstructed to the core</p>
          </div>
          <button onClick={onExplore} className="px-10 py-4 glass-card rounded-full text-red-500 font-bold text-xs tracking-widest uppercase hover:bg-white/10 transition-all active:scale-95">
            Open the Vault
          </button>
        </div>
        
        <div className="flex gap-10 px-4 md:px-20 overflow-x-auto pb-20 scrollbar-hide">
          {TOP_SONGS.map((s, i) => (
            <div key={i} className="min-w-[320px] aspect-[4/5] bg-zinc-900 rounded-[50px] relative overflow-hidden group p-10 flex flex-col justify-end border border-white/5 shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
               <img src={s.cover} className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" alt={s.song} />
               <div className="relative z-20">
                 <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-3 block">{s.tag}</span>
                 <h4 className="text-2xl font-black mb-1 tracking-tight">{s.song}</h4>
                 <p className="text-zinc-400 text-sm font-medium">{s.artist}</p>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-40 px-4 md:px-20 border-y border-white/5 bg-[#030303]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-16">The Verdict.</h2>
            <div className="space-y-8">
              {displayedReviews.map((r, i) => (
                <div key={i} className="glass-card p-10 rounded-[40px] animate-fadeIn shadow-xl">
                   <div className="flex gap-1 mb-6">
                     {[...Array(5)].map((_, j) => (
                       <svg key={j} className={`w-3.5 h-3.5 ${j < r.stars ? 'text-red-500 shadow-sm' : 'text-zinc-800'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                     ))}
                   </div>
                   <p className="text-white text-xl font-medium mb-6 leading-relaxed">"{r.text}"</p>
                   <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-[0.3em]">— {r.name}</span>
                </div>
              ))}
              <button onClick={handleReviewRefresh} className="text-red-500 text-xs font-black uppercase tracking-widest hover:underline mt-6">Refresh Stories</button>
            </div>
          </div>

          <div className="glass-card p-12 rounded-[50px] shadow-2xl relative overflow-hidden">
            <h3 className="text-3xl font-extrabold mb-8 tracking-tight">Post Your Performance.</h3>
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="Your Name" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" />
              
              <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/5">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Your Score:</span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(i => (
                    <button 
                      key={i} 
                      type="button" 
                      onClick={() => setUserRating(i)}
                      className={`w-10 h-10 rounded-full transition-all flex items-center justify-center ${userRating >= i ? 'text-red-500 scale-110 drop-shadow-[0_0_8px_rgba(255,59,48,0.5)]' : 'text-zinc-700 hover:text-zinc-500'}`}
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    </button>
                  ))}
                </div>
              </div>

              <textarea placeholder="Tell the world about your tone..." rows={4} className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none resize-none transition-all"></textarea>
              <button className="w-full py-5 apple-button rounded-full font-black text-sm tracking-[0.2em] uppercase shadow-lg active:scale-95">SUBMIT VERDICT</button>
            </form>
          </div>
        </div>
      </section>

      {/* Premium Push Section */}
      <section className="py-60 px-4 md:px-20 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24">
        <div className="flex-1 text-center lg:text-left">
           <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-[0.9]">MASTER <br/> THE MIX.</h2>
           <p className="text-zinc-400 text-xl font-medium leading-relaxed mb-12">
             Unlock the same precision engineering used by Grammy-winning session players. Our Premium tier gives you the power of a world-class guitar tech, available 24/7.
           </p>
           <div className="flex flex-col gap-6 text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500">
             <div className="flex items-center gap-4 justify-center lg:justify-start"><span className="text-red-500">★</span> 50 Neural Sessions Monthly</div>
             <div className="flex items-center gap-4 justify-center lg:justify-start"><span className="text-red-500">★</span> Priority High-Resolution Models</div>
             <div className="flex items-center gap-4 justify-center lg:justify-start"><span className="text-red-500">★</span> 20 Secure Cloud Presets</div>
           </div>
        </div>
        
        <div className="w-full max-w-md">
           <div className="glass-card p-16 rounded-[60px] border-2 border-red-600 scale-110 shadow-[0_0_80px_rgba(255,59,48,0.25)] relative overflow-hidden group transition-transform hover:scale-[1.12]">
              <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                 <svg className="w-32 h-32 text-red-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2z"/></svg>
              </div>
              <div className="bg-red-600 text-[10px] font-black uppercase tracking-[0.4em] text-white px-6 py-2 rounded-full absolute -top-4 left-1/2 -translate-x-1/2">ULTIMATE CHOICE</div>
              <h3 className="text-3xl font-black mb-2 uppercase tracking-tight">Premium</h3>
              <p className="text-zinc-500 text-[9px] font-black uppercase tracking-[0.4em] mb-10">THE STUDIO STANDARD</p>
              <div className="text-6xl font-black mb-12 flex items-baseline gap-2">
                $4.99 <span className="text-lg font-medium text-zinc-600">/mo</span>
              </div>
              <button onClick={onStart} className="w-full py-6 apple-button rounded-full text-sm font-black tracking-[0.2em] uppercase active:scale-95">UPGRADE NOW</button>
              <p className="mt-8 text-center text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em]">No commitment. Cancel anytime.</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
