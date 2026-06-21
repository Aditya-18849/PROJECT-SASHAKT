'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import { motion } from 'framer-motion';
import { Shield, Loader2 } from 'lucide-react';

// Define what your JWT payload looks like
interface TokenPayload {
  id: string;
  role: 'CITIZEN' | 'L1_OFFICER' | 'L2_OFFICER' | 'CMO';
}

export default function UnifiedLogin() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true); // Added for auto-login check

  // --- NEW: Auto-Redirect if already logged in ---
  useEffect(() => {
    const token = localStorage.getItem('sashakt_token');
    if (token) {
      try {
        const decoded = jwtDecode<TokenPayload>(token);
        // Auto-route based on existing token
        if (decoded.role === 'CMO') {
          router.push('/cmo/dashboard');
        } else if (decoded.role === 'L1_OFFICER' || decoded.role === 'L2_OFFICER') {
          router.push('/officer/dashboard');
        } else {
          router.push('/citizen');
        }
      } catch (err) {
        // If token is invalid/expired, clear it and show login
        localStorage.removeItem('sashakt_token');
        setIsInitializing(false);
      }
    } else {
      setIsInitializing(false);
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (data.success && data.token) {
        localStorage.setItem('sashakt_token', data.token);
        const decoded = jwtDecode<TokenPayload>(data.token);

        if (decoded.role === 'CMO') {
          router.push('/cmo/dashboard');
        } else if (decoded.role === 'L1_OFFICER' || decoded.role === 'L2_OFFICER') {
          router.push('/officer/dashboard');
        } else {
          router.push('/citizen');
        }
      } else {
        setError(data.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Connection to server failed. Is the API running?');
    } finally {
      setLoading(false);
    }
  };

  // Show a blank dark screen or loader while checking the token to prevent UI flickering
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-cyan-500 animate-spin opacity-50" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4">
      
      {/* Brand Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 mb-6">
          <Shield className="w-8 h-8 text-cyan-400" />
        </div>
        <h1 className="text-5xl font-black text-white tracking-tight mb-2">SASHAKT</h1>
        <p className="text-cyan-500/70 text-sm tracking-[0.2em] font-mono">DNA.CORE SECURE GATEWAY</p>
      </div>

      {/* Login Form */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-8 shadow-2xl"
      >
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-2 uppercase">System ID / Username</label>
            <input 
              type="text" 
              required
              className="w-full bg-black/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-2 uppercase">Passcode</label>
            <input 
              type="password" 
              required
              className="w-full bg-black/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            />
          </div>

          {error && (
            <div className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 p-3 rounded-lg text-center">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'INITIALIZE UPLINK'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}