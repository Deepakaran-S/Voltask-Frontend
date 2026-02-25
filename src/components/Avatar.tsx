import React from 'react';

interface AvatarProps {
    name: string;
    size?: 'sm' | 'md' | 'lg';
}

function initials(name: string) {
    return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-xl',
};

const Avatar: React.FC<AvatarProps> = ({ name, size = 'md' }) => (
    <div className={`${sizes[size]} rounded-full bg-[rgba(59,130,246,0.15)] text-[#3b82f6] flex items-center justify-center font-semibold flex-shrink-0`}>
        {initials(name)}
    </div>
);

export default Avatar;
