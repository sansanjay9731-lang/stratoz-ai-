import React from 'react';
import { Container } from '@/components/ui/Container';

export function WhoWeAre() {
    return (
        <section className="py-24 bg-[#0B0F14] border-b border-white/5">
            <Container>
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-sm font-bold text-[#3B82F6] uppercase tracking-widest mb-4">Who We Are</h2>
                        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                            A Global Tech & Compliance <br />
                            <span className="text-gray-500">Advisory Firm.</span>
                        </h3>
                        <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
                            <p>
                                Stratoz AI is not just another SaaS vendor. We are your long-term partners in building a resilient digital enterprise.
                            </p>
                            <p>
                                Modeled after the world’s leading consultancy practices, we bring together deep regulatory expertise, practical technology implementation, and AI-enabled governance tools to solve your most complex challenges.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                            <div>
                                <div className="text-3xl font-bold text-white mb-1">50+</div>
                                <div className="text-sm text-gray-500">Enterprise Clients</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white mb-1">10+</div>
                                <div className="text-sm text-gray-500">Global Partners</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white mb-1">100%</div>
                                <div className="text-sm text-gray-500">Audit Success</div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-[#3B82F6] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />
                        <div className="relative z-10 bg-[#151A21] rounded-2xl border border-white/5 p-8 lg:p-12">
                            <blockquote className="text-xl lg:text-2xl text-white font-light italic mb-8">
                                "Stratoz AI helped us navigate the DPDP maze not just with tools, but with true consultative wisdom. They are an extension of our governance team."
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full" />
                                <div>
                                    <div className="text-white font-bold">Chief Information Security Officer</div>
                                    <div className="text-gray-500 text-sm">FinTech Unicorn, India</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
