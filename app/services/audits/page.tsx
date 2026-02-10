import { ServicePageLayout } from '@/components/services/ServicePageLayout';

export default function AuditsPage() {
    return (
        <ServicePageLayout
            title="Compliance Audits & DPIAs"
            subtitle="Rigorous assessments to identify risks and validate your privacy controls."
            heroImage="/images/generated/audits.png"
            description={`Regular audits are not just a regulatory requirement; they are a health check for your organization's data governance. Stratoz AI conducts in-depth compliance audits to verify adherence to the DPDP Act and internal policies.
      
      We also specialize in Data Protection Impact Assessments (DPIAs) for high-risk processing activities, helping you identify and mitigate privacy risks before they materialize.`}
            features={[
                'Annual Compliance Audits',
                'Data Protection Impact Assessments (DPIA)',
                'Vendor Compliance Audits',
                'ISO 27001 / 27701 Alignment',
                'Risk Mitigation Strategies',
                'Audit Documentation & Reporting'
            ]}
            benefits={[
                { title: 'Proactive Risk Management', description: 'Catch vulnerabilities before regulators or attackers do.' },
                { title: 'Regulatory Evidence', description: 'Maintain robust documentation to prove due diligence during inquiries.' },
                { title: 'Continuous Improvement', description: 'Turn audit findings into actionable improvements for your data posture.' }
            ]}
        >
            <div className="space-y-32">
                {/* NEW SECTION: Frameworks */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-blue-500 font-bold tracking-widest uppercase text-xs">Scope</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">We Audit Against</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center items-center">
                        {['ISO 27001', 'ISO 27701', 'SOC 2 Type II', 'DPDP Act 2023', 'GDPR', 'HIPAA', 'PCI-DSS', 'NIST CSF'].map((tech) => (
                            <div key={tech} className="p-6 bg-[#151A21] rounded-2xl border border-white/5 text-gray-300 font-bold text-lg hover:text-green-400 hover:border-green-500/30 transition-all cursor-default">
                                {tech}
                            </div>
                        ))}
                    </div>
                </div>

                {/* NEW SECTION: Methodology */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-purple-500 font-bold tracking-widest uppercase text-xs">Methodology</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">The Audit Lifecycle</h2>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Scoping", desc: "Defining boundaries and selecting control frameworks." },
                            { step: "02", title: "Fieldwork", desc: "Interviews, observation, and evidence gathering." },
                            { step: "03", title: "Analysis", desc: "Testing controls for design and operating effectiveness." },
                            { step: "04", title: "Reporting", desc: "Detailed findings with prioritized remediation steps." }
                        ].map((item, i) => (
                            <div key={i} className="bg-[#151A21] p-8 rounded-2xl border border-white/5 hover:-translate-y-2 transition-transform duration-300">
                                <div className="text-4xl font-black text-white/10 mb-4">{item.step}</div>
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ServicePageLayout>
    );
}
