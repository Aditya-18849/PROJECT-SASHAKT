'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OfficerLogin() {
  const router = useRouter();
  const [creds, setCreds] = useState({ username: '', password: '' });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('http://localhost:8000/api/v1/officer/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(creds),
    });

    const data = await res.json();
    if (data.success) {
      localStorage.setItem('sashakt_token', data.token);
      router.push('/officer/dashboard'); // Redirect to your main console
    } else {
      alert('Login failed: ' + data.message);
    }
  };

  return (
    <form onSubmit={handleLogin} className="p-8 bg-zinc-900 rounded-xl">
      <input type="text" placeholder="Username" onChange={e => setCreds({...creds, username: e.target.value})} />
      <input type="password" placeholder="Password" onChange={e => setCreds({...creds, password: e.target.value})} />
      <button type="submit">Enter Console</button>
    </form>
  );
}