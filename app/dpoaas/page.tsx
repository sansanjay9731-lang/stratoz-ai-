import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { UserCircleIcon, ClipboardDocumentCheckIcon, ScaleIcon } from '@heroicons/react/24/outline';

export default function DPOaaSPage() {
    return (
        <ServiceLayout
            title="DPO as a Service"
            subtitle="Expert Governance, On-Demand"
            tagline="Compliance Without the Overhead"
            description="Access seasoned Data Protection Officers without the cost of a full-time executive. Governance that scales with your business."
        >
            <div className="mb-24">
                <div className="text-center mb-16">
                    <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold mb-6 tracking-widest uppercase">Stratoz vDPO</div>
                    <h2 className="text-3xl font-bold text-white mb-6">Your Virtual Compliance Executive</h2>
                    <p className="text-gray-400 max-w-3xl mx-auto">
                        Appointing a DPO is mandatory for Significant Data Fiduciaries. Stratoz provides you with a qualified expert who manages your compliance posture, handles audits, and liaises with the Data Protection Board.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                    <div className="space-y-6">
                        <div className="bg-[#151A21] p-6 rounded-2xl border border-white/5 flex gap-4 hover:border-indigo-500/30 transition-colors">
                            <ScaleIcon className="w-10 h-10 text-indigo-500 flex-shrink-0" />
                            <div>
                                <h3 className="text-white font-bold mb-1">Regulatory Liaison</h3>
                                <p className="text-sm text-gray-400">Acting as the single point of contact for the Data Protection Board and users.</p>
                            </div>
                        </div>
                        <div className="bg-[#151A21] p-6 rounded-2xl border border-white/5 flex gap-4 hover:border-indigo-500/30 transition-colors">
                            <ClipboardDocumentCheckIcon className="w-10 h-10 text-indigo-500 flex-shrink-0" />
                            <div>
                                <h3 className="text-white font-bold mb-1">Impact Assessments (DPIA)</h3>
                                <p className="text-sm text-gray-400">Conducting mandatory assessments for high-risk processing activities.</p>
                            </div>
                        </div>
                        <div className="bg-[#151A21] p-6 rounded-2xl border border-white/5 flex gap-4 hover:border-indigo-500/30 transition-colors">
                            <UserCircleIcon className="w-10 h-10 text-indigo-500 flex-shrink-0" />
                            <div>
                                <h3 className="text-white font-bold mb-1">Staff Training</h3>
                                <p className="text-sm text-gray-400">Regular workshops to ensure your team understands data privacy obligations.</p>
                            </div>
                        </div>
                    </div>

                    {/* Report Mockup */}
                    <div className="bg-[#151A21] border border-white/5 rounded-3xl p-8 shadow-2xl relative">
                        <div className="absolute top-4 right-4 flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <div className="text-xs text-gray-500 mb-6 font-mono border-b border-white/5 pb-4">
                            REPORT_ID: Q3_COMPLIANCE_2026<br />
                            STATUS: <span className="text-green-400">COMPLIANT</span>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-300">Consent Ratio</span>
                                <span className="text-white font-bold">98.2%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                                <div className="h-full w-[98.2%] bg-green-500"></div>
                            </div>
                            <div className="flex justify-between items-center text-sm mt-4">
                                <span className="text-gray-300">Open Grievances</span>
                                <span className="text-white font-bold">0</span>
                            </div>
                            <div className="flex justify-between items-center text-sm mt-4">
                                <span className="text-gray-300">Vendor Audits</span>
                                <span className="text-white font-bold">12/12</span>
                            </div>
                            <div className="mt-6 p-4 bg-indigo-500/10 rounded-xl text-xs text-indigo-300">
                                <strong>DPO Recommendation:</strong> Current posture is optimal. Recommend review of retention policy for legacy 'Finance' logs.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-24">
                <div className="text-center mb-12">
                    <h2 className="text-2xl font-bold text-white mb-6">Why Outsource?</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="p-4 text-gray-500 text-sm font-normal">Feature</th>
                                <th className="p-4 text-white font-bold bg-[#151A21]">Stratoz DPOaaS</th>
                                <th className="p-4 text-gray-400">In-House Hire</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            <tr className="border-b border-white/5">
                                <td className="p-4 text-gray-300">Annual Cost</td>
                                <td className="p-4 text-green-400 font-bold bg-[#151A21]">$15k - $30k</td>
                                <td className="p-4 text-gray-400">$100k+ (Salary + Benefits)</td>
                            </tr>
                            <tr className="border-b border-white/5">
                                <td className="p-4 text-gray-300">Expertise</td>
                                <td className="p-4 text-white bg-[#151A21]">Entire Team (Legal + Tech)</td>
                                <td className="p-4 text-gray-400">Single Individual</td>
                            </tr>
                            <tr className="border-b border-white/5">
                                <td className="p-4 text-gray-300">Availability</td>
                                <td className="p-4 text-white bg-[#151A21]">24/7 SLA</td>
                                <td className="p-4 text-gray-400">9-5 Business Hours</td>
                            </tr>
                            <tr>
                                <td className="p-4 text-gray-300">Conflict of Interest</td>
                                <td className="p-4 text-white bg-[#151A21]">Zero (External Auditor)</td>
                                <td className="p-4 text-gray-400">High (Internal Pressure)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="text-center">
                <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
                    Schedule a Consultation with a DPO
                </button>
            </div>
        </ServiceLayout>
    );
}
