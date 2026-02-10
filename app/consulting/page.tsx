import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { LightBulbIcon, UsersIcon, CurrencyDollarIcon, PresentationChartLineIcon } from '@heroicons/react/24/outline';
import { FeaturedCaseStudies } from '@/components/ui/FeaturedCaseStudies';

export default function ConsultingPage() {
    return (
        <ServiceLayout
            title="Cloud Consulting"
            subtitle="Strategic Cloud Leadership"
            tagline="Navigate with Confidence"
            description="Expert guidance to define your cloud strategy, optimize costs, and accelerate innovation. We act as your specialized cloud center of excellence."
        >
            <div className="mb-24">
                <div className="text-center mb-16">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold mb-6 tracking-widest uppercase">Engagement Models</div>
                    <h2 className="text-3xl font-bold text-white mb-6">Built for Your Needs</h2>
                    <p className="text-gray-400 max-w-3xl mx-auto">
                        Whether you need a specific project delivered or a long-term partner to augment your team, we fit into your workflow.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 mb-20">
                    <div className="bg-[#151A21] p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all">
                        <PresentationChartLineIcon className="w-12 h-12 text-blue-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-4">Project-Based</h3>
                        <p className="text-gray-400 text-sm mb-6 min-h-[40px]">Defined scope, defined budget. Perfect for migrations, audits, or MVP builds.</p>
                        <ul className="text-sm space-y-2 text-gray-500">
                            <li>• Fixed Timeline</li>
                            <li>• Deliverable Focused</li>
                            <li>• Full Team pod</li>
                        </ul>
                    </div>

                    <div className="bg-[#151A21] p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all">
                        <UsersIcon className="w-12 h-12 text-blue-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-4">Staff Augmentation</h3>
                        <p className="text-gray-400 text-sm mb-6 min-h-[40px]">Rent a Cloud Architect or DevOps Engineer to embed within your existing squad.</p>
                        <ul className="text-sm space-y-2 text-gray-500">
                            <li>• Monthly Retainer</li>
                            <li>• Flexible Scaling</li>
                            <li>• Direct Management</li>
                        </ul>
                    </div>

                    <div className="bg-[#151A21] p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all">
                        <LightBulbIcon className="w-12 h-12 text-blue-500 mb-6" />
                        <h3 className="text-xl font-bold text-white mb-4">Advisory (CTOaaS)</h3>
                        <p className="text-gray-400 text-sm mb-6 min-h-[40px]">High-level architectural guidance and roadmap planning for leadership.</p>
                        <ul className="text-sm space-y-2 text-gray-500">
                            <li>• Strategic Reviews</li>
                            <li>• Vendor Selection</li>
                            <li>• Technology Roadmap</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center bg-[#151A21]/50 border border-white/5 rounded-3xl p-12 backdrop-blur-sm">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-6">Focus Area: FinOps</h2>
                    <p className="text-gray-400 leading-relaxed mb-6">
                        One of our most popular consulting engagements. We analyze your cloud bill and implement architectural changes to reduce waste.
                    </p>
                    <div className="flex gap-8">
                        <div>
                            <div className="text-3xl font-bold text-green-400 mb-1">30%</div>
                            <div className="text-xs text-gray-500 uppercase">Avg. Savings</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-white mb-1">2 Wks</div>
                            <div className="text-xs text-gray-500 uppercase">ROI Timeline</div>
                        </div>
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"></div>
                    <div className="relative bg-[#0B0F14] p-6 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-4 mb-4">
                            <CurrencyDollarIcon className="w-8 h-8 text-green-500" />
                            <div className="text-white font-bold">Cost Analysis Report</div>
                        </div>
                        <div className="space-y-3 font-mono text-sm text-gray-400">
                            <div className="flex justify-between">
                                <span>Unattached EBS</span>
                                <span className="text-red-400">-$450/mo</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Nat Gateway Idle</span>
                                <span className="text-red-400">-$1200/mo</span>
                            </div>
                            <div className="flex justify-between pt-3 border-t border-white/10">
                                <span className="text-white">Potential Savings</span>
                                <span className="text-green-400 font-bold">$1,650/mo</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Case Studies */}
            <div className="mb-12">
                <FeaturedCaseStudies
                    title="Transformation Stories"
                    subtitle="Proven Results"
                    items={[
                        {
                            title: "Global Retailer Migration",
                            image: "/images/generated/case_study_retail_migration.png",
                            logo: "RETAIL.CO",
                            tags: ["Migration", "AWS"],
                            href: "/case-studies",
                            description: ""
                        },
                        {
                            title: "FinTech Security Overhaul",
                            image: "/images/generated/compliance_center_dashboard.png",
                            logo: "PAYSECURE",
                            tags: ["Security", "FinOps"],
                            href: "/case-studies",
                            description: ""
                        },
                        {
                            title: "SaaS Scalability Project",
                            image: "/images/generated/cloud_migration_hub.png",
                            logo: "CLOUD.X",
                            tags: ["Scale", "Arquitecture"],
                            href: "/case-studies",
                            description: ""
                        }
                    ]}
                />
            </div>
        </ServiceLayout>
    );
}
