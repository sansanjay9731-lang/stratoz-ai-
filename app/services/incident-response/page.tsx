import { ServicePageLayout } from '@/components/services/ServicePageLayout';

export default function IncidentResponsePage() {
    return (
        <ServicePageLayout
            title="Incident Response & Breach Management"
            subtitle="Rapid, structured response to data breaches to minimize impact and ensure regulatory compliance."
            heroImage="/images/generated/incident_response.png"
            description={`In the event of a data breach, every minute counts. The DPDP Act mandates strict timelines for reporting breaches to the Data Protection Board and affected users.
      
      Stratoz AI provides an on-call Incident Response service to guide you through the chaos. We help you contain the breach, assess the impact, and handle all regulatory communications and public relations sensitivities.`}
            features={[
                '24/7 Incident Response Retainer',
                'Breach Impact Assessment',
                'Regulatory Reporting Support',
                'Root Cause Analysis',
                'Communication Strategy',
                'Post-Incident Remediation'
            ]}
            benefits={[
                { title: 'Minimize Damage', description: 'Quick containment reduces financial and reputational loss.' },
                { title: 'Legal Compliance', description: 'Ensure notifications meet the strict timeline and format requirements.' },
                { title: 'Resilience', description: 'Learn from incidents to strengthen your defenses against future attacks.' }
            ]}
        >
            <div className="space-y-32">
                {/* NEW SECTION: Response Tooling */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-blue-500 font-bold tracking-widest uppercase text-xs">Forensics & Ops</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">Incident Response Suite</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center items-center">
                        {['Splunk', 'CrowdStrike', 'SentinelOne', 'PagerDuty', 'TheHive', 'Velociraptor', 'Volatility', 'Wireshark'].map((tech) => (
                            <div key={tech} className="p-6 bg-[#151A21] rounded-2xl border border-white/5 text-gray-300 font-bold text-lg hover:text-red-400 hover:border-red-500/30 transition-all cursor-default">
                                {tech}
                            </div>
                        ))}
                    </div>
                </div>

                {/* NEW SECTION: Methodology */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-purple-500 font-bold tracking-widest uppercase text-xs">Crisis Management</span>
                        <h2 className="text-3xl font-bold text-white mt-2 mb-4">The Golden Hour Response</h2>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-8">
                        {[
                            { step: "0-1 Hr", title: "Identification", desc: "Confirming the breach and activating the crisis team." },
                            { step: "1-4 Hr", title: "Containment", desc: "Isolating affected systems to prevent spread." },
                            { step: "4-24 Hr", title: "Eradication", desc: "Removing the threat and patching vulnerabilities." },
                            { step: "24-72 Hr", title: "Notification", desc: "Drafting and sending regulatory and user notifications." }
                        ].map((item, i) => (
                            <div key={i} className="bg-[#151A21] p-8 rounded-2xl border border-white/5 hover:-translate-y-2 transition-transform duration-300">
                                <div className="text-4xl font-black text-red-500/80 mb-4">{item.step}</div>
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
