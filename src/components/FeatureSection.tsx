import React from 'react';
import { ClipboardCheck, ShieldCheck, Building2, type LucideIcon } from 'lucide-react';

interface Feature {
    icon: LucideIcon;
    title: string;
    desc: string;
}

const features: Feature[] = [
    {
        icon: ClipboardCheck,
        title: 'Smart Task Control',
        desc: 'Create, assign, and manage tasks across your organization with priority levels, due dates, and real-time status tracking — all within a structured workflow system.',
    },
    {
        icon: ShieldCheck,
        title: 'Role-Based Team Access',
        desc: 'Define Admin, Manager, and Member roles with granular permissions. Ensure secure collaboration through controlled visibility and structured access management.',
    },
    {
        icon: Building2,
        title: 'Secure Company Workspaces',
        desc: 'Each organization operates within its own isolated environment, ensuring complete data separation, enhanced security, and scalable multi-tenant architecture.',
    },
];

const FeatureCard: React.FC<Feature> = ({ icon: Icon, title, desc }) => (
    <div className="group relative bg-[rgba(255,255,255,0.05)] backdrop-blur-lg border border-[rgba(255,255,255,0.1)] rounded-[16px] p-6 transition-all duration-300 hover:-translate-y-[6px] hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)] flex flex-col items-center text-center aspect-square justify-center overflow-hidden">
        {/* Animated Glow on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(59,130,246,0.1)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Icon Container */}
        <div className="relative z-10 w-14 h-14 bg-blue-500/10 rounded-full flex items-center justify-center text-[#3b82f6] mb-6 shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all duration-300">
            <Icon size={28} strokeWidth={2.2} />
        </div>

        {/* Text Content */}
        <h3 className="relative z-10 text-[18px] font-bold text-[#e6edf3] mb-3 group-hover:text-white transition-colors">
            {title}
        </h3>
        <p className="relative z-10 text-[14px] text-[#8b949e] leading-relaxed font-medium group-hover:text-[#c9d1d9] transition-colors">
            {desc}
        </p>
    </div>
);

const FeatureSection: React.FC = () => (
    <section id="features" className="w-full px-10 pb-20 relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) => (
                <FeatureCard key={f.title} {...f} />
            ))}
        </div>
    </section>
);

export default FeatureSection;
