import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import {
    User, Mail, Phone, MapPin, Briefcase, Shield,
    Activity, Clock, Pencil, Trash2,
} from 'lucide-react';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import { deleteAccount } from '../../api/users';

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value?: string }> = ({ icon, label, value }) => (
    <div className="flex flex-col gap-0.5 py-3 border-b border-[#21262d] last:border-0">
        <span className="text-[11px] text-[#6e7681] uppercase tracking-wider flex items-center gap-1.5">
            <span className="opacity-70">{icon}</span>{label}
        </span>
        <span className="text-sm text-[#e6edf3] font-medium">{value || '—'}</span>
    </div>
);

const ProfilePage: React.FC = () => {
    const { user, logout } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleDelete = async () => {
        if (window.confirm('Are you sure? This action cannot be undone.')) {
            try {
                await deleteAccount();
                showToast('Account deleted successfully. We\'re sorry to see you go!', 'info');
                logout();
                navigate('/login');
            } catch {
                showToast('Failed to delete account. Please contact support.', 'error');
            }
        }
    };

    const formatDate = (d?: string) => {
        if (!d) return '—';
        try { return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); }
        catch { return d; }
    };

    if (!user) return null;

    return (
        <div>
            {/* Header */}
            <div className="mb-7">
                <h1 className="text-[26px] font-bold text-[#e6edf3]">Profile</h1>
                <p className="text-sm text-[#8b949e] mt-0.5">Manage your account settings and preferences</p>
            </div>

            {/* Profile header card */}
            <div className="bg-[#1a2030] border border-[#21262d] rounded-xl p-6 mb-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Avatar name={user.name} size="lg" />
                    <div>
                        <h2 className="text-xl font-bold text-[#e6edf3]">{user.name}</h2>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-[#6e7681]">{user.role}</span>
                        </div>
                        <p className="text-xs text-[#8b949e] mt-1 flex items-center gap-1">
                            <Clock size={11} /> Joined {formatDate(user.created_at)}
                        </p>
                    </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1e2638] hover:bg-[#252d40] border border-[#30363d] rounded-md text-sm text-[#e6edf3] cursor-pointer transition-all">
                    <Pencil size={14} /> Edit Profile
                </button>
            </div>

            <div className="grid grid-cols-2 gap-5 mb-5">
                {/* Personal Information */}
                <div className="bg-[#1a2030] border border-[#21262d] rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-[#e6edf3] mb-4">Personal Information</h3>
                    <div className="grid grid-cols-2 gap-x-6">
                        <InfoRow icon={<User size={11} />} label="First Name" value={user.name.split(' ')[0]} />
                        <InfoRow icon={<User size={11} />} label="Last Name" value={user.name.split(' ').slice(1).join(' ')} />
                    </div>
                    <InfoRow icon={<Mail size={11} />} label="Email Address" value={user.email} />
                    <InfoRow icon={<Phone size={11} />} label="Phone Number" value={user.phone} />
                    <InfoRow icon={<MapPin size={11} />} label="Location" value={user.location} />
                </div>

                {/* Work Information */}
                <div className="bg-[#1a2030] border border-[#21262d] rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-[#e6edf3] mb-4">Work Information</h3>
                    <div className="py-3 border-b border-[#21262d]">
                        <span className="text-[11px] text-[#6e7681] uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                            <Shield size={11} /> Role
                        </span>
                        <Badge variant={user.role} />
                    </div>
                    <InfoRow icon={<Briefcase size={11} />} label="Department" value={user.department} />
                    <div className="py-3 border-b border-[#21262d]">
                        <span className="text-[11px] text-[#6e7681] uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                            <Activity size={11} /> Account Status
                        </span>
                        <Badge variant={user.is_active ? 'active' : 'inactive'} />
                    </div>
                    <InfoRow icon={<Clock size={11} />} label="Last Login" value={user.last_login ? formatDate(user.last_login) : 'Today'} />
                </div>
            </div>

            {/* Bio */}
            {user.bio !== undefined && (
                <div className="bg-[#1a2030] border border-[#21262d] rounded-xl p-6 mb-5">
                    <h3 className="text-sm font-semibold text-[#e6edf3] mb-3">Bio</h3>
                    <textarea
                        readOnly
                        defaultValue={user.bio || ''}
                        placeholder="No bio yet."
                        rows={3}
                        className="w-full bg-[#0d1117] border border-[#21262d] rounded-md px-3 py-2.5 text-sm text-[#8b949e] outline-none resize-none placeholder-[#6e7681]"
                    />
                </div>
            )}

            {/* Danger Zone */}
            <div className="bg-[#1a2030] border border-[rgba(239,68,68,0.2)] rounded-xl p-6">
                <h3 className="text-sm font-semibold text-[#ef4444] mb-1.5">Danger Zone</h3>
                <p className="text-xs text-[#6e7681] mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                <button
                    onClick={handleDelete}
                    className="text-[#ef4444] text-sm font-medium border-none bg-transparent cursor-pointer hover:underline flex items-center gap-1.5"
                >
                    <Trash2 size={14} /> Delete Account
                </button>
            </div>
        </div>
    );
};

export default ProfilePage;
