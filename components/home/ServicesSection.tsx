import React from 'react';
import { Container } from '@/components/ui/Container';
import { ShieldCheckIcon, DocumentMagnifyingGlassIcon, UserGroupIcon, AcademicCapIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const services = [
    {
        title: 'DPDP Compliance Assessment',
        description: 'Comprehensive gap analysis and readiness assessment tailored to your industry and scale.',
        icon: ShieldCheckIcon,
        href: '/services/assessment',
    },
    {
        title: 'DPO-as-a-Service',
        description: 'Certified experts to serve as your Data Protection Officer, managing compliance ongoing.',
        icon: UserGroupIcon,
        href: '/services/dpo-as-a-service',
    },
    {
        title: 'Compliance Audits & DPIAs',
        description: 'Rigorous audits and Data Protection Impact Assessments to mitigate regulatory risks.',
        icon: DocumentMagnifyingGlassIcon,
        href: '/services/audits',
    },
    {
        title: 'Training & Capability Building',
        description: 'Workshops and training modules to upskill your internal teams on data privacy.',
        icon: AcademicCapIcon,
        href: '/services/training',
    },
];

export function ServicesSection() {
    return (
        <section className="py-24 bg-[#0B0F14]">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                        End-to-End Compliance Solutions
                    </h2>
                    <p className="text-gray-400 text-lg">
                        From initial assessment to ongoing management, we provide the expertise needed to secure your data and reputation.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service) => (
                        <Link
                            key={service.title}
                            href={service.href}
                            className="group relative p-6 bg-[#151A21] rounded-2xl border border-white/5 hover:border-[#3B82F6]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#3B82F6]/10"
                        >
                            <div className="w-12 h-12 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center mb-6 group-hover:bg-[#3B82F6] transition-colors duration-300">
                                <service.icon className="w-6 h-6 text-[#3B82F6] group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#3B82F6] transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {service.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}
