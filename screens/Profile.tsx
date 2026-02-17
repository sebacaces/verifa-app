
import React from 'react';

interface ProfileProps {
  onBack: () => void;
  onSettings: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onBack, onSettings }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-slate-800">
        <button onClick={onBack} className="size-10 flex items-center justify-center text-slate-300">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">Public Profile</h1>
        <button 
          onClick={onSettings}
          className="size-10 flex items-center justify-center text-slate-300 hover:bg-slate-800 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      {/* Profile Header Card */}
      <section className="flex flex-col items-center px-6 pt-8 pb-4">
        <div className="relative mb-4">
          <div className="size-32 rounded-full border-4 border-primary/20 p-1.5">
            <img 
              src="https://picsum.photos/seed/alex/200" 
              alt="Avatar" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="absolute bottom-2 right-2 bg-primary text-white p-1 rounded-full border-2 border-background-dark flex items-center justify-center">
            <span className="material-symbols-outlined text-[14px] fill-icon">verified</span>
          </div>
        </div>
        
        <h2 className="text-2xl font-extrabold tracking-tight">@Alex_Finance</h2>
        <div className="mt-2 flex items-center gap-2">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-primary/20">Silver Tier</span>
          <span className="text-slate-500 text-sm font-medium">• Joined Oct 2021</span>
        </div>
        <p className="mt-2 text-slate-400 text-sm font-medium tracking-wide">Trustworthy member since June 2022</p>

        <div className="mt-8 grid grid-cols-3 gap-3 w-full max-w-sm">
          <div className="bg-card-dark rounded-2xl p-4 flex flex-col items-center border border-slate-800">
            <span className="text-primary text-xl font-bold">42</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase mt-1 tracking-wider">Resolved</span>
          </div>
          <div className="bg-card-dark rounded-2xl p-4 flex flex-col items-center border border-slate-800">
            <span className="text-primary text-xl font-bold">100%</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase mt-1 tracking-wider">Reliable</span>
          </div>
          <div className="bg-card-dark rounded-2xl p-4 flex flex-col items-center border border-slate-800">
            <span className="text-primary text-xl font-bold">2h</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase mt-1 tracking-wider">Response</span>
          </div>
        </div>
      </section>

      {/* Trust Score Section */}
      <section className="px-4 mt-8">
        <div className="bg-card-dark rounded-2xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="text-lg font-bold mb-0.5">Trust Score</h3>
              <p className="text-success text-sm font-bold">Excellent Reliability</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-primary">950</span>
              <span className="text-slate-500 font-bold"> /1000</span>
            </div>
          </div>
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full w-[95%]"></div>
          </div>
          <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
            <span className="material-symbols-outlined text-sm">info</span>
            <span>Calculated from 42 successfully closed digital contracts</span>
          </div>
        </div>
      </section>

      {/* Identity Verification */}
      <section className="px-4 mt-8">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Identity Verification</h3>
          <span className="text-[10px] font-bold text-slate-500 uppercase bg-slate-800 px-2 py-0.5 rounded">Private</span>
        </div>
        <div className="bg-card-dark rounded-2xl p-5 border border-dashed border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[32px] fill-icon">shield_person</span>
            </div>
            <div>
              <p className="text-sm font-bold">National ID (RUT)</p>
              <p className="text-xs text-slate-500 mt-1 font-mono tracking-wider">12.XXX.XXX-K</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-primary bg-primary/10 px-2.5 py-1 rounded-lg border border-primary/20">
            <span className="material-symbols-outlined text-[14px] fill-icon">verified</span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest">Verified</span>
          </div>
        </div>
      </section>

      {/* Connections */}
      <section className="px-4 mt-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-3 px-1">Trust Connections</h3>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-800">
            <span className="material-symbols-outlined text-sm text-sky-400">link</span>
            <span className="text-xs font-bold">LinkedIn</span>
          </div>
          <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-800">
            <span className="material-symbols-outlined text-sm text-white">alternate_email</span>
            <span className="text-xs font-bold">Twitter</span>
          </div>
          <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-800">
            <span className="material-symbols-outlined text-sm text-success">call</span>
            <span className="text-xs font-bold">Phone</span>
          </div>
        </div>
      </section>

      {/* Timeline of Commitments */}
      <section className="px-4 mt-10">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6 px-1 text-center">Commitment Record</h3>
        <div className="relative space-y-8 pl-4 border-l-2 border-slate-800 ml-4">
          <div className="relative">
            <div className="absolute -left-[29px] top-1.5 size-5 bg-primary rounded-full ring-4 ring-background-dark"></div>
            <div className="bg-card-dark rounded-2xl p-5 border border-slate-800">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-sm">Escrow Contract #7742</h4>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Dec 12</span>
              </div>
              <div className="flex items-center gap-2 text-primary text-xs font-bold">
                <span className="material-symbols-outlined text-sm">handshake</span>
                <span>Successfully closed on time</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-[29px] top-1.5 size-5 bg-primary rounded-full ring-4 ring-background-dark"></div>
            <div className="bg-card-dark rounded-2xl p-5 border border-slate-800">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-sm">Peer Loan Agreement</h4>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Nov 05</span>
              </div>
              <div className="flex items-center gap-2 text-primary text-xs font-bold">
                <span className="material-symbols-outlined text-sm">done_all</span>
                <span>Settled with excellent communication</span>
              </div>
            </div>
          </div>
        </div>
        <button className="w-full mt-8 py-4 text-slate-500 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">
          View Full Engagement History
        </button>
      </section>
    </div>
  );
};

export default Profile;
