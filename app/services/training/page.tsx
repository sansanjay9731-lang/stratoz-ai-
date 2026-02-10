import { ServicePageLayout } from '@/components/services/ServicePageLayout';

export default function TrainingPage() {
    return (
        <ServicePageLayout
            title="Training & Capability Building"
            subtitle="Empower your workforce to be the first line of defense against data breaches and non-compliance."
            heroImage="/images/generated/privacy_training.png"
            description={`Technology matches, but people comply. The biggest risk to data protection is often human error. Stratoz AI delivers tailored training programs for various levels of your organization—from the Boardroom to operational staff.
      
      Our functional training ensures that every employee understands their role in protecting personal data and adhering to DPDP mandates.`}
            features={[
                'Board & CXO Sensitization',
                'Operational Staff Workshops',
                'Developer Privacy Training',
                'HR & Marketing Specific Modules',
                'Phishing Simulations',
                'Certification Programs'
            ]}
            benefits={[
                { title: 'Cultural Shift', description: 'Move from "compliance is legal\'s job" to "privacy is everyone\'s responsibility".' },
                { title: 'Reduced Incidents', description: 'Minimizing accidental data leaks through better awareness.' },
                { title: 'Demonstrable Compliance', description: 'Training records serve as evidence of reasonable security safeguards.' }
            ]}
        >
            <div className="space-y-32">
                {/* NEW SECTION: Curriculum */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-blue-500 font-bold tracking-widest uppercase text-xs">Curriculum</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">Training Modules</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Targeted content for every role in your organization.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: 'Executive Briefing', desc: 'Strategy & Liability for Board Members' },
                            { name: 'Operational Privacy', desc: 'Data handling hygiene for HR, Finance, Ops' },
                            { name: 'Engineering Securely', desc: 'Privacy by Design for Devs & Architects' },
                            { name: 'Crisis Simulation', desc: 'Tabletop exercises for Incident Response teams' },
                            { name: 'Vendor Management', desc: 'Assess third-party risk effectively' },
                            { name: 'Customer Trust', desc: 'Privacy as a differentiator for Sales/Marketing' }
                        ].map((tech, i) => (
                            <div key={i} className="p-6 bg-[#151A21] rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all">
                                <h4 className="text-gray-200 font-bold text-lg mb-2">{tech.name}</h4>
                                <p className="text-sm text-gray-500">{tech.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* NEW SECTION: Methodology */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-purple-500 font-bold tracking-widest uppercase text-xs">Approach</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">Continuous Learning Path</h2>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Assess", desc: "Baseline phishing tests and knowledge quizzes." },
                            { step: "02", title: "Train", desc: "Role-specific workshops and e-learning modules." },
                            { step: "03", title: "Reinforce", desc: "Periodic nudges and 'teachable moments' via Slack/Teams." },
                            { step: "04", title: "Measure", desc: "Tracking metrics like reporting rate vs click rate." }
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
