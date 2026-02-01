
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'landing' | 'app' | 'explore' | 'plans' | 'account';
  setActiveTab: (tab: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen relative flex flex-col selection:bg-red-500/30">
      {/* Global Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 h-12 flex items-center px-4 md:px-20 justify-between bg-black/50 backdrop-blur-xl">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActiveTab('landing')}>
          <div className="w-6 h-6 bg-red-600 rounded-sm flex items-center justify-center transition-transform group-hover:scale-110">
             <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2zm0 3.83L19.07 19H4.93L12 5.83z"/></svg>
          </div>
          <span className="font-oswald text-lg tracking-tighter transition-colors group-hover:text-red-500">TONEMASTER</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[11px] font-semibold tracking-wider text-zinc-500">
          <button 
            onClick={() => setActiveTab('app')}
            className={`hover:text-white transition-colors uppercase ${activeTab === 'app' ? 'text-white' : ''}`}
          >
            Studio
          </button>
          <button 
            onClick={() => setActiveTab('explore')}
            className={`hover:text-white transition-colors uppercase ${activeTab === 'explore' ? 'text-white' : ''}`}
          >
            Explore
          </button>
          <button 
            onClick={() => setActiveTab('plans')}
            className={`hover:text-white transition-colors uppercase ${activeTab === 'plans' ? 'text-white' : ''}`}
          >
            Plans
          </button>
          <button className="hover:text-white transition-colors uppercase">Support</button>
        </nav>

        <div className="flex items-center">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
          </button>
        </div>
      </header>

      {/* Sidebar / Profile Panel */}
      <div className={`fixed top-0 right-0 bottom-0 w-80 glass-card z-[60] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] transform ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl`}>
        <div className="p-8 flex flex-col h-full overflow-y-auto">
          <div className="flex justify-between items-center mb-10">
            <span className="text-[10px] font-black tracking-widest text-red-500 uppercase">Profile Settings</span>
            <button onClick={() => setSidebarOpen(false)} className="text-zinc-500 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          
          <div className="flex flex-col items-center mb-12">
            <div className="w-24 h-24 rounded-full bg-zinc-800 border-2 border-red-600/30 p-1 mb-4 shadow-xl">
               <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/micah/svg?seed=Felix" alt="avatar" />
               </div>
            </div>
            <h3 className="font-black text-xl tracking-tight">Alex Rockstar</h3>
            <p className="text-[9px] text-zinc-500 uppercase tracking-widest mt-2 font-black">PREMIUM MEMBER</p>
          </div>
          
          <div className="space-y-8 flex-1">
             <div>
                <p className="text-[10px] text-zinc-600 mb-4 uppercase tracking-[0.3em] font-black">My Saved Gear</p>
                <div className="space-y-3">
                   <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                      <p className="text-xs font-bold group-hover:text-red-500">'59 Gibson Les Paul</p>
                      <p className="text-[9px] text-zinc-500">Active Pickups • Sunburst</p>
                   </div>
                   <div className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                      <p className="text-xs font-bold group-hover:text-red-500">Fender Stratocaster</p>
                      <p className="text-[9px] text-zinc-500">Single Coils • Maple</p>
                   </div>
                </div>
             </div>

             <div>
                <p className="text-[10px] text-zinc-600 mb-4 uppercase tracking-[0.3em] font-black">Saved Presets</p>
                <div className="space-y-2">
                   {['Comfortably Numb Solo', 'Back in Black Riff', 'Texas Flood Clean'].map(p => (
                     <div key={p} className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors flex items-center gap-3 cursor-pointer">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
                        <span className="text-xs font-medium">{p}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div>
                <p className="text-[10px] text-zinc-600 mb-4 uppercase tracking-[0.3em] font-black">Tone History</p>
                <div className="space-y-2 opacity-50">
                   <p className="text-[10px] italic">Yesterday • Stairway to Heaven</p>
                   <p className="text-[10px] italic">2 days ago • Purple Haze</p>
                </div>
             </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <button 
              onClick={() => { setActiveTab('account'); setSidebarOpen(false); }}
              className="w-full py-4 apple-button rounded-2xl text-[11px] font-black tracking-widest uppercase mb-4"
            >
              Account Settings
            </button>
            <button className="w-full py-4 text-zinc-500 hover:text-red-500 transition-colors font-bold text-[10px] uppercase tracking-widest">
              Log Out
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {children}
      </main>

      <footer className="py-20 px-4 md:px-20 border-t border-white/5 bg-black flex flex-col md:flex-row justify-between items-start md:items-center text-zinc-600 text-[10px] font-semibold uppercase tracking-[0.2em] gap-8">
        <div className="max-w-xs leading-relaxed opacity-50">
          Designed by ToneMaster in California. Engineered for the world's most demanding stages.
        </div>
        <div className="flex gap-10">
          <a href="#" className="hover:text-red-500 transition-colors">Privacy</a>
          <a href="#" className="hover:text-red-500 transition-colors">Safety</a>
          <a href="#" className="hover:text-red-500 transition-colors">Developer</a>
          <a href="#" className="hover:text-red-500 transition-colors">Jobs</a>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
