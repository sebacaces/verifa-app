
import React from 'react';
import { RegistrationData } from '../types';

interface RegisterStep2Props {
  data: RegistrationData;
  onChange: (key: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const RegisterStep2: React.FC<RegisterStep2Props> = ({ data, onChange, onNext, onBack }) => {
  return (
    <div className="relative flex h-screen w-full flex-col bg-[#101622] overflow-x-hidden border-x border-slate-800">
      {/* Top App Bar */}
      <div className="flex items-center p-4 justify-between mt-2">
        <div
          onClick={onBack}
          className="text-white flex size-10 shrink-0 items-center justify-center cursor-pointer hover:bg-white/10 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Step 2 of 3</h2>
      </div>

      {/* Progress Stepper */}
      <div className="flex w-full flex-row items-center justify-center gap-2 py-4">
        <div className="h-2 w-12 rounded-full bg-primary/30"></div>
        <div className="h-2 w-12 rounded-full bg-primary"></div>
        <div className="h-2 w-12 rounded-full bg-slate-700"></div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        {/* Header Text */}
        <h1 className="text-white tracking-tight text-3xl font-extrabold leading-tight pt-6">Verify Your Identity</h1>
        <p className="text-slate-400 text-base font-normal leading-relaxed pt-3">
          To ensure the legal validity of your peer-to-peer contracts and escrow security, we need your official ID.
        </p>

        {/* Security Notice Box */}
        <div className="mt-6 p-5 rounded-xl bg-primary/10 border border-primary/20 flex gap-4 items-start shadow-sm">
          <span className="material-symbols-outlined text-primary text-[24px] mt-0.5 fill-icon">verified_user</span>
          <p className="text-sm text-slate-300 leading-normal">
            Transparency is key to trust. Your real name and public alias will be visible to all members. Your ID remains <span className="font-bold text-white">AES-256 encrypted</span>.
          </p>
        </div>

        {/* Form Section */}
        <div className="mt-8 space-y-8">
          {/* ID Field */}
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center px-1">
              <label className="text-white text-xs font-bold uppercase tracking-wider">RUT / DOCUMENT ID</label>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-slate-500">
                <span className="material-symbols-outlined text-[14px]">lock</span> PRIVATE
              </span>
            </div>
            <div className="relative flex w-full items-stretch group">
              <input
                className="form-input flex w-full rounded-xl text-white border border-slate-700 bg-[#192233] h-16 placeholder:text-slate-600 p-5 text-base font-medium focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                placeholder="e.g. 12.345.678-9"
                type="text"
                value={data.rut}
                onChange={(e) => onChange('rut', e.target.value)}
              />
            </div>
          </div>

          {/* Username Field */}
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center px-1">
              <label className="text-white text-xs font-bold uppercase tracking-wider">PUBLIC USERNAME</label>
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-primary">
                <span className="material-symbols-outlined text-[14px]">public</span> PUBLIC ALIAS
              </span>
            </div>
            <div className="relative flex w-full items-stretch group">
              <div className="flex items-center justify-center pl-5 bg-[#192233] border-y border-l border-slate-700 rounded-l-xl">
                <span className="text-slate-500 font-bold text-lg">@</span>
              </div>
              <input
                className="form-input flex w-full rounded-r-xl text-white border border-slate-700 bg-[#192233] h-16 placeholder:text-slate-600 p-5 pl-2 text-base font-medium focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                placeholder="choose_your_alias"
                type="text"
                value={data.username}
                onChange={(e) => onChange('username', e.target.value)}
              />
            </div>
            <p className="text-xs text-slate-500 mt-1 px-1 leading-relaxed italic font-medium">
              For security and transparency, both your legal name and this alias will be used to identify you in the network.
            </p>
          </div>
        </div>

        {/* Reputation Badge Teaser */}
        <div className="mt-12 flex items-center justify-center p-6 bg-slate-800/20 rounded-2xl border border-slate-800/50 border-dashed">
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center mb-3 shadow-inner">
              <span className="material-symbols-outlined text-slate-600 text-3xl">shield_with_heart</span>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black">Identity Trust Score: Pending</p>
          </div>
        </div>
      </div>

      {/* Sticky Footer Action */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#101622] via-[#101622] to-transparent pb-12">
        <button
          onClick={onNext}
          className="w-full bg-primary hover:bg-primary/90 text-white font-extrabold h-16 rounded-2xl shadow-xl shadow-primary/30 transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          Continue
          <span className="material-symbols-outlined text-[24px]">arrow_forward</span>
        </button>
        <p className="text-center text-[10px] text-slate-500 mt-5 px-6 leading-relaxed">
          By tapping continue, you agree to our <span className="underline font-bold">Identity Verification Terms</span> and the mandatory <span className="underline font-bold">Transparency Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default RegisterStep2;
