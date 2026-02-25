import React from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Users, BarChart3, ArrowRight, Zap } from 'lucide-react';

const features = [
    {
        icon: CheckSquare,
        title: 'Task Management',
        desc: 'Create, assign, and track tasks with powerful filtering and sorting options.',
    },
    {
        icon: Users,
        title: 'Team Collaboration',
        desc: 'Assign tasks to team members and manage your team permissions with ease.',
    },
    {
        icon: BarChart3,
        title: 'Analytics',
        desc: "Get insights into your team's productivity and analyze your project progress.",
    },
];

const HomePage: React.FC = () => (
    <div className="min-h-[calc(100vh-57px)] flex flex-col">
        {/* Hero */}
        <section className="relative flex flex-col items-center text-center px-10 pt-20 pb-16 w-full overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#3b82f6] opacity-[0.03] blur-[120px] pointer-events-none rounded-full" />

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                <div className="inline-flex items-center gap-2 bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] rounded-full px-4 py-1.5 text-[#3b82f6] text-xs font-semibold mb-10 tracking-wide animate-fade-in">
                    <Zap size={13} strokeWidth={2.5} /> Multi-tenant SaaS Task Manager
                </div>
                <h1 className="text-6xl font-black text-[#e6edf3] leading-[1.1] mb-6 tracking-tight">
                    Manage your tasks<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#60a5fa]">with absolute clarity</span>
                </h1>
                <p className="text-[#8b949e] text-lg max-w-xl mb-10 leading-relaxed font-medium">
                    A high-performance task management platform engineered for teams that demand <span className="text-[#e6edf3]">simplicity</span> and <span className="text-[#e6edf3]">precision</span>.
                </p>
                <div className="flex items-center gap-4">
                    <Link to="/register"
                        className="bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold px-7 py-3 rounded-lg text-sm flex items-center gap-2.5 no-underline transition-all hover:-translate-y-1 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]">
                        Get Started <ArrowRight size={17} strokeWidth={2.5} />
                    </Link>
                    <a href="#features"
                        className="text-[#8b949e] hover:text-[#e6edf3] font-semibold px-7 py-3 rounded-lg text-sm no-underline transition-all border border-[#21262d] hover:border-[#30363d] bg-[rgba(255,255,255,0.02)]">
                        Explore Features
                    </a>
                </div>
            </div>
        </section>

        {/* Features */}
        <section id="features" className="w-full px-10 pb-20 relative">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="group relative bg-[#1a2030] border border-[#21262d] rounded-2xl p-8 hover:border-[#30363d] transition-all hover:-translate-y-2 flex flex-col items-center text-center aspect-square justify-center overflow-hidden">
                        {/* Card Hover Glow */}
                        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(59,130,246,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="relative z-10 w-14 h-14 bg-[rgba(59,130,246,0.12)] border border-[rgba(59,130,246,0.1)] rounded-xl flex items-center justify-center text-[#3b82f6] mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                            <Icon size={28} strokeWidth={2} />
                        </div>
                        <h3 className="relative z-10 text-lg font-bold text-[#e6edf3] mb-3 group-hover:text-[#3b82f6] transition-colors">{title}</h3>
                        <p className="relative z-10 text-sm text-[#6e7681] leading-relaxed px-1 font-medium">{desc}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* CTA Banner */}
        <section className="w-full px-10 pb-32">
            <div className="max-w-4xl mx-auto relative bg-gradient-to-br from-[#1a2030] to-[#161b22] border border-[#21262d] rounded-[2rem] p-12 text-center overflow-hidden shadow-2xl">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#3b82f6] opacity-[0.05] blur-[60px] rounded-full" />
                <div className="relative z-10">
                    <h2 className="text-3xl font-black text-[#e6edf3] mb-4">Ready to accelerate your workflow?</h2>
                    <p className="text-base text-[#8b949e] mb-10 max-w-lg mx-auto font-medium">Join the next generation of teams managing tasks with precision and speed.</p>
                    <Link to="/register"
                        className="bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold px-8 py-3.5 rounded-lg text-sm no-underline transition-all inline-block shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                        Get Started for Free
                    </Link>
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="w-full border-t border-[#21262d] py-5 text-center text-xs text-[#6e7681] mt-auto">
            © 2024 Voltask. All rights reserved.
        </footer>
    </div>
);

export default HomePage;
