import React from 'react';
import { Container } from '@/components/ui/Container';
import { BuildingOfficeIcon, TagIcon, BoltIcon, CurrencyDollarIcon, ShoppingBagIcon, TruckIcon } from '@heroicons/react/24/outline';

const industries = [
    {
        name: 'Finance & Banking',
        icon: CurrencyDollarIcon,
        ai_use_case: 'AI-Driven Fraud Detection',
        description: 'Real-time transaction monitoring and predictive risk scoring using deep learning models to prevent financial crime.'
    },
    {
        name: 'Healthcare',
        icon: TagIcon,
        ai_use_case: 'Patient Data Privacy',
        description: 'Automated de-identification of PHI/PII data ensuring HIPAA compliance while enabling medical research.'
    },
    {
        name: 'Manufacturing',
        icon: BoltIcon,
        ai_use_case: 'Predictive Maintenance',
        description: 'IoT sensor analytics to predict equipment failure before it happens, optimizing supply chain uptime.'
    },
    {
        name: 'Mobility & Automotive',
        icon: TruckIcon,
        ai_use_case: 'Autonomous Fleet Ops',
        description: 'Edge AI processing for vehicle telemetry data, ensuring safe and efficient fleet management.'
    },
    {
        name: 'Retail',
        icon: ShoppingBagIcon,
        ai_use_case: 'Personalization Engine',
        description: 'Hyper-personalized customer journeys and inventory optimization driven by behavioral prediction models.'
    },
    {
        name: 'E-commerce',
        icon: BuildingOfficeIcon,
        ai_use_case: 'Dynamic Pricing',
        description: 'Real-time market analysis and competitor tracking to adjust pricing strategies automatically.'
    },
];

export function Industries() {
    return (
        <section className="py-24 bg-gray-50">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        AI for Every Industry
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We don&apos;t just build generic models. We engineer industry-specific AI solutions that solve your hardest problems.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {industries.map((ind) => (
                        <div key={ind.name} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                                    <ind.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{ind.name}</h3>
                                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                                        {ind.ai_use_case}
                                    </span>
                                </div>
                            </div>
                            <p className="text-gray-600 leading-relaxed">
                                {ind.description}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
