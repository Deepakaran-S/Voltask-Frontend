import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { verifyResetOtp } from '../../api/auth';
import { useToast } from '../../context/ToastContext';

const VerifyResetOtpPage: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email || '';

    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            showToast('Email is missing. Please restart the process.', 'error');
            return;
        }

        setLoading(true);
        try {
            const { reset_token } = await verifyResetOtp(email, otp);
            showToast('Code verified! You can now reset your password.', 'success');
            navigate('/reset-password', { state: { reset_token } });
        } catch (err: any) {
            showToast(err.response?.data?.detail || 'Invalid or expired code', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (!email) {
        return (
            <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4 text-center">
                <div className="max-w-sm">
                    <p className="text-[#8b949e] mb-4">No email found for verification.</p>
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
                    <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Verify code</h1>
                    <p className="text-sm text-[#8b949e]">Enter the 6-digit code sent to <strong>{email}</strong></p>
                </div>
                <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7 shadow-xl">


                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">6-digit Code</label>
                            <div className="relative">
                                <ShieldCheck size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                                <input
                                    type="text"
                                    required
                                    maxLength={6}
                                    value={otp}
                                    onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                                    className="w-full bg-[#0d1117] border border-[#21262d] rounded-md pl-10 pr-4 py-2.5 text-[#e6edf3] text-sm tracking-[0.5em] font-mono placeholder-[#6e7681] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all"
                                    placeholder="000000"
                                />
                            </div>
                        </div>
                        <button type="submit" disabled={loading || otp.length < 6}
                            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 text-white font-bold py-2.5 rounded-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-none shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                            {loading && <Loader2 size={15} className="animate-spin" />}
                            Verify Code
                        </button>
                    </form>

                    <p className="text-center text-xs text-[#6e7681] mt-6">
                        Didn't get the code? <Link to="/forgot-password" title="Go back to forgot password"
                            className="text-[#3b82f6] hover:underline no-underline font-medium">Try again</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VerifyResetOtpPage;
