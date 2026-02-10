import React from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
            {/* Background Gradient Mesh */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1400px] pointer-events-none">
                <div className="absolute top-0 left-[10%] w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full mix-blend-multiply" />
                <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] bg-violet-500/10 blur-[100px] rounded-full mix-blend-multiply" />
            </div>

            <Container className="relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-sm font-bold tracking-wide text-blue-700 mb-8 uppercase animate-fade-in-up">
                        Future-Ready IT Services
                    </div>

                    <h1 className="text-5xl lg:text-[5rem] font-extrabold tracking-tight text-[#0B0F14] mb-8 leading-[1.1] animate-fade-in-up delay-100">
                        Secure, Scalable AI and <br className="hidden md:block" />
                        <span className="text-blue-600">Cloud Data Solutions</span> <br className="hidden md:block" />
                        for Modern Businesses
                    </h1>

                    <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-200">
                        Leverage cutting-edge infrastructure, data center expertise, and effortless cloud migration. Built for visionaries, trusted by businesses worldwide.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
                        <Button size="lg" href="/contact" className="w-full sm:w-auto px-10 h-14 text-lg font-semibold shadow-lg shadow-blue-500/20">
                            Transform Your Data Today
                        </Button>
                    </div>
                </div>

                {/* DC Tech Style Feature Row (Optional, adding for "Section Utilization") */}
                <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto animate-fade-in-up delay-500">
                    <div className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4 text-blue-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                            </svg>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Future-Ready</h3>
                        <p className="text-sm text-gray-500">Build AI ready infrastructure</p>
                    </div>
                    <div className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4 text-blue-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                            </svg>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Resilient</h3>
                        <p className="text-sm text-gray-500">Reliable Cloud and Data Center Solutions</p>
                    </div>
                    <div className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4 text-blue-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Robust</h3>
                        <p className="text-sm text-gray-500">End to end Data Solutions</p>
                    </div>
                </div>
            </Container>
        </section>
    );
}
