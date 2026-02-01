
import React, { useState } from 'react';
import Layout from './components/Layout';
import LandingPage from './views/LandingPage';
import StudioApp from './views/StudioApp';
import PlansPage from './views/PlansPage';
import AccountPage from './views/AccountPage';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'landing' | 'app' | 'explore' | 'plans' | 'account'>('landing');
  const [showSignUp, setShowSignUp] = useState(false);

  const FULL_EXPLORE_LIST = [
    { artist: "Pink Floyd", song: "Comfortably Numb", tag: "PSYCH", cover: "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png" },
    { artist: "AC/DC", song: "Back in Black", tag: "ROCK", cover: "https://upload.wikimedia.org/wikipedia/commons/3/3e/ACDC_Back_in_Black.png" },
    { artist: "Dire Straits", song: "Sultans of Swing", tag: "CLEAN", cover: "https://upload.wikimedia.org/wikipedia/en/c/c5/Dire_Straits_-_Dire_Straits.jpg" },
    { artist: "Guns N' Roses", song: "Sweet Child O' Mine", tag: "HARD", cover: "https://upload.wikimedia.org/wikipedia/en/e/e1/Appetite_for_Destruction.jpg" },
    { artist: "Led Zeppelin", song: "Stairway to Heaven", tag: "LEAD", cover: "https://upload.wikimedia.org/wikipedia/en/2/26/Led_Zeppelin_-_Led_Zeppelin_IV.jpg" },
    { artist: "Jimi Hendrix", song: "Purple Haze", tag: "FUZZ", cover: "https://upload.wikimedia.org/wikipedia/en/a/ae/AreYouExperienced.jpg" },
    { artist: "Nirvana", song: "Smells Like Teen Spirit", tag: "GRUNGE", cover: "https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg" },
    { artist: "Van Halen", song: "Eruption", tag: "BROWN", cover: "https://upload.wikimedia.org/wikipedia/en/c/c9/Van_Halen_-_Van_Halen.jpg" },
    { artist: "Metallica", song: "Enter Sandman", tag: "METAL", cover: "https://upload.wikimedia.org/wikipedia/en/2/2c/Metallica_-_Metallica_album_cover.jpg" },
    { artist: "The Eagles", song: "Hotel California", tag: "DUO", cover: "https://upload.wikimedia.org/wikipedia/en/f/fb/Hotel_California_album_cover.jpg" },
    { artist: "Eric Clapton", song: "Layla", tag: "DRIVE", cover: "https://upload.wikimedia.org/wikipedia/en/a/a6/Layla_and_Other_Assorted_Love_Songs.jpg" },
    { artist: "Deep Purple", song: "Smoke on the Water", tag: "RIFF", cover: "https://upload.wikimedia.org/wikipedia/en/1/1e/Deep_Purple_-_Machine_Head.jpg" },
    { artist: "Black Sabbath", song: "Paranoid", tag: "DOOM", cover: "https://upload.wikimedia.org/wikipedia/en/6/64/Black_Sabbath_-_Paranoid.jpg" },
    { artist: "Rolling Stones", song: "Satisfaction", tag: "VINTAGE", cover: "https://upload.wikimedia.org/wikipedia/en/e/e0/Out_of_Our_Heads_%28UK%29.jpg" },
    { artist: "Slash", song: "Welcome to the Jungle", tag: "RIFF", cover: "https://upload.wikimedia.org/wikipedia/en/e/e1/Appetite_for_Destruction.jpg" },
    { artist: "Stevie Ray Vaughan", song: "Texas Flood", tag: "STRAT", cover: "https://upload.wikimedia.org/wikipedia/en/2/22/TexasFlood_album.jpg" },
    { artist: "Joe Satriani", song: "Always With Me", tag: "SHRED", cover: "https://upload.wikimedia.org/wikipedia/en/3/36/SatrianiSurfing.jpg" },
    { artist: "Steve Vai", song: "For the Love of God", tag: "EXPRESS", cover: "https://upload.wikimedia.org/wikipedia/en/b/b4/SteveVaiPassionAndWarfare.jpg" },
    { artist: "Gary Moore", song: "Still Got The Blues", tag: "SOUL", cover: "https://upload.wikimedia.org/wikipedia/en/d/db/StillGotTheBluesalbum.jpg" },
    { artist: "B.B. King", song: "The Thrill Is Gone", tag: "BLUES", cover: "https://upload.wikimedia.org/wikipedia/en/e/e1/BBKingCompletelyWell.jpg" },
    { artist: "John Mayer", song: "Gravity", tag: "GLASSY", cover: "https://upload.wikimedia.org/wikipedia/en/1/17/JohnMayerContinuum.jpg" },
    { artist: "RHCP", song: "Under the Bridge", tag: "FUNK", cover: "https://upload.wikimedia.org/wikipedia/en/b/ba/BloodSugarSexMagik.jpg" },
    { artist: "Radiohead", song: "Creep", tag: "ALT", cover: "https://upload.wikimedia.org/wikipedia/en/0/01/Pablohoney.png" },
    { artist: "Prince", song: "Purple Rain", tag: "SOLO", cover: "https://upload.wikimedia.org/wikipedia/en/9/9c/PrincePurpleRain.jpg" },
    { artist: "Pantera", song: "Walk", tag: "GROOVE", cover: "https://upload.wikimedia.org/wikipedia/en/f/f9/Vulgar_Display_of_Power.jpg" },
    { artist: "Iron Maiden", song: "The Trooper", tag: "GALLOP", cover: "https://upload.wikimedia.org/wikipedia/en/5/5b/PieceOfMind.jpg" },
    { artist: "Lynyrd Skynyrd", song: "Free Bird", tag: "CLIMAX", cover: "https://upload.wikimedia.org/wikipedia/en/4/41/Skynyrds_First.jpg" },
    { artist: "Chuck Berry", song: "Johnny B. Goode", tag: "ROOTS", cover: "https://upload.wikimedia.org/wikipedia/en/5/52/BerryIsOnTop.jpg" },
    { artist: "Carlos Santana", song: "Samba Pa Ti", tag: "LATIN", cover: "https://upload.wikimedia.org/wikipedia/en/2/2d/SantanaAbraxas.jpg" },
    { artist: "David Gilmour", song: "Time", cover: "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png", tag: "DELAY" }
  ];

  return (
    <Layout activeTab={activeTab === 'plans' ? 'landing' : activeTab} setActiveTab={setActiveTab}>
      <div className="transition-opacity duration-1000 ease-in-out">
        {activeTab === 'landing' && (
          <LandingPage 
            onStart={() => setActiveTab('app')} 
            onExplore={() => setActiveTab('explore')} 
            onSignUp={() => setShowSignUp(true)}
          />
        )}
        
        {activeTab === 'app' && <StudioApp />}
        {activeTab === 'plans' && <PlansPage />}
        {activeTab === 'account' && <AccountPage />}

        {activeTab === 'explore' && (
          <div className="min-h-screen pt-40 px-4 md:px-20 text-center animate-fadeIn">
            <h1 className="hero-text text-6xl md:text-[100px] font-black tracking-tighter mb-10">THE VAULT.</h1>
            <p className="text-zinc-500 max-w-3xl mx-auto font-medium text-xl leading-relaxed mb-32">
              Explore 30 legendary tones deconstructed using neural frequency mapping.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-[1400px] mx-auto pb-40">
              {FULL_EXPLORE_LIST.map((s, i) => (
                <div key={i} className="aspect-[4/5] bg-zinc-900 rounded-[60px] border border-white/5 flex flex-col justify-end p-14 text-left relative overflow-hidden group shadow-2xl transition-all hover:scale-[1.03]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-80"></div>
                  <img src={s.cover} className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000" />
                  <div className="relative z-20">
                    <span className="text-[10px] font-bold text-red-600 tracking-[0.5em] uppercase mb-4 block">{s.tag}</span>
                    <h3 className="text-3xl font-black tracking-tight leading-tight">{s.song}</h3>
                    <p className="text-zinc-500 font-bold text-sm uppercase tracking-widest mt-1">{s.artist}</p>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100 z-30">
                    <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_40px_rgba(255,59,48,0.5)]">
                       <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sign Up Infrastructure (Modal) */}
      {showSignUp && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowSignUp(false)}></div>
          <div className="relative glass-card w-full max-w-lg rounded-[60px] p-16 shadow-2xl border border-white/10 animate-slideUp">
             <button onClick={() => setShowSignUp(false)} className="absolute top-10 right-10 text-zinc-500 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"/></svg>
             </button>
             <h2 className="text-4xl font-black mb-4 tracking-tighter">Join the Stage.</h2>
             <p className="text-zinc-500 mb-10 text-sm font-medium">Create your profile to start saving custom neural presets.</p>
             <form className="space-y-6" onSubmit={e => { e.preventDefault(); setShowSignUp(false); setActiveTab('app'); }}>
                <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" required />
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" required />
                <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" required />
                <button type="submit" className="w-full py-5 apple-button rounded-full font-bold text-sm tracking-widest uppercase mt-4">Create Account</button>
             </form>
             <p className="mt-8 text-center text-[10px] text-zinc-600 uppercase font-black tracking-widest">By joining, you agree to the ToneMaster Creed.</p>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
