import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const PublicLayout: React.FC = () => (
    <div className="min-h-screen bg-[#0d1117]">
        <header className="sticky top-0 z-50 border-b border-[#21262d] bg-[rgba(13,17,23,0.85)] backdrop-blur-md">
            <div className="w-full px-8 py-3.5 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-[#e6edf3] font-bold text-[16px] no-underline">
                    <div className="w-7 h-7 bg-[#3b82f6] rounded-[6px] flex items-center justify-center text-white">
                        <Zap size={15} />
                    </div>
                    Voltask
                </Link>
                <nav className="flex items-center gap-6">

                    <Link to="/login" className="text-[#8b949e] text-sm px-3 py-1.5 rounded-md hover:bg-[#1a2030] hover:text-[#e6edf3] transition-all no-underline">Login</Link>
                    <Link to="/register" className="bg-[#3b82f6] text-white text-sm px-3 py-1.5 rounded-md hover:bg-[#2563eb] transition-all no-underline font-medium">
                        Get Started →
                    </Link>
                </nav>
            </div>
        </header>
        <main><Outlet /></main>
    </div>
);

export default PublicLayout;
