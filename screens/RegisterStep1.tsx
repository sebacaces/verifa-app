
import React from 'react';
import { RegistrationData } from '../types';

interface RegisterStep1Props {
  data: RegistrationData;
  onChange: (key: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const RegisterStep1: React.FC<RegisterStep1Props> = ({ data, onChange, onNext, onBack }) => {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[#101622]">
      {/* Header Navigation */}
      <div className="flex items-center p-4 justify-between mt-2">
        <button onClick={onBack} className="text-white flex size-10 items-center justify-center hover:bg-primary/10 rounded-full transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Join the Community</h2>
      </div>

      {/* Progress Section */}
      <div className="flex flex-col gap-3 px-6 py-4">
        <div className="flex justify-between items-end">
          <p className="text-white text-base font-semibold">Personal Details</p>
          <p className="text-slate-400 text-sm font-medium">Step 1 of 3</p>
        </div>
        <div className="h-2 rounded-full bg-[#324467] overflow-hidden">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: '33%' }}></div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="px-6 pt-6 pb-2">
        <h1 className="text-white tracking-tight text-3xl font-extrabold leading-tight">Create your account</h1>
        <p className="text-slate-400 text-base font-normal mt-2 leading-relaxed">
          Start your journey in secure peer-to-peer lending with digital escrow services.
        </p>
      </div>

      {/* Form Section - Optimized spacing to fit everything comfortably */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {/* Full Name */}
        <div className="flex flex-col gap-2">
          <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">FULL NAME</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-2xl">person</span>
            <input
              className="form-input flex w-full rounded-xl border border-[#324467] bg-[#192233] focus:ring-2 focus:ring-primary/50 focus:border-primary h-14 pl-12 pr-4 text-white placeholder:text-slate-600 text-base font-medium transition-all outline-none"
              placeholder="e.g. John Doe"
              type="text"
              value={data.fullName}
              onChange={(e) => onChange('fullName', e.target.value)}
            />
          </div>
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-2">
          <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">EMAIL ADDRESS</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-2xl">mail</span>
            <input
              className="form-input flex w-full rounded-xl border border-[#324467] bg-[#192233] focus:ring-2 focus:ring-primary/50 focus:border-primary h-14 pl-12 pr-4 text-white placeholder:text-slate-600 text-base font-medium transition-all outline-none"
              placeholder="name@example.com"
              type="email"
              value={data.email}
              onChange={(e) => onChange('email', e.target.value)}
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">SECURE PASSWORD</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-2xl">lock</span>
            <input
              className="form-input flex w-full rounded-xl border border-[#324467] bg-[#192233] focus:ring-2 focus:ring-primary/50 focus:border-primary h-14 pl-12 pr-12 text-white placeholder:text-slate-600 text-base font-medium transition-all outline-none"
              placeholder="Minimum 8 characters"
              type="password"
              value={data.password}
              onChange={(e) => onChange('password', e.target.value)}
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-xl">visibility</span>
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-2">
          <label className="text-slate-300 text-xs font-bold uppercase tracking-wider ml-1">CONFIRM PASSWORD</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-2xl">verified_user</span>
            <input
              className="form-input flex w-full rounded-xl border border-[#324467] bg-[#192233] focus:ring-2 focus:ring-primary/50 focus:border-primary h-14 pl-12 pr-12 text-white placeholder:text-slate-600 text-base font-medium transition-all outline-none"
              placeholder="Repeat your password"
              type="password"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-xl">visibility</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 bg-[#101622] border-t border-white/5 pb-12">
        <button
          onClick={onNext}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-16 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 mb-4 active:scale-95"
        >
          Continue
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs text-center text-slate-500 max-w-[280px] leading-normal">
            By continuing, you agree to our
            <a className="text-primary font-bold hover:underline mx-1" href="#">Privacy Policy</a> and
            <a className="text-primary font-bold hover:underline mx-1" href="#">Terms</a>.
          </p>
          <button
            onClick={onBack}
            className="text-sm font-semibold text-slate-400 hover:text-primary transition-colors"
          >
            Already have an account? <span className="text-primary font-bold">Log in</span>
          </button>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default RegisterStep1;
