import React from 'react';
import { Container } from '@/components/ui/Container';
import { ServicesGrid } from '@/components/ServicesGrid';
import { CTA } from '@/components/CTA';

export default function ServicesIndexPage() {
    return (
        <div className="bg-[#0B0F14] min-h-screen pt-20 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

            <Container className="relative z-10 py-32 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-blue-400 mb-8 uppercase tracking-widest backdrop-blur-md animate-fade-in-up">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    Comprehensive Solutions
                </div>
                <h1 className="text-6xl lg:text-9xl font-black text-white mb-10 tracking-tighter leading-[0.9] drop-shadow-2xl">
                    Our AI <span className="text-blue-500">Services</span>
                </h1>
                <p className="text-xl lg:text-3xl text-gray-400 font-medium max-w-3xl mx-auto mb-12 leading-relaxed">
                    From autonomous infrastructure to compliance as code. Discover how Stratoz AI powers the modern enterprise.
                </p>
            </Container>

            <div className="relative z-10 pb-24">
                <ServicesGrid />
            </div>

            <CTA />
        </div>
    );
}
