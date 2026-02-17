
import React from 'react';

interface RegisterProps {
  onRegister: () => void;
  onGoToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onGoToLogin }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark overflow-x-hidden">
      {/* Top App Bar */}
      <div className="flex items-center px-4 py-4 pt-12 justify-between">
        <button 
          onClick={onGoToLogin}
          className="text-white flex size-10 items-center justify-center rounded-full hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Join the Community</h2>
      </div>

      {/* Progress Section */}
      <div className="flex flex-col gap-3 px-6 py-4">
        <div className="flex gap-6 justify-between items-end">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Registration</p>
          <p className="text-sm font-bold text-primary">Step 1 of 3</p>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full bg-primary rounded-full" style={{ width: '33%' }}></div>
        </div>
      </div>

      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <h1 className="text-white text-3xl font-extrabold leading-tight tracking-tight mb-3">Create your account</h1>
        <p className="text-base text-slate-400">Start lending and borrowing with secure digital contracts and escrow services.</p>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col gap-5 px-6 py-4">
        {/* Full Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-slate-300 ml-1">Full Name</label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-slate-400 text-[20px]">person</span>
            <input 
              className="form-input flex w-full rounded-xl border border-slate-800 bg-[#192233] h-14 pl-12 pr-4 text-white text-base focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-500" 
              placeholder="e.g. John Doe" 
              type="text"
            />
          </div>
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-slate-300 ml-1">Email Address</label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-slate-400 text-[20px]">mail</span>
            <input 
              className="form-input flex w-full rounded-xl border border-slate-800 bg-[#192233] h-14 pl-12 pr-4 text-white text-base focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-500" 
              placeholder="name@example.com" 
              type="email"
            />
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-slate-300 ml-1">Password</label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-slate-400 text-[20px]">lock</span>
            <input 
              className="form-input flex w-full rounded-xl border border-slate-800 bg-[#192233] h-14 pl-12 pr-12 text-white text-base focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-500" 
              placeholder="••••••••" 
              type="password"
            />
            <button className="absolute right-4 text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[20px]">visibility</span>
            </button>
          </div>
          <p className="text-[11px] text-slate-500 ml-1">Minimum 8 characters with a mix of letters and numbers</p>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-grow"></div>

      {/* Bottom Action Area */}
      <div className="px-6 pb-12 pt-4 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <button 
            onClick={onRegister}
            className="w-full h-14 bg-primary text-white font-bold text-lg rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group"
          >
            Continue
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
          
          <div className="flex items-center gap-4 my-2">
            <div className="h-px bg-slate-800 flex-grow"></div>
            <span className="text-xs font-bold text-slate-500 uppercase">or join with</span>
            <div className="h-px bg-slate-800 flex-grow"></div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 h-12 flex items-center justify-center rounded-xl border border-slate-800 bg-[#192233] hover:bg-slate-800 transition-colors">
              <img alt="Apple icon" className="h-5 w-5 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLdvZhwamn4qAMhC74XAv8Kk5ZqLRPb2khvUS4g4MPSDqS5XeLpDiJk-BqYb8nLV-sn6gENJaOKc4Vks4U0tPoWvB4-0VMLDlxarsVOz2EuWx6N4WeXn6wJdj1bcJn5w1IPSLos5WfqoZNnqv7br7XuxfJo9npWbamUJUNFVgvYW3bZWma_278A081AhJuy9Wwgx3MBrZG9852aq0jDDl1ySoNUgLtCIiZ_mpDhgU8kG1weo4CNcGbrNdjpXif1-kBWcxch57p4Jo"/>
            </button>
            <button className="flex-1 h-12 flex items-center justify-center rounded-xl border border-slate-800 bg-[#192233] hover:bg-slate-800 transition-colors">
              <img alt="Google icon" className="h-5 w-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUtobP3JfVLEm7Ttv0nLqJoDf219M04HDJMkDM2r3TN2Nyw8bXDO6vUg7TG520VmH0jnIyWbgpDJhzgfkGNJ_HLHpfKjIH4U2Hg5Vo8X0JdT79bVns83LyzXSqLVfDkzoV1bo--z2ddHSrLEeJZJZ19CJaXwwMXppbDGx-T7zXZvSICU7Ry9ZdPvETrzcteefzleNeeuN8liXojBiB84segXwZONQ8YxAep02T87-qVoNEXiRc6Y4MJckw-1RjWkZI9dhZ3jPtZNo"/>
            </button>
          </div>
        </div>
        <p className="text-xs text-center text-slate-500 px-4 leading-relaxed">
          By clicking continue, you agree to our <a className="text-primary font-bold hover:underline" href="#">Terms of Service</a> and acknowledge our <a className="text-primary font-bold hover:underline" href="#">Privacy Policy</a>.
        </p>
      </div>

      {/* iOS Home Indicator */}
      <div className="mx-auto mb-2 h-1.5 w-32 rounded-full bg-slate-800 opacity-50"></div>
    </div>
  );
};

export default Register;
