import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Loader2, Building } from 'lucide-react';
import { register } from '../../api/auth';
import { useToast } from '../../context/ToastContext';

const RegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', company_name: '' });
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register(form);
            sessionStorage.setItem('pending_email', form.email);
            showToast('Account created! Verification code sent.', 'success');
            navigate('/verify-email');
        } catch {
            showToast('Registration failed. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const inputBase = "w-full bg-[#0d1117] border border-[#21262d] rounded-md pl-10 pr-4 py-2.5 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all";

    return (
        <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Create account</h1>
                    <p className="text-sm text-[#8b949e]">Get started with Voltask for free</p>
                </div>
                <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7">

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {[
                            { key: 'name', label: 'Full name', icon: User, placeholder: 'John Doe', type: 'text' },
                            { key: 'company_name', label: 'Company Name', icon: Building, placeholder: 'Acme Corp', type: 'text' },
                            { key: 'email', label: 'Email address', icon: Mail, placeholder: 'you@company.com', type: 'email' },
                            { key: 'password', label: 'Password', icon: Lock, placeholder: '••••••••', type: 'password' },
                        ].map(({ key, label, icon: Icon, placeholder, type }) => (
                            <div key={key}>
                                <label className="block text-xs font-medium text-[#8b949e] mb-1.5">{label}</label>
                                <div className="relative">
                                    <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                    <input type={type} className={inputBase} placeholder={placeholder} required
                                        value={(form as Record<string, string>)[key]}
                                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                                </div>
                            </div>
                        ))}
                        <button type="submit" disabled={loading}
                            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 text-white font-medium py-2.5 rounded-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-none mt-2">
                            {loading && <Loader2 size={15} className="animate-spin" />}
                            {loading ? 'Creating account…' : 'Create account'}
                        </button>
                    </form>
                    <p className="text-center text-xs text-[#6e7681] mt-5">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#3b82f6] hover:underline no-underline">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
