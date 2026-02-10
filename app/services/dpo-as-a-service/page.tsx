import { ServicePageLayout } from '@/components/services/ServicePageLayout';

export default function DPOServicePage() {
    return (
        <ServicePageLayout
            title="DPO-as-a-Service"
            subtitle="Outsource your Data Protection Officer responsibilities to certified experts without the overhead of full-time hiring."
            heroImage="/images/generated/dpo.png"
            description={`Under the DPDP Act, many organizations are termed 'Significant Data Fiduciaries' and are required to appoint a Data Protection Officer based in India. Even for others, having a dedicated DPO is best practice.
      
      Stratoz AI offers a DPO-as-a-Service model, providing you with a qualified, experienced, and independent expert who manages your ongoing compliance obligations, handles grievances, and liaises with the Data Protection Board.`}
            features={[
                'Certified DPO Appointment',
                'Grievance Redressal Management',
                'Regulatory Liaison',
                'Quarterly Compliance Reports',
                'Breach Notification Support',
                'Advisory on New Projects'
            ]}
            benefits={[
                { title: 'Cost Effective', description: 'Access senior expertise at a fraction of the cost of a full-time executive.' },
                { title: 'Conflict Free', description: 'Ensure independence of the DPO role as mandated by global standards.' },
                { title: 'Continuity', description: 'No risk of attrition; we ensure seamless coverage of the DPO function.' }
            ]}
        >
            <div className="space-y-32">
                {/* NEW SECTION: Privacy Tech Stack */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-blue-500 font-bold tracking-widest uppercase text-xs">Tools of Trade</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">Privacy Tech Stack</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">We operate your privacy program using industry-standard GRC platforms.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center items-center">
                        {['OneTrust', 'Securiti.ai', 'BigID', 'Collibra', 'Privacera', 'TrustArc', 'DataGrail', 'Osano', 'Ketch'].map((tech) => (
                            <div key={tech} className="p-6 bg-[#151A21] rounded-2xl border border-white/5 text-gray-300 font-bold text-lg hover:text-blue-400 hover:border-blue-500/30 transition-all cursor-default">
                                {tech}
                            </div>
                        ))}
                    </div>
                </div>

                {/* NEW SECTION: Engagement Model */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-purple-500 font-bold tracking-widest uppercase text-xs">How We Work</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">The DPO Engagement Model</h2>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Onboarding", desc: "Setting up communication channels and data inventory access." },
                            { step: "02", title: "Framework", desc: "Establishing the privacy policy and grievance redressal mechanism." },
                            { step: "03", title: "Operations", desc: "Weekly reviews of data processing activities and risks." },
                            { step: "04", title: "Reporting", desc: "Quarterly board presentations on compliance posture." }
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
