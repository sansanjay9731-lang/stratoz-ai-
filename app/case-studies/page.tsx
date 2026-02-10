import React from 'react';
import { Container } from '@/components/ui/Container';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const cases = [
    {
        client: 'FinTech Unicorn',
        industry: 'Financial Services',
        title: 'DPDP Readiness for a Payment Aggregator',
        desc: 'Conducted a comprehensive gap analysis and implemented a consent management framework for 50M+ users.',
        tags: ['Gap Analysis', 'Implementation', 'FinTech']
    },
    {
        client: 'Global HealthTech',
        industry: 'Healthcare',
        title: 'DPO-as-a-Service for Health Data',
        desc: 'Appointed an external DPO to manage sensitive health data compliance and act as the liaison with regulators.',
        tags: ['DPOaaS', 'Healthcare', 'SDF']
    },
    {
        client: 'E-commerce Giant',
        industry: 'Retail',
        title: 'Automated Compliance Monitoring',
        desc: 'Deployed AI-enabled tools to track data flows and vendor risks in real-time across a complex supply chain.',
        tags: ['AI Governance', 'Retail', 'Automation']
    }
];

export default function CaseStudiesPage() {
    return (
        <div className="bg-[#0B0F14] min-h-screen pt-20 pb-24">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Client Success Stories</h1>
                    <p className="text-xl text-gray-400">
                        See how Stratoz AI helps leading enterprises navigate complex regulatory challenges.
                    </p>
                </div>

                <div className="grid gap-8">
                    {cases.map((study, idx) => (
                        <div key={idx} className="group relative bg-[#151A21] rounded-2xl border border-white/5 p-8 lg:p-12 hover:border-[#3B82F6]/30 transition-all duration-300">
                            <div className="lg:flex justify-between items-start gap-8">
                                <div className="flex-grow space-y-4">
                                    <div className="flex items-center gap-4 text-sm">
                                        <span className="text-[#3B82F6] font-semibold tracking-wider uppercase">{study.industry}</span>
                                        <span className="text-gray-500">•</span>
                                        <span className="text-gray-400">{study.client}</span>
                                    </div>
                                    <h2 className="text-2xl lg:text-3xl font-bold text-white">{study.title}</h2>
                                    <p className="text-gray-400 text-lg max-w-3xl">{study.desc}</p>
                                    <div className="flex gap-2 pt-4">
                                        {study.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-8 lg:mt-0 flex-shrink-0">
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#3B82F6] group-hover:border-[#3B82F6] transition-all duration-300">
                                        <ArrowRightIcon className="w-5 h-5 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}
