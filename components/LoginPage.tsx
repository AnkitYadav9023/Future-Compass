import React, { useState } from 'react';

const Logo: React.FC = () => (
    <div className="flex items-center space-x-3">
        <svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <g>
                <path d="M 50 10 L 58 20 L 42 20 Z" fill="#ef4444"/> {/* Red pointer */}
                <path d="M 50 90 L 58 80 L 42 80 Z" fill="#3b82f6"/> {/* Blue pointer */}
                <circle cx="50" cy="50" r="45" fill="#fdf5e6" stroke="#e7e5e4" strokeWidth="1"/>
            </g>
            <circle cx="50" cy="50" r="32" fill="url(#logo-gradient)"/>
            <defs>
                <radialGradient id="logo-gradient" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#a5f3fc"/>
                    <stop offset="100%" stopColor="#60a5fa"/>
                </radialGradient>
            </defs>
            <g fill="#083344">
                <circle cx="50" cy="40" r="8"/>
                <path d="M 35 50 L 65 50 C 65 60, 55 65, 50 65 C 45 65, 35 60, 35 50 Z" />
                <path d="M50 65 C 65 65, 65 80, 50 80 C 35 80, 35 65, 50 65" stroke="#083344" strokeWidth="4" fill="none" />
            </g>
        </svg>
        <span className="text-2xl font-bold text-[#0A2540]">Future Compass</span>
    </div>
);


const LoginPage: React.FC<{ onLogin: (role: string) => void; onClose: () => void }> = ({ onLogin, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('counselor');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }
        setError('');
        // In a real app, you'd verify credentials here.
        onLogin(role);
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="relative w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl">
                 <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-slate-800">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                 </button>
                <div className="text-center">
                   <Logo />
                    <h2 className="mt-4 text-2xl font-semibold text-slate-700">
                        Welcome Back
                    </h2>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="role" className="block text-sm font-medium text-slate-700">I am a</label>
                        <select
                            id="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full px-3 py-2 mt-1 text-slate-900 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="counselor">Counselor</option>
                            <option value="student">Student</option>
                            <option value="parent">Parent</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 mt-1 text-slate-900 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="password"className="block text-sm font-medium text-slate-700">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 mt-1 text-slate-900 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="••••••••"
                        />
                    </div>
                    {error && <p className="text-sm text-red-600 text-center">{error}</p>}
                    <div>
                        <button
                            type="submit"
                            className="w-full px-4 py-3 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-colors"
                        >
                            Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;