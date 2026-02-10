import { Container } from '@/components/ui/Container';

export default function BlogsPage() {
    return (
        <main className="pt-32 pb-20 bg-[#FAFAFA] min-h-screen">
            <Container>
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-sm font-semibold text-blue-700 mb-6 uppercase tracking-wide">
                        Knowledge Hub
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Latest Insights</h1>
                    <p className="text-xl text-gray-600">
                        Expert perspectives on AI governance, cloud security, and compliance.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Scaling GenAI Responsibly",
                            desc: "Moving from PoC to Production. How to deploy LLMs in the enterprise without compromising security or data privacy.",
                            tag: "Generative AI",
                            image: "/images/generated/insight_genai_scaling.png"
                        },
                        {
                            title: "Mastering Cloud Costs (FinOps)",
                            desc: "Stop bleeding budget. 5 Strategies to optimize your cloud spend and align engineering with finance teams.",
                            tag: "Cloud FinOps",
                            image: "/images/generated/insight_finops_cloud.png"
                        },
                        {
                            title: "EU AI Act & Global Governance",
                            desc: "Navigating the new regulatory landscape. What the EU AI Act means for global enterprises building AI today.",
                            tag: "AI Governance",
                            image: "/images/generated/insight_governance_ai.png"
                        },
                        {
                            title: "Understanding the DPDP Act",
                            desc: "Implications for FinTech. An in-depth analysis of India's new data privacy regulations for the financial sector.",
                            tag: "Compliance",
                            // Using a relevant image if available otherwise falling back to a pattern or keeping it text-heavy
                            image: "/images/generated/compliance_center_dashboard.png"
                        },
                        {
                            title: "Legacy to Cloud Native in 90 Days",
                            desc: "A blueprint for rapid modernization. How we migrated a monolithic banking app to microservices in record time.",
                            tag: "Modernization",
                            image: "/images/generated/cloud_migration_hub.png"
                        },
                        {
                            title: "DevSecOps: Shift Left Reality",
                            desc: "Integrating security into your CI/CD pipeline. Why waiting for post-deployment scans is a recipe for disaster.",
                            tag: "DevSecOps",
                            image: "/images/generated/devops_pipeline_visual.png"
                        }
                    ].map((blog, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all group cursor-pointer h-full flex flex-col">
                            <div className="h-48 relative overflow-hidden">
                                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full border border-gray-200 text-xs font-bold text-gray-900 uppercase tracking-wider shadow-sm">
                                    {blog.tag}
                                </div>
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{blog.title}</h3>
                                <p className="text-gray-500 text-sm mb-6 flex-1 leading-relaxed">{blog.desc}</p>
                                <span className="text-blue-600 text-sm font-bold flex items-center gap-2 group/btn">
                                    Read Insight
                                    <span className="transform transition-transform group-hover/btn:translate-x-1">→</span>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </main>
    );
}
