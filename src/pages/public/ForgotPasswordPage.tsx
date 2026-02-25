import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Loader2 } from 'lucide-react';
import { forgotPassword } from '../../api/auth';
import { useToast } from '../../context/ToastContext';

const ForgotPasswordPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await forgotPassword(email);
            showToast('Reset code sent to your email!', 'success');
            navigate('/verify-reset-otp', { state: { email } });
        } catch (err: any) {
            showToast(err.response?.data?.detail || 'Failed to send reset code', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Reset password</h1>
                    <p className="text-sm text-[#8b949e]">We'll send a 6-digit code to your email</p>
                </div>
                <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7 shadow-xl">


                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">Email address</label>
                            <div className="relative">
                                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                                    className="w-full bg-[#0d1117] border border-[#21262d] rounded-md pl-10 pr-4 py-2.5 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all"
                                    placeholder="you@company.com" />
                            </div>
                        </div>
                        <button type="submit" disabled={loading}
                            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 text-white font-bold py-2.5 rounded-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-none shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                            {loading && <Loader2 size={15} className="animate-spin" />}
                            Send reset code
                        </button>
                    </form>

                    <p className="text-center text-xs text-[#6e7681] mt-6">
                        <Link to="/login" className="text-[#3b82f6] hover:underline no-underline font-medium">← Back to login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
