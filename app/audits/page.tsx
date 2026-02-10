import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { ShieldCheckIcon, MagnifyingGlassIcon, ClipboardDocumentCheckIcon, CheckBadgeIcon } from '@heroicons/react/24/outline';

export default function AuditsPage() {
    return (
        <ServiceLayout
            title="Security & Compliance Audits"
            subtitle="Audit Ready in Weeks, Not Months"
            tagline="Trust Through Verification"
            description="Don't let compliance slow you down. We streamline the audit process with automated evidence collection and expert pre-assessment."
        >
            <div className="mb-24">
                <div className="text-center mb-16">
                    <div className="inline-block px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-bold mb-6 tracking-widest uppercase">The Audit Lifecycle</div>
                    <h2 className="text-3xl font-bold text-white mb-6">From Gap to Certified</h2>
                    <p className="text-gray-400 max-w-3xl mx-auto">
                        We don't just find problems; we fix them. Our engineering-led approach ensures you pass your SOC 2, ISO 27001, or HIPAA audit on the first attempt.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-[#151A21] p-8 rounded-3xl border border-white/5 relative group hover:border-green-500/30 transition-all">
                        <div className="text-5xl font-bold text-white/5 absolute top-4 right-4 group-hover:text-green-500/10 transition-colors">01</div>
                        <MagnifyingGlassIcon className="w-12 h-12 text-green-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-4">Gap Analysis</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            We deploy automated scanners to map your current posture against the framework. You get a clear "Pass/Fail" report instantly.
                        </p>
                        <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                                <span>Current Score</span>
                                <span className="text-red-400">42%</span>
                            </div>
                            <div className="w-full h-1 bg-gray-700 rounded-full">
                                <div className="w-[42%] h-full bg-red-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#151A21] p-8 rounded-3xl border border-white/5 relative group hover:border-green-500/30 transition-all">
                        <div className="text-5xl font-bold text-white/5 absolute top-4 right-4 group-hover:text-green-500/10 transition-colors">02</div>
                        <ClipboardDocumentCheckIcon className="w-12 h-12 text-green-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-4">Remediation</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            Our DevOps engineers jump in to fix the gaps. We encrypt databases, configure firewalls, and formalize policies for you.
                        </p>
                        <ul className="text-xs text-gray-400 space-y-2 font-mono">
                            <li className="text-green-400">✓ Enable MFA on Root</li>
                            <li className="text-green-400">✓ Encrypt RDS Storage</li>
                            <li className="text-gray-500">○ Conduct Pentest...</li>
                        </ul>
                    </div>

                    <div className="bg-[#151A21] p-8 rounded-3xl border border-white/5 relative group hover:border-green-500/30 transition-all">
                        <div className="text-5xl font-bold text-white/5 absolute top-4 right-4 group-hover:text-green-500/10 transition-colors">03</div>
                        <CheckBadgeIcon className="w-12 h-12 text-green-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-4">Certification</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            We coordinate with the external auditor, provide all evidence proofs, and stick with you until the badge is issuing.
                        </p>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-white/10 rounded text-xs text-white">SOC 2 Type II</span>
                            <span className="px-2 py-1 bg-white/10 rounded text-xs text-white">ISO 27001</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-24 bg-[#151A21]/50 border border-white/5 rounded-3xl p-8 lg:p-12 backdrop-blur-sm grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Partnered with the Best</h2>
                    <p className="text-gray-400 leading-relaxed mb-6">
                        We leverage industry-leading Trust Management Platforms like **Vanta** and **Drata** to automate 80% of evidence collection. This means fewer screenshots request for you and faster audits.
                    </p>
                    <div className="flex gap-4">
                        <div className="px-6 py-3 bg-[#0B0F14] border border-white/5 rounded-xl text-gray-300 font-bold">Vanta</div>
                        <div className="px-6 py-3 bg-[#0B0F14] border border-white/5 rounded-xl text-gray-300 font-bold">Drata</div>
                        <div className="px-6 py-3 bg-[#0B0F14] border border-white/5 rounded-xl text-gray-300 font-bold">Sprinto</div>
                    </div>
                </div>
                <div className="bg-gradient-to-br from-green-900/20 to-blue-900/20 border border-white/5 p-8 rounded-2xl relative">
                    <div className="absolute top-0 right-0 p-4 opacity-25">
                        <ShieldCheckIcon className="w-32 h-32 text-white" />
                    </div>
                    <div className="relative z-10">
                        <div className="text-4xl font-bold text-white mb-2">3 Weeks</div>
                        <div className="text-sm text-gray-400 uppercase tracking-widest mb-6">Average Time to Audit Readiness</div>
                        <p className="text-xs text-gray-500">
                            *Typical timeline for SOC 2 Type I with Stratoz automated remediation.
                        </p>
                    </div>
                </div>
            </div>
        </ServiceLayout>
    );
}
