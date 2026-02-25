import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Loader2, ShieldCheck } from 'lucide-react';
import { changePassword } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const ChangePasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const { login: setAuth } = useAuth();
    const { showToast } = useToast();
    const [form, setForm] = useState({ old_password: '', new_password: '', confirm_password: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (form.new_password.length < 6) {
            showToast('New password must be at least 6 characters.', 'error');
            return;
        }
        if (form.new_password !== form.confirm_password) {
            showToast('Passwords do not match.', 'error');
            return;
        }

        setLoading(true);
        try {
            await changePassword(form.old_password, form.new_password);
            showToast('Password changed successfully!', 'success');
            const token = localStorage.getItem('token');
            if (token) {
                await setAuth(token);
            }
            navigate('/dashboard', { replace: true });
        } catch {
            showToast('Failed to change password. Check your current password.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const inputCls = "w-full bg-[#0d1117] border border-[#21262d] rounded-md pl-10 pr-4 py-2.5 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all";

    return (
        <div className="min-h-screen bg-[#0d1117] flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-14 h-14 bg-[rgba(59,130,246,0.15)] rounded-full flex items-center justify-center">
                        <ShieldCheck size={26} className="text-[#3b82f6]" />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Change Your Password</h1>
                    <p className="text-sm text-[#8b949e]">
                        You're using a temporary password.<br />
                        Please set a new password to continue.
                    </p>
                </div>

                <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7">


                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Current Password */}
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">Current Password</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input
                                    type="password"
                                    required
                                    placeholder="Your temporary password"
                                    value={form.old_password}
                                    onChange={e => setForm(f => ({ ...f, old_password: e.target.value }))}
                                    className={inputCls}
                                />
                            </div>
                        </div>

                        {/* New Password */}
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">New Password</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={form.new_password}
                                    onChange={e => setForm(f => ({ ...f, new_password: e.target.value }))}
                                    className={inputCls}
                                />
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">Confirm New Password</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={form.confirm_password}
                                    onChange={e => setForm(f => ({ ...f, confirm_password: e.target.value }))}
                                    className={inputCls}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 text-white font-medium py-2.5 rounded-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-none"
                        >
                            {loading && <Loader2 size={15} className="animate-spin" />}
                            {loading ? 'Updating…' : 'Set New Password'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ChangePasswordPage;
