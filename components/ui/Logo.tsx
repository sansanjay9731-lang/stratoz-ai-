import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';

export function Logo({ className, variant = 'light' }: { className?: string; variant?: 'light' | 'dark' }) {
    return (
        <Link href="/" className={clsx("flex items-center group", className)}>
            <div className="relative w-[180px] sm:w-[240px] lg:w-[600px] aspect-[5/1] flex-shrink-0 transition-all duration-700 ease-in-out">
                <Image
                    src="/images/logo-official-refined.png"
                    alt="Stratoz AI"
                    fill
                    className={clsx(
                        "object-contain transition-all duration-700 ease-in-out drop-shadow-[0_0_35px_rgba(59,130,246,0.15)]",
                        // Standard inversion: Turn black text to white while preserving icon hue.
                        variant === 'dark' && "invert hue-rotate-180 brightness-125"
                    )}
                    priority
                    sizes="(max-width: 640px) 180px, (max-width: 1024px) 240px, 600px"
                />
            </div>
        </Link>
    );
}
