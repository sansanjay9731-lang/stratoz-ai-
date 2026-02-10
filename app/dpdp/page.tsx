import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { UserGroupIcon, CheckBadgeIcon, DocumentTextIcon, ExclamationTriangleIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { FeaturedCaseStudies } from '@/components/ui/FeaturedCaseStudies';

export default function DPDPPage() {
    return (
        <ServiceLayout
            title="DPDP Compliance (India)"
            subtitle="The Digital Personal Data Protection Act, 2023"
            tagline="Compliance by Design for Digital India"
            description="Navigating India's new data privacy landscape. We help you transition from 'Data Fiduciary' confusion to complete compliance confidence."
        >
            {/* Dark Feature Card Section (Ankercloud Reference) */}
            <div className="mb-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold text-white mb-6">Navigate Complexity with Confidence</h2>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            In a world dominated by data, the stakes are higher than ever. Failure to comply can lead to massive penalties and irreparable reputational damage.
                        </p>

                        <div className="space-y-6">
                            {[
                                {
                                    title: "Data Privacy & Regulatory Assurance",
                                    desc: "Alignment with GDPR, DPDP, HIPAA, CCPA, and industry standards.",
                                    icon: "scan"
                                },
                                {
                                    title: "DPO-as-a-Service",
                                    desc: "Specialized, fractional DPO expertise to act as your official regulatory liaison.",
                                    icon: "user"
                                },
                                {
                                    title: "Secure Cloud Governance",
                                    desc: "Policies and technical controls for continuous compliance across AWS, Azure, and GCP.",
                                    icon: "shield"
                                }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                                        {item.icon === 'scan' && <DocumentTextIcon className="w-6 h-6 text-blue-500" />}
                                        {item.icon === 'user' && <UserGroupIcon className="w-6 h-6 text-blue-500" />}
                                        {item.icon === 'shield' && <ShieldCheckIcon className="w-6 h-6 text-blue-500" />}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* The Dark Feature Card Replica */}
                    <div className="bg-[#10141A] rounded-3xl p-8 lg:p-12 border border-white/5 relative overflow-hidden group">
                        {/* Background Icon Watermark */}
                        <div className="absolute top-8 right-8 text-white/5 transform rotate-12 group-hover:rotate-0 transition-transform duration-700">
                            <DocumentTextIcon className="w-40 h-40" />
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-6 relative z-10">India's DPDP Act Compliance</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed relative z-10">
                            As India's Digital Personal Data Protection (DPDP) Act reshapes requirements, we offer specialized readiness services:
                        </p>

                        <ul className="space-y-4 relative z-10">
                            {[
                                { title: "Readiness Assessment:", desc: "Detailed review of data processing vs new obligations." },
                                { title: "Compliance Audits:", desc: "Verification of consent, retention, and Data Fiduciary duties." },
                                { title: "DPIA Guidance:", desc: "Expert support in conducting Data Protection Impact Assessments." }
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0"></span>
                                    <span className="text-gray-300"><strong className="text-white">{item.title}</strong> {item.desc}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Penalty Calculator */}
            <div className="mb-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center bg-[#151A21] border border-white/5 rounded-3xl p-8 lg:p-12">
                    <div>
                        <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 border border-red-500/30 rounded-2xl p-8 text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <ExclamationTriangleIcon className="w-40 h-40 text-red-500" />
                            </div>
                            <h3 className="text-red-400 font-bold text-xl mb-2 relative z-10">Penalty Calculator</h3>
                            <p className="text-gray-400 text-sm mb-6 relative z-10">Non-compliance is expensive. Fines can reach:</p>

                            <div className="text-5xl font-bold text-white mb-2 relative z-10">₹250 Cr</div>
                            <div className="text-xs text-red-400 mb-8 uppercase tracking-widest relative z-10">Per Instance</div>

                            <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors relative z-10">
                                Get a Compliance Assessment
                            </button>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-6">Data Fiduciary Obligations</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            As a Data Fiduciary, you are legally responsible for the data you collect. Ignorance is no longer a defense.
                        </p>
                        <div className="space-y-4">
                            {[
                                { title: "Notice & Consent", desc: "Obtain verifiable, free, specific, and unconditional consent." },
                                { title: "Data Principals' Rights", desc: "Establish mechanisms for grievance redressal and rights requests." },
                                { title: "Data Breach Notification", desc: "Mandatory reporting to the Data Protection Board and users." },
                                { title: "Significant Fiduciaries", desc: "Appoint a Data Protection Officer (DPO) and Data Auditor." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0 text-orange-500 font-bold text-sm">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                                        <p className="text-gray-500 text-xs">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-24">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6">The Consent Architecture</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        We implement a robust Consent Manager system that integrates seamlessly with your existing UI/UX.
                    </p>
                </div>

                <div className="bg-[#151A21]/50 border border-white/5 rounded-3xl p-8 lg:p-12 backdrop-blur-sm overflow-x-auto">
                    <div className="flex items-center justify-between min-w-[800px] gap-4">
                        <div className="w-48 p-4 bg-black/40 border border-white/5 rounded-xl text-center">
                            <UserGroupIcon className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                            <div className="text-white font-bold text-sm">User (Principal)</div>
                            <div className="text-xs text-gray-500">Visits App</div>
                        </div>
                        <div className="h-0.5 flex-1 bg-white/10 relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs text-gray-500 bg-[#151A21] px-2">Consent Request</div>
                            <div className="absolute right-0 -top-1.5 w-3 h-3 bg-white/10 rotate-45 border-t border-r border-white/5"></div>
                        </div>
                        <div className="w-48 p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl text-center shadow-[0_0_30px_rgba(249,115,22,0.1)]">
                            <CheckBadgeIcon className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                            <div className="text-white font-bold text-sm">Consent Manager</div>
                            <div className="text-xs text-orange-400">Notice & Choice</div>
                        </div>
                        <div className="h-0.5 flex-1 bg-white/10 relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs text-gray-500 bg-[#151A21] px-2">Tokenized Consent</div>
                            <div className="absolute right-0 -top-1.5 w-3 h-3 bg-white/10 rotate-45 border-t border-r border-white/5"></div>
                        </div>
                        <div className="w-48 p-4 bg-black/40 border border-white/5 rounded-xl text-center">
                            <DocumentTextIcon className="w-8 h-8 text-green-500 mx-auto mb-2" />
                            <div className="text-white font-bold text-sm">Data Audit Log</div>
                            <div className="text-xs text-gray-500">Immutable Record</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Case Studies */}
            <FeaturedCaseStudies
                title="Privacy in Action"
                subtitle="Success Stories"
                items={[
                    {
                        title: "Banking Giant: ₹0 Penalty Compliance",
                        description: "",
                        image: "/images/generated/case_study_cloud_security.png",
                        logo: "FINCORP",
                        tags: ["DPDP", "FinTech"],
                        href: "/case-studies/fincorp"
                    },
                    {
                        title: "Healthcare Data Sovereignty",
                        description: "",
                        image: "/images/generated/case_study_data_analytics.png",
                        logo: "MEDSAFE",
                        tags: ["HIPAA", "Cloud"],
                        href: "/case-studies/medsafe"
                    },
                    {
                        title: "EduTech: Consent at Scale",
                        description: "",
                        image: "/images/generated/case_study_university_cloud.png",
                        logo: "LEARN.AI",
                        tags: ["SaaS", "Compliance"],
                        href: "/case-studies/learn-ai"
                    }
                ]}
            />
        </ServiceLayout>
    );
}
