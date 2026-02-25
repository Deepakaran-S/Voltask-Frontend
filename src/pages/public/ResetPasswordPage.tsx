import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Loader2 } from 'lucide-react';
import { resetPassword } from '../../api/auth';
import { useToast } from '../../context/ToastContext';

const ResetPasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Token now comes from VerifyResetOtpPage navigation state
    const token = location.state?.reset_token || '';

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token) {
            showToast('Session expired. Please restart the forgot password process.', 'error');
            return;
        }

        if (password.length < 6) {
            showToast('Password must be at least 6 characters', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }

        setLoading(true);
        try {
            await resetPassword(token, password);
            showToast('Password reset successful! Please login.', 'success');
            navigate('/login');
        } catch (err: any) {
            showToast(err.response?.data?.detail || 'Failed to reset password', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4 text-center">
                <div className="max-w-sm">
                    <p className="text-[#8b949e] mb-4">Reset session invalid or expired.</p>
                    <Link to="/forgot-password" title="Go back to forgot password"
                        className="text-[#3b82f6] hover:underline no-underline font-medium">
                        Restart reset process
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Set new password</h1>
                    <p className="text-sm text-[#8b949e]">Your identity is verified. Enter your new password below.</p>
                </div>
                <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7 shadow-xl">


                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">New password</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                                    className="w-full bg-[#0d1117] border border-[#21262d] rounded-md pl-10 pr-4 py-2.5 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all"
                                    placeholder="••••••••" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">Confirm password</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                                    className="w-full bg-[#0d1117] border border-[#21262d] rounded-md pl-10 pr-4 py-2.5 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all"
                                    placeholder="••••••••" />
                            </div>
                        </div>
                        <button type="submit" disabled={loading}
                            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 text-white font-bold py-2.5 rounded-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-none shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                            {loading && <Loader2 size={15} className="animate-spin" />}
                            Update Password
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
