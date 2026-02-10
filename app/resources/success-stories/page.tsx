import { Container } from '@/components/ui/Container';

export default function SuccessStoriesPage() {
    return (
        <main className="pt-32 pb-20 bg-[#FAFAFA] min-h-screen">
            <Container>
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-sm font-semibold text-blue-700 mb-6 uppercase tracking-wide">
                        Enterprise Impact
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Success Stories</h1>
                    <p className="text-xl text-gray-600">
                        See how established enterprises are transforming with Stratoz AI.
                    </p>
                </div>
                <div className="space-y-8">
                    {[
                        {
                            company: "InnovatePay",
                            industry: "FinTech",
                            title: "98% Reduction in Deployment Lead Time",
                            desc: "How a leading payment processor modernized their DevOps pipeline to achieve daily deployments."
                        },
                        {
                            company: "GlobalCap Financial",
                            industry: "Asset Management",
                            title: "Autonomous Compliance at Scale",
                            desc: "Deploying Agentic AI to monitor millions of transactions in real-time with sub-60s latency."
                        }
                    ].map((story, i) => (
                        <div key={i} className="flex flex-col md:flex-row gap-8 bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-blue-200 transition-all group">
                            <div className="w-full md:w-1/3 bg-blue-50 rounded-xl flex items-center justify-center min-h-[200px]">
                                <span className="text-blue-700 font-bold text-xl">{story.company}</span>
                            </div>
                            <div className="flex-1 flex flex-col justify-center">
                                <div className="text-sm text-blue-600 font-bold mb-2 uppercase tracking-wide">{story.industry}</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors">{story.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">{story.desc}</p>
                                <button className="self-start text-gray-900 text-sm font-bold border-b-2 border-blue-600 pb-1 hover:text-blue-700 transition-colors flex items-center gap-2 group/btn">
                                    View Case Study
                                    <span className="transform transition-transform group-hover/btn:translate-x-1">→</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </main>
    );
}
