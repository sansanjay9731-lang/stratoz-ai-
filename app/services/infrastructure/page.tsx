import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

export default function InfrastructurePage() {
    return (
        <ServiceLayout
            title="Infra Migration and Modernisation"
            subtitle="Accelerate Your Digital Future"
            tagline="Enterprise Infrastructure"
            description="Modernize your environment, automate processes, and secure critical assets across on-premise, hybrid, and multi-cloud platforms. We manage the entire lifecycle from strategic design to uptime assurance."
        >
            {/* Introduction Section */}
            <div className="mb-24 max-w-4xl mx-auto text-center">
                <p className="text-xl text-gray-400 leading-relaxed">
                    At StratozAI, we understand that your infrastructure is the bedrock of your business agility, security, and scalability.
                    We empower you to reduce operational costs, enhance performance, and secure your environment, ensuring your technology
                    foundation is ready for the future of AI and digital innovation.
                </p>
            </div>

            {/* Service Pillars Section */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">Our Core Service Pillars</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        A comprehensive approach covering the full spectrum of infrastructure evolution, from assessment to management.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="bg-[#151A21] border border-white/5 rounded-3xl p-10 hover:border-blue-500/30 transition-all group">
                        <div className="text-blue-400 font-bold mb-4 uppercase tracking-widest text-sm">Cloud & Hybrid</div>
                        <h3 className="text-2xl font-bold text-white mb-6">Cloud Migration & Hybrid Strategies</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Guided transition to leading public cloud platforms (AWS, Azure, GCP) or private/hybrid cloud environments.
                        </p>
                        <div className="space-y-4">
                            {[
                                { title: "Cloud Readiness Assessment", desc: "Analyzing workloads for 'Lift and Shift,' 'Re-platform,' or 'Re-factor' strategy." },
                                { title: "Cloud Data Migration", desc: "Moving databases, apps, and storage with minimal downtime and compliance." },
                                { title: "Hybrid Cloud Integration", desc: "Designing seamless integration between cloud and existing on-premise infrastructure." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 flex-shrink-0"></div>
                                    <div>
                                        <h4 className="text-white font-semibold">{item.title}</h4>
                                        <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-[#151A21] border border-white/5 rounded-3xl p-10 hover:border-purple-500/30 transition-all group">
                        <div className="text-purple-400 font-bold mb-4 uppercase tracking-widest text-sm">Modernisation</div>
                        <h3 className="text-2xl font-bold text-white mb-6">On-Premise Infrastructure Modernisation</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Maximize the value of existing data center assets by upgrading legacy systems for peak efficiency.
                        </p>
                        <div className="space-y-4">
                            {[
                                { title: "Data Center Modernization", desc: "Upgrading server, storage, and networking hardware with HCI and software-defined storage." },
                                { title: "Virtualization and Consolidation", desc: "Implementing advanced solutions like VMware to consolidate resources and reduce costs." },
                                { title: "Enterprise Storage and Data Protection", desc: "Designing robust backup, recovery, and business continuity solutions." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2.5 flex-shrink-0"></div>
                                    <div>
                                        <h4 className="text-white font-semibold">{item.title}</h4>
                                        <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Migration Journey Section */}
            <div className="mb-32 py-24 border-y border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#3B82F6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                <div className="relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">The StratozAI Migration Journey</h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            A structured methodology to move beyond maintaining legacy systems and start building a high-performance foundation.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-5 gap-4">
                        {[
                            { step: "01", title: "Discover & Assess", desc: "Perform comprehensive analysis of current infrastructure and identifying dependencies." },
                            { step: "02", title: "Plan & Design", desc: "Create detailed migration plan, including target architecture and security model." },
                            { step: "03", title: "Migrate & Execute", desc: "Execute the transition with precision, deploying your new cloud or on-prem environment." },
                            { step: "04", title: "Validate & Optimize", desc: "Rigorous testing and performance tuning to ensure applications run efficiently." },
                            { step: "05", title: "Managed Handover", desc: "Detailed documentation and knowledge transfer for smooth long-term operations." }
                        ].map((stage, i) => (
                            <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-2xl group hover:bg-white/10 transition-all">
                                <div className="text-3xl font-black text-blue-500/20 mb-4 group-hover:text-blue-500/40 transition-colors">{stage.step}</div>
                                <h3 className="text-lg font-bold text-white mb-2">{stage.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{stage.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Transformation Stories (Refined Case Studies) */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <span className="text-blue-500 text-sm font-bold tracking-widest uppercase mb-4 block">Proven Impact</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Transformation Stories</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Deep dives into how we've helped enterprises achieve infrastructure autonomy and cloud excellence.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Modernising Legacy Data Centres with HCI",
                            logo: "HCI TRANSFORMATION",
                            image: "/images/infrastructure/hci_transformation_premium.png",
                            tags: ["Infrastucture", "HCI", "O&M Efficiency"],
                            overlay: "bg-blue-600/40",
                            href: "#"
                        },
                        {
                            title: "Enterprise-wide AWS Cloud Migration",
                            logo: "CLOUD ACCELERATE",
                            image: "/images/infrastructure/cloud_accelerate_premium.png",
                            tags: ["Cloud Migration", "AWS", "Terraform"],
                            overlay: "bg-orange-600/40",
                            href: "#"
                        },
                        {
                            title: "Global Network Overhaul & Security",
                            logo: "NETWORK SECURE",
                            image: "/images/infrastructure/network_secure_premium.png",
                            tags: ["Networking", "SD-WAN", "Zero Trust"],
                            overlay: "bg-purple-600/40",
                            href: "#"
                        }
                    ].map((item, index) => (
                        <div key={index} className="group relative h-[550px] rounded-[2.5rem] overflow-hidden cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-500 shadow-2xl">
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(${item.image})` }}
                            ></div>

                            {/* Color Overlay */}
                            <div className={`absolute inset-0 ${item.overlay} mix-blend-multiply opacity-80 group-hover:opacity-90 transition-opacity`}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                            {/* Content */}
                            <div className="absolute inset-0 p-10 flex flex-col justify-between">
                                {/* Top Branding */}
                                <div className="flex justify-between items-start">
                                    <div className="text-xl font-black text-white tracking-tighter opacity-90">{item.logo}</div>
                                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                                        <div className="w-1 h-1 bg-white rounded-full mx-0.5"></div>
                                        <div className="w-1 h-1 bg-white rounded-full mx-0.5"></div>
                                        <div className="w-1 h-1 bg-white rounded-full mx-0.5"></div>
                                    </div>
                                </div>

                                <div className="transform transition-transform duration-500">
                                    <h3 className="text-2xl font-bold text-white mb-6 leading-tight group-hover:text-white/90">
                                        {item.title}
                                    </h3>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {item.tags.map((tag, i) => (
                                            <span key={i} className="px-4 py-1.5 bg-black/40 backdrop-blur-md rounded-full text-[10px] text-white font-bold uppercase tracking-widest border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="inline-flex items-center gap-3 text-white font-black text-xs tracking-[0.2em] uppercase border-b-2 border-white pb-1 group-hover:gap-5 transition-all text-left">
                                        READ CASE STUDY
                                        <ArrowRightIcon className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Final Tagline */}
            <div className="text-center py-24 mb-12">
                <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 tracking-tight">Building the Future on a Solid Foundation</h2>
                <div className="flex flex-wrap justify-center gap-4 text-xs font-bold text-gray-600 uppercase tracking-[0.3em]">
                    <span>Cloud Migration</span>
                    <span className="text-blue-500">•</span>
                    <span>DevOps</span>
                    <span className="text-blue-500">•</span>
                    <span>Cloud Security</span>
                    <span className="text-blue-500">•</span>
                    <span>AWS</span>
                    <span className="text-blue-500">•</span>
                    <span>Azure</span>
                    <span className="text-blue-500">•</span>
                    <span>GCP</span>
                </div>
            </div>
        </ServiceLayout>
    );
}
