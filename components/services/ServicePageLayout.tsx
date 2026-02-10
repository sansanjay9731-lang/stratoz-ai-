import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

interface ServicePageLayoutProps {
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    benefits: { title: string; description: string }[];
    ctaText?: string;
    children?: React.ReactNode;
    heroImage?: string;
}

export function ServicePageLayout({
    title,
    subtitle,
    description,
    features,
    benefits,
    ctaText = 'Book a Consultation',
    children,
    heroImage
}: ServicePageLayoutProps) {
    return (
        <div className="bg-[#0B0F14] pb-24">
            {/* Header */}
            <section className="relative pt-20 pb-32 overflow-hidden border-b border-white/5">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#151A21] to-transparent pointer-events-none" />
                <div className="absolute top-20 right-20 w-96 h-96 bg-[#3B82F6] opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />

                <Container className="relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-sm font-medium text-[#3B82F6] mb-6">
                                Service Overview
                            </div>
                            <h1 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tighter">
                                {title}
                            </h1>
                            <p className="text-xl text-gray-400 leading-relaxed mb-10">
                                {subtitle}
                            </p>
                            <div className="flex gap-4">
                                <Button size="lg" href="/contact">{ctaText}</Button>
                                <Button size="lg" variant="outline" href="/contact">Download Brochure</Button>
                            </div>
                        </div>

                        {heroImage && (
                            <div className="hidden lg:block relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                                <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-[#151A21]">
                                    <Image
                                        src={heroImage}
                                        alt={title}
                                        width={800}
                                        height={600}
                                        className="object-cover w-full h-full transform transition duration-500 hover:scale-105"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </Container>
            </section>

            {/* Main Content */}
            <Container>
                <div className="grid lg:grid-cols-3 gap-16 mb-24">
                    {/* Left Column: Description & Features */}
                    <div className="lg:col-span-2 space-y-16">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6">What We Offer</h2>
                            <div className="prose prose-invert max-w-none text-gray-400">
                                <p className="whitespace-pre-line">{description}</p>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-white mb-8">Key Deliverables</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {features.map((feature) => (
                                    <div key={feature} className="flex items-start gap-3 p-4 rounded-lg bg-[#151A21] border border-white/5">
                                        <CheckCircleIcon className="w-6 h-6 text-[#3B82F6] flex-shrink-0" />
                                        <span className="text-gray-300 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-white mb-8">Why It Matters</h2>
                            <div className="space-y-6">
                                {benefits.map((benefit) => (
                                    <div key={benefit.title} className="border-l-2 border-[#3B82F6] pl-6 py-2">
                                        <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                                        <p className="text-gray-400">{benefit.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-8">
                            <div className="p-8 rounded-2xl bg-[#151A21] border border-white/10">
                                <h3 className="text-xl font-bold text-white mb-4">Ready to get started?</h3>
                                <p className="text-sm text-gray-400 mb-6">
                                    Speak with a senior consultant today to discuss your specific requirements.
                                </p>
                                <Button className="w-full" href="/contact">Schedule Call</Button>
                            </div>

                            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#151A21] to-[#0B0F14] border border-white/10">
                                <h3 className="text-lg font-semibold text-white mb-4">Related Services</h3>
                                <ul className="space-y-3">
                                    <li><a href="/services/audits" className="text-gray-400 hover:text-[#3B82F6] block transition-colors">Compliance Audits</a></li>
                                    <li><a href="/services/training" className="text-gray-400 hover:text-[#3B82F6] block transition-colors">Employee Training</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Sections (Children) */}
                {children && (
                    <div className="border-t border-white/10 pt-24">
                        {children}
                    </div>
                )}
            </Container>
        </div>
    );
}
