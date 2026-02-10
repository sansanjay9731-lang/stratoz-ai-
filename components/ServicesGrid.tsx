import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon, CpuChipIcon, ShieldCheckIcon, ChartBarIcon, ServerIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const services = [
    {
        title: 'AI Compliance Engine',
        description: 'Automate regulatory mapping and real-time risk assessments across global frameworks (DPDP, GDPR, SOC2).',
        icon: ShieldCheckIcon,
        href: '/services/compliance',
        color: 'text-blue-600',
        bg: 'bg-blue-50',
    },
    {
        title: 'AI Risk Intelligence',
        description: 'Predictive threat modeling and automated remediation powered by our proprietary Stratoz Neural Core.',
        icon: CpuChipIcon,
        href: '/services/data-analytics',
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
    },
    {
        title: 'Smart Audit & Monitoring',
        description: 'Continuous, agent-based auditing that replaces manual sampling with 100% coverage.',
        icon: ChartBarIcon,
        href: '/services/infrastructure',
        color: 'text-violet-600',
        bg: 'bg-violet-50',
    },
    {
        title: 'Automated Infrastructure',
        description: 'Self-healing cloud environments that scale and secure themselves using behavior-based AI agents.',
        icon: ServerIcon,
        href: '/services/cloud',
        color: 'text-cyan-600',
        bg: 'bg-cyan-50',
    },
];

export function ServicesGrid() {
    return (
        <section className="py-24 bg-white">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        Enterprise Intelligence Systems
                    </h2>
                    <p className="text-xl text-gray-500">
                        Beyond consulting. We deploy active AI agents that govern, secure, and optimize your digital estate 24/7.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <Link
                            key={index}
                            href={service.href}
                            className="group relative p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col h-full"
                        >
                            <div className={`w-14 h-14 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <service.icon className={`w-7 h-7 ${service.color}`} />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-gray-500 mb-8 leading-relaxed flex-grow">
                                {service.description}
                            </p>

                            <div className="flex items-center text-sm font-semibold text-gray-900 group-hover:text-blue-600">
                                Explore Solution
                                <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}
