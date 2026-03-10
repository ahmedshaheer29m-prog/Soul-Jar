import React from 'react';
import { motion } from 'framer-motion';
import { signInWithGoogle, isFirebaseConfigured } from '../services/firebase';
import { Heart, Sparkles, Shield, AlertTriangle } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const handleLogin = async () => {
    if (!isFirebaseConfigured) {
      alert("Firebase is not configured yet. Please add your Firebase API keys in the AI Studio settings.");
      return;
    }
    try {
      await signInWithGoogle();
      onLoginSuccess();
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8"
      >
        <div className="space-y-4">
          <div className="w-24 h-24 bg-pastel-blue/30 rounded-[2rem] flex items-center justify-center mx-auto rotate-12 shadow-xl shadow-pastel-blue/20" style={{ color: 'var(--text-primary)' }}>
            <Heart className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-serif italic" style={{ color: 'var(--text-primary)' }}>SoulJar</h1>
          <p className="text-sm opacity-60" style={{ color: 'var(--text-primary)' }}>Your spiritual companion for daily hope and guidance.</p>
        </div>

        <div className="glass-card p-8 rounded-[2.5rem] shadow-xl space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-serif" style={{ color: 'var(--text-primary)' }}>Welcome, dear soul</h2>
            <p className="text-xs opacity-40" style={{ color: 'var(--text-primary)' }}>Sign in to sync your favorites and memories across devices.</p>
          </div>

          {!isFirebaseConfigured && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-left">
              <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Configuration Required</p>
                <p className="text-[10px] text-red-500 leading-relaxed">
                  Firebase API keys are missing. Please add them in AI Studio Settings to enable Google Sign-In.
                </p>
              </div>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={!isFirebaseConfigured}
            className={`w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-lg ${
              isFirebaseConfigured 
                ? 'bg-soul-ink text-white hover:bg-soul-ink/80 shadow-soul-ink/20' 
                : 'bg-soul-ink/10 text-soul-ink/20 cursor-not-allowed'
            }`}
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5" />
            Continue with Google
          </button>

          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="flex flex-col items-center gap-1">
              <div className="p-2 rounded-lg bg-pastel-green/20">
                <Shield className="w-4 h-4 text-pastel-green" />
              </div>
              <span className="text-[8px] font-bold uppercase tracking-widest opacity-30" style={{ color: 'var(--text-primary)' }}>Secure</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="p-2 rounded-lg bg-pastel-blue/20">
                <Sparkles className="w-4 h-4 text-pastel-blue" />
              </div>
              <span className="text-[8px] font-bold uppercase tracking-widest opacity-30" style={{ color: 'var(--text-primary)' }}>Private</span>
            </div>
          </div>
        </div>

        <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30" style={{ color: 'var(--text-primary)' }}>
          Alhamdulillah for every moment
        </p>
      </motion.div>
    </div>
  );
};
