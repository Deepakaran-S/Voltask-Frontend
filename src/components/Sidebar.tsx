import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, CheckSquare, Users, User,
    LogOut, Sun, Moon, Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
    collapsed: boolean;
    onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [darkMode, setDarkMode] = useState(true);

    const handleLogout = () => { logout(); navigate('/login'); };

    const navItems = [
        { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
        { to: '/dashboard/tasks', label: 'Tasks', icon: CheckSquare },
        ...(user?.role === 'admin' ? [{ to: '/dashboard/users', label: 'Users', icon: Users }] : []),
        { to: '/dashboard/profile', label: 'Profile', icon: User },
    ];

    const linkBase = `flex items-center gap-[10px] px-[10px] py-[10px] rounded-md text-[14px] font-medium text-[#8b949e] transition-all duration-200 hover:bg-[#1a2030] hover:text-[#e6edf3] overflow-hidden whitespace-nowrap`;
    const linkActive = `bg-[#1a2030] text-[#e6edf3]`;

    return (
        <aside
            className={`flex flex-col justify-between py-5 border-r border-[#21262d] bg-[#0d1117] sticky top-0 h-screen flex-shrink-0 transition-all duration-200 overflow-hidden ${collapsed ? 'w-[60px]' : 'w-[200px]'}`}
        >
            {/* Top section */}
            <div className="overflow-hidden">
                {/* Logo */}
                <div
                    onClick={onToggle}
                    className="flex items-center gap-[10px] px-4 pb-5 border-b border-[#21262d] mb-3 cursor-pointer overflow-hidden"
                >
                    <div className="w-[30px] h-[30px] bg-[#3b82f6] rounded-[7px] flex items-center justify-center text-white flex-shrink-0">
                        <Zap size={16} />
                    </div>
                    {!collapsed && <span className="text-[16px] font-bold text-[#e6edf3] whitespace-nowrap">Voltask</span>}
                </div>

                {/* Nav */}
                <nav className="flex flex-col gap-0.5 px-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.exact}
                            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`}
                        >
                            <span className="flex-shrink-0 flex items-center"><item.icon size={18} /></span>
                            {!collapsed && <span>{item.label}</span>}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Bottom section */}
            <div className="border-t border-[#21262d] pt-3 overflow-hidden px-2 flex flex-col gap-0.5">
                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`${linkBase} w-full text-left cursor-pointer bg-transparent border-none font-[inherit]`}
                >
                    <span className="flex-shrink-0 flex items-center">
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </span>
                    {!collapsed && <span>Theme</span>}
                </button>
                <button
                    onClick={handleLogout}
                    className={`${linkBase} w-full text-left cursor-pointer bg-transparent border-none font-[inherit] hover:bg-[rgba(239,68,68,0.15)] hover:text-[#ef4444]`}
                >
                    <span className="flex-shrink-0 flex items-center"><LogOut size={18} /></span>
                    {!collapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
