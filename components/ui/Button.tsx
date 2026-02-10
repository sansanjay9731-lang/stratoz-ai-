import React from 'react';
import clsx from 'clsx';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'premium';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
}

export function Button({
    className,
    variant = 'primary',
    size = 'md',
    href,
    children,
    ...props
}: ButtonProps) {
    const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0F14] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

    const variants = {
        primary: 'bg-[#2563EB] text-white hover:bg-blue-600 focus:ring-blue-500 shadow-lg shadow-blue-500/20',
        secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/10 backdrop-blur-md',
        outline: 'border border-white/20 text-white hover:bg-white/5',
        ghost: 'text-gray-400 hover:text-white hover:bg-white/5',
        premium: 'bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#2563EB] bg-[length:200%_auto] text-white shadow-xl shadow-blue-500/30 hover:bg-right border border-white/20 hover:border-white/40 tracking-wide uppercase text-xs font-black',
    };

    const sizes = {
        sm: 'h-9 px-4 text-xs tracking-wider uppercase font-bold',
        md: 'h-11 px-6 text-sm font-semibold',
        lg: 'h-14 px-10 text-base font-bold tracking-tight',
    };

    const styles = clsx(baseStyles, variants[variant], sizes[size], className);

    if (href) {
        return (
            <Link href={href} className={styles} tabIndex={undefined}>
                {children}
            </Link>
        );
    }

    return (
        <button className={styles} {...props}>
            {children}
        </button>
    );
}
