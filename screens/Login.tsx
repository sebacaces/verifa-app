import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

interface LoginProps {
  onLogin: () => void;
  onGoToRegister: () => void;
  onForgotPassword: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onGoToRegister, onForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLogin(); // App.tsx will also react to auth state change, but this ensures navigation logic
    } catch (err: any) {
      setError('Failed to login: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-x-hidden bg-[#101622]">
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] pointer-events-none rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 blur-[80px] pointer-events-none rounded-full"></div>

      {/* Top App Bar */}
      <div className="flex items-center p-4 pb-2 justify-between">
        <button className="text-slate-400 flex size-12 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-4 max-w-[480px] mx-auto w-full">
        {/* Shield Icon */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center size-16 bg-[#192233] rounded-2xl mb-8 border border-slate-800 shadow-xl">
            <span className="material-symbols-outlined text-primary text-3xl fill-icon">shield_lock</span>
          </div>
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight mb-2 text-white">Login to Your Account</h1>
          <p className="text-slate-400 text-base font-normal leading-normal">
            Securely manage your P2P loans and contracts.
          </p>
        </div>

        {/* Login Form */}
        <div className="space-y-6">
          {error && <div className="p-3 bg-red-500/20 text-red-500 rounded-xl text-sm">{error}</div>}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-300 ml-1">Email or Username</label>
            <input
              className="form-input flex w-full rounded-xl text-white border border-slate-800 bg-[#192233] h-14 placeholder:text-slate-500 px-4 text-base focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all outline-none"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-semibold text-slate-300">Password</label>
              <button
                onClick={onForgotPassword}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative flex items-center">
              <input
                className="form-input flex w-full rounded-xl text-white border border-slate-800 bg-[#192233] h-14 placeholder:text-slate-500 px-4 pr-12 text-base focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all outline-none"
                placeholder="Enter your password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button className="absolute right-4 text-slate-500 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col gap-4 pt-4">
            <button
              onClick={handleLogin}
              disabled={loading}
              className="bg-primary hover:bg-primary/90 text-white h-14 rounded-xl font-bold text-lg shadow-lg shadow-primary/30 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? 'Logging In...' : 'Log In'}
            </button>
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="flex-shrink mx-4 text-slate-500 text-sm font-medium">Or continue with</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            {/* Biometric Login */}
            <button className="flex items-center justify-center gap-3 border border-slate-800 bg-[#192233] hover:bg-[#1e2a3f] text-white h-14 rounded-xl font-semibold transition-all">
              <span className="material-symbols-outlined text-2xl">face</span>
              Sign in with FaceID
            </button>
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-auto pb-10 pt-8 text-center">
          <p className="text-slate-500 text-sm mb-4">New to P2P Lending?</p>
          <button
            onClick={onGoToRegister}
            className="w-full text-primary border border-primary/20 bg-primary/5 hover:bg-primary/10 h-14 rounded-xl font-bold text-base transition-all"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
