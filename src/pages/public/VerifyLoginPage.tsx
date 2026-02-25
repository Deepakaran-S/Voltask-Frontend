import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { KeyRound, Loader2 } from 'lucide-react';
import { verifyLogin } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const VerifyLoginPage: React.FC = () => {
    const navigate = useNavigate();
    const { login: setAuth, isAuthenticated } = useAuth();
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const email = sessionStorage.getItem('pending_email') ?? '';

    useEffect(() => {
        if (isAuthenticated) navigate('/dashboard', { replace: true });
    }, [isAuthenticated, navigate]);

    // If no pending email, redirect back to login
    useEffect(() => {
        if (!email) navigate('/login', { replace: true });
    }, [email, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { access_token } = await verifyLogin(email, otp);
            sessionStorage.removeItem('pending_email');
            await setAuth(access_token);
            showToast('Login successful!', 'success');
            navigate('/dashboard');
        } catch {
            showToast('Invalid or expired OTP. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-14 h-14 bg-[rgba(59,130,246,0.15)] rounded-full flex items-center justify-center">
                        <KeyRound size={26} className="text-[#3b82f6]" />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Check your email</h1>
                    <p className="text-sm text-[#8b949e]">
                        We sent a 6-digit code to<br />
                        <span className="text-[#e6edf3] font-medium">{email}</span>
                    </p>
                </div>

                <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7">


                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-[#8b949e] mb-1.5">Verification code</label>
                            <input
                                type="text"
                                inputMode="numeric"
                                pattern="\d{4,8}"
                                maxLength={8}
                                required
                                placeholder="••••••"
                                value={otp}
                                onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                                className="w-full bg-[#0d1117] border border-[#21262d] rounded-md px-4 py-3 text-[#e6edf3] text-lg text-center tracking-[0.4em] placeholder-[#30363d] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[rgba(59,130,246,0.15)] transition-all font-mono"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || otp.length < 4}
                            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] disabled:opacity-50 text-white font-medium py-2.5 rounded-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-none"
                        >
                            {loading && <Loader2 size={15} className="animate-spin" />}
                            {loading ? 'Verifying…' : 'Verify & Sign in'}
                        </button>
                    </form>

                    <p className="text-center text-xs text-[#6e7681] mt-5">
                        Didn't receive a code?{' '}
                        <Link to="/login" className="text-[#3b82f6] hover:underline no-underline">Try again</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VerifyLoginPage;
