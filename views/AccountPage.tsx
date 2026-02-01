
import React from 'react';

const AccountPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-40 pb-40 px-4 md:px-20 animate-fadeIn">
      <div className="max-w-4xl mx-auto">
        <h1 className="hero-text text-5xl md:text-8xl font-black tracking-tighter mb-12">My Account.</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           <div className="lg:col-span-4">
              <div className="glass-card p-10 rounded-[40px] flex flex-col items-center text-center">
                 <div className="w-24 h-24 rounded-full bg-zinc-800 p-1 border-2 border-red-600/30 mb-6 shadow-2xl">
                    <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center overflow-hidden">
                       <img src="https://api.dicebear.com/7.x/micah/svg?seed=Felix" alt="avatar" />
                    </div>
                 </div>
                 <h3 className="text-2xl font-black mb-2">Alex Rockstar</h3>
                 <span className="text-[10px] font-black tracking-widest uppercase text-red-500">Premium Member</span>
                 <p className="mt-8 text-zinc-500 text-xs font-medium">Member since Jan 2025</p>
              </div>
           </div>

           <div className="lg:col-span-8 space-y-8">
              <div className="glass-card p-12 rounded-[50px]">
                 <h3 className="text-xl font-black mb-8 tracking-tight uppercase tracking-[0.2em] text-zinc-600 text-[12px]">Personal Details</h3>
                 <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-2">Nickname</label>
                          <input type="text" defaultValue="Alex Rockstar" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-2">Email</label>
                          <input type="email" defaultValue="alex@rockstar.fm" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" />
                       </div>
                    </div>
                    <button className="px-10 py-4 border border-white/10 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Update Profile</button>
                 </form>
              </div>

              <div className="glass-card p-12 rounded-[50px]">
                 <h3 className="text-xl font-black mb-8 tracking-tight uppercase tracking-[0.2em] text-zinc-600 text-[12px]">Security</h3>
                 <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                    <div className="space-y-4">
                       <input type="password" placeholder="Current Password" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" />
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <input type="password" placeholder="New Password" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" />
                          <input type="password" placeholder="Confirm New Password" className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-sm focus:border-red-500 outline-none transition-all" />
                       </div>
                    </div>
                    <button className="px-10 py-4 border border-white/10 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all">Change Password</button>
                 </form>
              </div>

              <div className="flex justify-end pt-10">
                 <button className="text-zinc-500 hover:text-red-500 transition-colors font-black text-xs uppercase tracking-[0.3em] flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                    Close Account Sessions
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
