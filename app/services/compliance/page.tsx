import Image from 'next/image';
import { ServiceLayout } from '@/components/layout/ServiceLayout';

export default function CompliancePage() {
    return (
        <ServiceLayout
            title="AI Governance & Compliance"
            subtitle="DPDP • EU AI Act • ISO 42001"
            tagline="Automated Assuarance"
            description="From regulatory mapping to real-time control monitoring. We automate 80% of your compliance workflow using AI agents."
        >
            {/* Feature Showcase */}
            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-6 tracking-widest uppercase">
                            Governance Engine
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Real-Time Compliance Engine</h2>
                        <p className="text-slate-300 text-xl mb-10 leading-relaxed font-medium">
                            Stop relying on spreadsheets and annual audits. Our Governance Engine connects to your infrastructure to collect evidence and map it to controls automatically.
                        </p>

                        <div className="grid gap-4">
                            {[
                                { text: "Automated Evidence Collection", color: "bg-blue-600" },
                                { text: "Cross-Framework Mapping (Map Once, Comply Many)", color: "bg-purple-600" },
                                { text: "AI-Driven Policy Gap Analysis", color: "bg-emerald-600" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 shadow-lg hover:bg-white/10 transition-all group cursor-default backdrop-blur-sm">
                                    <span className={`w-3 h-3 rounded-full ${item.color} flex-shrink-0 group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.2)]`}></span>
                                    <span className="font-bold text-white text-lg">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-indigo-900/10 border border-slate-100 group aspect-[4/3] bg-slate-50">
                            <div className="absolute inset-0 bg-indigo-500/5 mix-blend-overlay z-10 transition-opacity group-hover:opacity-0"></div>
                            <Image
                                src="/images/generated/compliance.png"
                                alt="Compliance Dashboard"
                                width={800}
                                height={600}
                                className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* NEW SECTION: Compliance Tech Stack */}
            <div className="mb-32 py-16 border-y border-slate-100 bg-slate-50/50 -mx-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)]">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-xs">Integrations</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">Compliance Ecosystem</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">We integrate with your existing GRC and Cloud platforms.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center items-center">
                    {['Vanta', 'Drata', 'Secureframe', 'Sprinto', 'OneTrust', 'AWS Security Hub', 'Azure Defender', 'Wiz', 'Lacework', 'JupiterOne'].map((tech) => (
                        <div key={tech} className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-600 font-bold text-lg hover:text-blue-600 hover:shadow-md transition-all cursor-default">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>

            {/* NEW SECTION: Methodology */}
            <div className="mb-24">
                <div className="text-center mb-16">
                    <span className="text-purple-600 font-bold tracking-widest uppercase text-xs">Lifecycle</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">The Assurance Lifecycle</h2>
                </div>

                <div className="relative">
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>

                    <div className="grid lg:grid-cols-4 gap-8 relative z-10">
                        {[
                            { step: "01", title: "Map", desc: "Identify regulatory scope and map to assets." },
                            { step: "02", title: "Assess", desc: "Automated gap analysis against control frameworks." },
                            { step: "03", title: "Remediate", desc: "Deploy policy-as-code fixes for failed controls." },
                            { step: "04", title: "Monitor", desc: "Continuous surveillance of compliance posture." }
                        ].map((item, i) => (
                            <div key={i} className="relative bg-white p-10 rounded-[2rem] border border-slate-100 shadow-xl hover:-translate-y-2 transition-all duration-300 group overflow-hidden">
                                <div className="absolute -top-4 -left-2 text-[8rem] font-black text-slate-50 group-hover:text-blue-50/50 transition-colors pointer-events-none tracking-tighter">
                                    {item.step}
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                                    <p className="text-slate-500 text-lg leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Frameworks Grid */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Supported Frameworks & Standards</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">Comprehensive coverage for regulated industries.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {['EU AI Act', 'Digital Personal Data Protection (DPDP)', 'ISO 42001 (AI Management)', 'SOC 2 Type II', 'GDPR', 'HIPAA', 'NIST AI RMF', 'ISO 27001'].map((fw, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 text-center hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all group cursor-default">
                            <div className="w-2 h-2 mx-auto rounded-full bg-slate-200 mb-4 group-hover:bg-blue-500 transition-colors"></div>
                            <div className="font-bold text-slate-900 text-lg">{fw}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* DPO as a Service Highlighting */}
            <div className="rounded-[2.5rem] bg-[#0F172A] text-white p-16 text-center relative overflow-hidden shadow-2xl group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-blue-600/30 transition-colors" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-purple-600/30 transition-colors" />

                <div className="relative z-10 max-w-4xl mx-auto">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold mb-8 tracking-widest uppercase border border-blue-500/30">
                        Expert Oversight
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Need a DPO? We provide one.</h2>
                    <p className="text-slate-300 text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
                        For organizations that need expert oversight without the headcount. Our DPO-as-a-Service provides you with a seasoned privacy officer backed by our legal & tech team.
                    </p>
                    <button className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-blue-50 transition-all hover:scale-105 shadow-lg shadow-white/10">
                        Explore DPO Services
                    </button>
                </div>
            </div>
        </ServiceLayout>
    );
}
