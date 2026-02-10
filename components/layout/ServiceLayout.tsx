import React from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { CTA } from '@/components/CTA';

interface ServiceLayoutProps {
    title: string;
    subtitle: string;
    description: string;
    tagline?: string;
    children: React.ReactNode;
    heroImage?: string;
}

export function ServiceLayout({ title, subtitle, description, tagline, children }: ServiceLayoutProps) {
    return (
        <main className="bg-[#0B0F14] min-h-screen">
            {/* Standardized Hero Section - Dark Mode */}
            <div className="pt-48 pb-32 relative overflow-hidden bg-[#0B0F14] border-b border-white/5">
                {/* Background Pattern */}
                <div className="absolute inset-0 z-0 opacity-[0.2]" style={{ backgroundImage: 'radial-gradient(#3B82F6 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0F14]/50 to-[#0B0F14] z-0"></div>

                <Container className="relative z-10">
                    <div className="max-w-5xl mx-auto text-center">
                        {tagline && (
                            <div className="text-blue-400 font-mono font-bold uppercase tracking-[0.2em] text-sm mb-6 animate-fade-in-up">
                                {tagline}
                            </div>
                        )}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-8 shadow-sm backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                            {subtitle}
                        </div>
                        <h1 className="text-7xl lg:text-9xl font-black text-white mb-8 tracking-tighter leading-[1] drop-shadow-2xl">
                            {title}
                        </h1>
                        <p className="text-xl lg:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto mb-12 font-medium">
                            {description}
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                            <Button size="lg" href="/contact" className="w-full sm:w-auto px-8 shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 transition-all">
                                Schedule Consultation
                            </Button>
                            <Button size="lg" variant="outline" href="#features" className="w-full sm:w-auto px-8 border-white/20 text-white hover:bg-white/5 backdrop-blur-sm">
                                Explore Capabilities
                            </Button>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Standardized Content Area */}
            <div className="pb-24">
                <Container>
                    {children}
                </Container>
            </div>

            <CTA />
        </main>
    );
}
