import { ServicePageLayout } from '@/components/services/ServicePageLayout';

export default function DPDPCompliancePage() {
    return (
        <ServicePageLayout
            title="DPDP Compliance Assessment & Readiness"
            subtitle="Navigating India's Digital Personal Data Protection Act with precision, practicality, and future-proof strategies."
            heroImage="/images/generated/dpdp.png"
            description={`The Digital Personal Data Protection (DPDP) Act transforms how organizations must handle personal data. Stratoz AI provides a comprehensive readiness assessment to identify your current maturity, highlight gaps, and design a roadmap for full compliance.
      
      Our approach goes beyond checking boxes. We align privacy controls with your business objectives, ensuring that compliance becomes a competitive advantage rather than a bottleneck.`}
            features={[
                'Data Discovery & Mapping',
                'Gap Analysis Report',
                'Privacy Policy Drafting',
                'Consent Management Framework',
                'Vendor Risk Assessment',
                'Implementation Roadmap'
            ]}
            benefits={[
                { title: 'Avoid Penalties', description: 'Mitigate the risk of significant financial penalties (up to ₹250 Cr) for non-compliance.' },
                { title: 'Build Trust', description: 'Demonstrate to customers and partners that you value their data privacy.' },
                { title: 'Operational Efficiency', description: 'Streamline data handling processes to reduce redundancy and risk.' }
            ]}
        >
            {/* NEW SECTION: Methodology */}
            <div>
                <div className="text-center mb-16">
                    <span className="text-blue-500 font-bold tracking-widest uppercase text-xs">Path to Compliance</span>
                    <h2 className="text-3xl font-bold text-white mt-2 mb-4">DPDP Readiness Roadmap</h2>
                </div>

                <div className="grid lg:grid-cols-4 gap-8">
                    {[
                        { step: "01", title: "Discovery", desc: "Mapping all Personally Identifiable Information (PII) flows." },
                        { step: "02", title: "Gap Assessment", desc: "Comparing current controls against DPDP mandates." },
                        { step: "03", title: "Implementation", desc: "Deploying consent managers and privacy notices." },
                        { step: "04", title: "Training", desc: "Workshops for employees on new data handling protocols." }
                    ].map((item, i) => (
                        <div key={i} className="bg-[#151A21] p-8 rounded-2xl border border-white/5 hover:-translate-y-2 transition-transform duration-300">
                            <div className="text-4xl font-black text-white/10 mb-4">{item.step}</div>
                            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-gray-400">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </ServicePageLayout>
    );
}
