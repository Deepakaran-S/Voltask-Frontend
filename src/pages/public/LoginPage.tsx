import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { login } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    useEffect(() => {
        if (isAuthenticated) navigate('/dashboard', { replace: true });
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(form);
            sessionStorage.setItem('pending_email', form.email);
            showToast('Verification code sent to your email!', 'success');
            navigate('/verify-login');
        } catch {
            showToast('Invalid email or password.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const inputBase = "w-full bg-[#0d1117] border border-[#21262d] rounded-md pl-10 pr-4 py-2.5 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all";

    return (
        <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Welcome back</h1>
                    <p className="text-sm text-[#8b949e]">Sign in to your Voltask account</p>
                </div>

                <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7">


                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">Email address</label>
                            <div className="relative">
                                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input type="email" className={inputBase} placeholder="you@company.com" required
                                    value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">Password</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input type={showPw ? 'text' : 'password'} className={inputBase} placeholder="••••••••" required
                                    value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                                <button type="button" onClick={() => setShowPw(v => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6e7681] hover:text-[#8b949e] bg-transparent border-none cursor-pointer">
                                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Link to="/forgot-password" className="text-xs text-[#3b82f6] hover:underline no-underline">
                                Forgot password?
                            </Link>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 text-white font-medium py-2.5 rounded-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-none mt-2">
                            {loading && <Loader2 size={15} className="animate-spin" />}
                            {loading ? 'Signing in…' : 'Sign in'}
                        </button>
                    </form>

                    <p className="text-center text-xs text-[#6e7681] mt-5">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-[#3b82f6] hover:underline no-underline">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
