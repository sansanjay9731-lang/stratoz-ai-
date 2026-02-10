import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { ShieldExclamationIcon, EyeIcon, FireIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { FeaturedCaseStudies } from '@/components/ui/FeaturedCaseStudies'; // Updated icons

export default function IncidentResponsePage() {
    return (
        <ServiceLayout
            title="Incident Response (SOC)"
            subtitle="Threat Detection & Response at Speed"
            tagline="In the Line of Fire"
            description="When a breach occurs, seconds matter. Our 24/7 SOC utilizes AI-driven threat hunting to detect, contain, and neutralize attacks in real-time."
        >
            <div className="mb-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <div className="inline-block px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold mb-6 tracking-widest uppercase">The Kill Chain</div>
                        <h2 className="text-3xl font-bold text-white mb-6">Stop Attacks Before They Spread</h2>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            We don't just wait for alarms. We actively hunt down threats across your entire kill chain using **Unosecur** and **AWS GuardDuty**.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="p-3 bg-red-900/10 rounded-lg border border-red-500/20"><EyeIcon className="w-6 h-6 text-red-500" /></div>
                                <div>
                                    <h4 className="text-white font-bold">Detection (T=0s)</h4>
                                    <p className="text-sm text-gray-400">AI anomaly detection identifies suspicious IP traffic or unauthorized API calls instantly.</p>
                                </div>
                            </div>
                            <div className="w-0.5 h-6 bg-white/10 ml-6"></div>
                            <div className="flex gap-4">
                                <div className="p-3 bg-orange-900/10 rounded-lg border border-orange-500/20"><ShieldExclamationIcon className="w-6 h-6 text-orange-500" /></div>
                                <div>
                                    <h4 className="text-white font-bold">Analysis (T+2m)</h4>
                                    <p className="text-sm text-gray-400">Automated playbooks enrich the alert with context (User ID, Location, Access Logs).</p>
                                </div>
                            </div>
                            <div className="w-0.5 h-6 bg-white/10 ml-6"></div>
                            <div className="flex gap-4">
                                <div className="p-3 bg-green-900/10 rounded-lg border border-green-500/20"><FireIcon className="w-6 h-6 text-green-500" /></div>
                                <div>
                                    <h4 className="text-white font-bold">Containment (T+5m)</h4>
                                    <p className="text-sm text-gray-400">Isolation of compromised instances and revocation of credentials to stop the bleed.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#0B0F14] border border-white/5 rounded-3xl p-8 font-mono text-xs overflow-hidden relative shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 animate-pulse"></div>
                        <div className="flex justify-between items-center mb-6 text-gray-500">
                            <span>SOC_TERMINAL_01 [LIVE]</span>
                            <span className="text-red-500 animate-pulse">● THREAT_DETECTED</span>
                        </div>
                        <div className="space-y-2 text-gray-400">
                            <div>[14:02:11] ALERT: Suspicious S3 Data Exfiltration detected.</div>
                            <div>[14:02:12] SOURCE_IP: 192.168.4.22 (Unrecognized Geo)</div>
                            <div>[14:02:12] ACTION: Triggering Playbook "S3_LOCKDOWN_Pro"</div>
                            <div className="text-blue-400">[14:02:15] {">"} Deny Policy attached to IAM User.</div>
                            <div className="text-blue-400">[14:02:16] {">"} Session tokens revoked.</div>
                            <div className="text-green-400">[14:02:20] SUCCESS: Threat Contained.</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-12 rounded-3xl bg-[#151A21] border border-white/5 text-center">
                <h2 className="text-3xl font-bold text-white mb-6">The War Room</h2>
                <p className="text-gray-400 max-w-2xl mx-auto mb-12">
                    When a P1 incident hits, you get a dedicated War Room channel with our lead security architects and forensic analysts until the issue is 100% resolved.
                </p>
                <div className="inline-flex gap-8 text-left">
                    <div className="flex gap-3">
                        <div className="text-5xl font-bold text-white">15<span className="text-base font-normal text-gray-500">min</span></div>
                        <div className="text-sm text-gray-400 mt-2">SLA for Critical<br />Incidents</div>
                    </div>
                    <div className="w-px bg-white/10"></div>
                    <div className="flex gap-3">
                        <div className="text-5xl font-bold text-white">24<span className="text-base font-normal text-gray-500">/7</span></div>
                        <div className="text-sm text-gray-400 mt-2">Eyes on<br />Glass</div>
                    </div>
                </div>
            </div>
            {/* Case Studies */}
            <div className="mb-12">
                <FeaturedCaseStudies
                    title="Threats Neutralized"
                    subtitle="War Stories"
                    items={[
                        {
                            title: "Ransomware Stopped in T-3m",
                            image: "/images/generated/case_study_cloud_security.png",
                            logo: "MEDCORP",
                            tags: ["Ransomware", "SOC"],
                            href: "/case-studies",
                            description: ""
                        },
                        {
                            title: "DDoS Mitigation at Scale",
                            image: "/images/generated/case_study_data_analytics.png",
                            logo: "E-STREAM",
                            tags: ["DDoS", "Network"],
                            href: "/case-studies",
                            description: ""
                        },
                        {
                            title: "Data Exfiltration Prevented",
                            image: "/images/generated/case_study_university_cloud.png",
                            logo: "FINBANK",
                            tags: ["DLP", "Compliance"],
                            href: "/case-studies",
                            description: ""
                        }
                    ]}
                />
            </div>
        </ServiceLayout>
    );
}
