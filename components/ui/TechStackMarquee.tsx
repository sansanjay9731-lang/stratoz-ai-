"use client";

import { Container } from '@/components/ui/Container';

interface PartnerItem {
    name: string;
    logo?: string;
}

interface PartnersMarqueeProps {
    items?: PartnerItem[];
    title?: string;
}

const defaultPartners = [
    { name: 'Google Cloud', logo: '/images/partners/google.webp' },
    { name: 'AWS', logo: '/images/partners/aws.png' },
    { name: 'Azure', logo: '/images/partners/azure.png' },
    { name: 'DigitalOcean', logo: '/images/partners/digitalocean.svg' },
    { name: 'Nutanix', logo: '/images/partners/nutanix.png' },
    { name: 'NetApp', logo: '/images/partners/netapp.png' },
    { name: 'OVHcloud', logo: '/images/partners/ovh.png' },
    { name: 'XCP-ng', logo: '/images/partners/xcpng.png' },
];

export function TechStackMarquee({ items = defaultPartners, title = "Trusted by Industry Leaders" }: PartnersMarqueeProps) {
    return (
        <section className="py-16 border-y border-gray-100 bg-white overflow-hidden relative">
            {/* Grid Pattern Background - matching DC Tech aesthetic */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

            <Container className="relative z-10">
                {title && (
                    <p className="text-center text-xs font-bold text-gray-400 mb-12 uppercase tracking-[0.2em]">
                        {title}
                    </p>
                )}

                <div className="relative flex overflow-x-hidden">
                    {/* Left/Right Fades for smooth infinite scroll */}
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-20"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-20"></div>

                    <div className="animate-scroll whitespace-nowrap flex gap-20 items-center">
                        {/* Duplicate for infinite loop (x4 for safety) */}
                        {[...items, ...items, ...items, ...items].map((item, i) => (
                            <div
                                key={i}
                                className="inline-flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 transform hover:scale-110 cursor-pointer px-4"
                            >
                                {item.logo ? (
                                    <img
                                        src={item.logo}
                                        alt={item.name}
                                        className="h-10 md:h-12 w-auto object-contain max-w-[140px]"
                                    />
                                ) : (
                                    <span className="text-2xl md:text-3xl font-bold text-gray-800 font-sans tracking-tight">
                                        {item.name}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
