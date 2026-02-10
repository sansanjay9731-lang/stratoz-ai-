import Link from 'next/link';
import Image from 'next/image';
import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { CloudIcon, CpuChipIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function CloudPage() {
    return (
        <ServiceLayout
            title="AI-Ready Cloud Infrastructure"
            subtitle="AWS • Azure • GCP • Private AI"
            tagline="Intelligent Foundation"
            description="We build self-healing, AI-optimized cloud environments that scale automatically with your intelligence workloads."
        >
            {/* Feature Showcase: Migration Hub */}
            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-100 group aspect-[4/3] bg-slate-50">
                            <div className="absolute inset-0 bg-blue-600/5 mix-blend-overlay z-10 transition-opacity group-hover:opacity-0"></div>
                            <Image
                                src="/images/cloud-dashboard.png"
                                alt="Zero-Touch Cloud Ops Dashboard"
                                width={800}
                                height={600}
                                className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-6 tracking-widest uppercase">
                            Autonomous Operations
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                            Zero-Touch Cloud Ops
                        </h2>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                            Stop managing servers. Our AI agents monitor, patch, and scale your infrastructure in real-time, reducing operational overhead by up to 60%.
                        </p>

                        <div className="grid gap-4">
                            {[
                                { title: "Predictive Scaling", desc: "Anticipates load spikes 15 mins in advance", color: "bg-blue-600" },
                                { title: "AI FinOps", desc: "Continuous cost optimization & waste reduction", color: "bg-purple-600" },
                                { title: "Self-Healing", desc: "Automated recovery from node failures", color: "bg-emerald-600" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-default">
                                    <span className={`w-3 h-3 mt-1.5 rounded-full ${item.color} flex-shrink-0 group-hover:scale-125 transition-transform`}></span>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
                                        <p className="text-slate-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* NEW SECTION: Cloud Platforms Grid */}
            <div className="mb-32 py-16 border-y border-slate-100 bg-slate-50/50 -mx-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)]">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-xs">Ecosystem</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">Supported Cloud Platforms</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">Native integrations with every major cloud provider and private stack.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 text-center items-center">
                    {['AWS', 'Azure', 'Google Cloud', 'Oracle Cloud', 'IBM Cloud', 'VMware', 'OpenStack', 'Red Hat', 'Snowflake', 'Databricks'].map((tech) => (
                        <div key={tech} className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-600 font-bold text-lg hover:text-blue-600 hover:shadow-md transition-all cursor-default">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>

            {/* Industry Use Cases */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Industry-Specific Architectures</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">Pre-configured landing zones optimized for compliance and performance.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "FinTech", desc: "Low-latency trading infrastructure on AWS Outposts with sub-millisecond AI inference.", color: "text-blue-600", border: "hover:border-blue-200" },
                        { title: "Healthcare", desc: "HIPAA-compliant data lakes for genomic research and patient analytics.", color: "text-purple-600", border: "hover:border-purple-200" },
                        { title: "Retail", desc: "Edge computing for real-time computer vision across distributed store networks.", color: "text-emerald-600", border: "hover:border-emerald-200" }
                    ].map((item, i) => (
                        <div key={i} className={`bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${item.border}`}>
                            <div className={`text-sm font-bold uppercase tracking-widest ${item.color} mb-4`}>{item.title}</div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title} Cloud</h3>
                            <p className="text-slate-500 leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-24">
                <div className="text-center mb-16">
                    <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold mb-6 tracking-widest uppercase">Methodology</div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">The 6 Rs of AI Migration</h2>
                    <p className="text-slate-500 max-w-3xl mx-auto text-lg">
                        We analyze your portfolio to determine the perfect AI-readiness strategy for each workload.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: "1. Rehost", subtitle: "Lift & Shift", desc: "Quickly move legacy apps to cloud infrastructure to enable data access." },
                        { title: "2. Replatform", subtitle: "Optimize", desc: "Optimize databases for AI consumption (e.g., moving to Vector DBs)." },
                        { title: "3. Refactor", subtitle: "Re-architect", desc: "Re-architect monoliths into microservices for independent AI agent interaction." },
                        { title: "4. Repurchase", subtitle: "SaaS", desc: "Switch to AI-native SaaS alternatives where custom build isn't necessary." },
                        { title: "5. Retire", subtitle: "Decommission", desc: "Decommission systems that AI automation renders obsolete." },
                        { title: "6. Retain", subtitle: "Hybrid", desc: "Keep sensitive core IP on-premise while connecting to cloud AI models securely." }
                    ].map((item, i) => (
                        <div key={i} className="bg-white border border-slate-200 p-8 rounded-2xl hover:shadow-lg transition-all group hover:-translate-y-1">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                                <span className="text-xs font-mono text-slate-400 uppercase">{item.subtitle}</span>
                            </div>
                            <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </ServiceLayout>
    );
}
