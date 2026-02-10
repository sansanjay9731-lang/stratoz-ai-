import Image from 'next/image';
import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { SparklesIcon, CircleStackIcon, CpuChipIcon } from '@heroicons/react/24/outline';

import { TechStackMarquee } from '@/components/ui/TechStackMarquee';
import { FAQSection } from '@/components/ui/FAQSection';
import { RelatedInsights } from '@/components/ui/RelatedInsights';

export default function AIMLPage() {
    return (
        <ServiceLayout
            title="AI, Machine Learning & GenAI"
            subtitle="Democratizing Intelligence"
            description="Translate complex concepts into practical automation and prediction tools. Your path to intelligence starts here."
        >
            {/* Tech Stack Marquee */}
            <div className="mb-32">
                <TechStackMarquee
                    title="Our AI Intelligence Stack"
                    items={[
                        { name: "TensorFlow" },
                        { name: "PyTorch" },
                        { name: "OpenAI GPT-4" },
                        { name: "Google Vertex AI" },
                        { name: "Azure OpenAI" },
                        { name: "LangChain" },
                        { name: "Hugging Face" },
                        { name: "Pinecone" },
                        { name: "LlamaIndex" },
                        { name: "AWS SageMaker" }
                    ]}
                />
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-32">
                {[
                    {
                        title: "Artificial Intelligence",
                        desc: "Translate complex concepts into practical automation and prediction tools.",
                        icon: CpuChipIcon
                    },
                    {
                        title: "Machine Learning (ML)",
                        desc: "Full lifecycle management: data prep, model training, deployment, and validation.",
                        icon: CircleStackIcon
                    },
                    {
                        title: "Generative AI",
                        desc: "LLMs and RAG solutions to create content, automate support, and accelerate research.",
                        icon: SparklesIcon
                    }
                ].map((feature, i) => (
                    <div key={i} className="bg-[#151A21] p-10 rounded-[2rem] border border-white/5 hover:border-violet-500/50 transition-all duration-300 hover:-translate-y-2 group shadow-lg">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-violet-500/20 transition-colors">
                            <feature.icon className="w-8 h-8 text-violet-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-lg">{feature.desc}</p>
                    </div>
                ))}
            </div>

            {/* Feature Showcase: MLOps */}
            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10 group aspect-[4/3] bg-[#0B0F14]">
                            <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay z-10 transition-opacity group-hover:opacity-0"></div>
                            <Image
                                src="/images/generated/ml_training.png"
                                alt="MLOps Control Tower Visual"
                                width={800}
                                height={600}
                                className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold mb-6 tracking-widest uppercase border border-blue-500/20">
                            Production Grade
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">MLOps Control Tower</h2>
                        <p className="text-gray-400 text-xl mb-10 leading-relaxed font-medium">
                            Take models from research to production reliability. Monitor drift, manage feature stores, and automate retraining pipelines from a single pane of glass.
                        </p>
                        <div className="grid gap-4">
                            {[
                                { text: "Model Drift Detection", color: "bg-blue-500" },
                                { text: "Feature Store Management", color: "bg-purple-500" },
                                { text: "Automated Hyperparameter Tuning", color: "bg-emerald-500" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                    <span className={`w-2 h-2 rounded-full ${item.color} shadow-[0_0_10px_currentColor]`}></span>
                                    <span className="text-gray-200 font-medium">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Industry Use Cases */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-6">AI Transforming Industries</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">Scalable intelligence deployed across key sectors.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Diagnostics", desc: "Computer vision models assisting radiologists by identifying anomalies in X-rays with 99% accuracy.", color: "text-blue-500", border: "hover:border-blue-500/50" },
                        { title: "Retail", desc: "Recommendation engines processing user behavior to provide hyper-personalized product suggestions.", color: "text-purple-500", border: "hover:border-purple-500/50" },
                        { title: "Manufacturing", desc: "Visual inspection systems detecting product defects on the assembly line in milliseconds.", color: "text-green-500", border: "hover:border-green-500/50" }
                    ].map((item, i) => (
                        <div key={i} className={`bg-[#10141A] p-10 rounded-3xl border border-white/5 ${item.border} transition-all duration-300 hover:-translate-y-1 group`}>
                            <div className={`${item.color} font-bold mb-4 text-xs uppercase tracking-widest`}>{item.title}</div>
                            <h3 className="text-2xl font-bold text-white mb-4">{item.title} AI</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-6">The 5 Stage AI Quality Lifecycle Framework</h2>
                    <p className="text-gray-400 max-w-3xl mx-auto">
                        Quality and Responsible AI are two sides of the same coin. We utilize a rigorous 5-stage framework to ensure your AI models are robust, fair, and enterprise-ready.
                    </p>
                </div>

                <div className="space-y-8">
                    {[
                        {
                            step: "01",
                            title: "Data Governance & Readiness",
                            points: [
                                "Data Lineage & Labeling: Enforcing traceable protocols and dataset versioning.",
                                "Bias Detection: Pre-model checks for data bias to ensure representativeness.",
                                "Secure Access: Enforcing anonymization and strict access controls via catalogs."
                            ]
                        },
                        {
                            step: "02",
                            title: "Model Development & Validation",
                            points: [
                                "Multi-Split Validation: Using cross-domain validation, not just random splits.",
                                "Stress Testing: Testing on adversarial and out-of-distribution inputs.",
                                "Evaluation Beyond Accuracy: Focusing on fairness and robustness metrics."
                            ]
                        },
                        {
                            step: "03",
                            title: "Explainability & Documentation",
                            points: [
                                "Interpretable Techniques: Applying SHAP and LIME to understand decisions.",
                                "Model Cards: Comprehensive documentation of objectives and limitations.",
                                "Traceable Logs: Maintaining clear logs for auditability."
                            ]
                        },
                        {
                            step: "04",
                            title: "Risk Assurance & Responsible AI",
                            points: [
                                "Harm Assessment: Formal assessment of misuse risk.",
                                "Guardrail Policies: Defining non-negotiable guardrails for safety.",
                                "Human-in-the-Loop (HITL): Approval gates for high-risk outcomes."
                            ]
                        },
                        {
                            step: "05",
                            title: "Deployment & Continuous Improvement",
                            points: [
                                "Continuous Monitoring: Tracking drift, latency, and hallucination rates.",
                                "Safe Rollouts: Canary releases and shadow testing.",
                                "Reproducibility: Controlled retraining pipelines for consistency."
                            ]
                        }
                    ].map((stage, i) => (
                        <div key={i} className="bg-[#151A21] border border-white/5 rounded-2xl p-8 hover:border-violet-500/30 transition-all group">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="text-5xl font-bold text-white/5 group-hover:text-violet-500/20 transition-colors">
                                    {stage.step}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-white mb-4">{stage.title}</h3>
                                    <ul className="space-y-3">
                                        {stage.points.map((point, idx) => (
                                            <li key={idx} className="flex gap-3 text-gray-400">
                                                <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 flex-shrink-0"></span>
                                                <span className="text-base">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="max-w-5xl mx-auto bg-[#151A21]/50 p-10 lg:p-16 rounded-[2.5rem] border border-white/5 backdrop-blur-sm mb-24">
                <h2 className="text-4xl font-bold text-white mb-12 text-center">Full-Service Support</h2>
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
                    <div>
                        <h4 className="text-2xl text-white font-bold mb-4 flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]"></span>
                            Strategic AI Roadmap
                        </h4>
                        <p className="text-lg text-gray-400 pl-5 leading-relaxed">We design practical, high-ROI implementation strategies tailored to your business challenges.</p>
                    </div>
                    <div>
                        <h4 className="text-2xl text-white font-bold mb-4 flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]"></span>
                            Custom Model Development
                        </h4>
                        <p className="text-lg text-gray-400 pl-5 leading-relaxed">Expertise in building, training, and fine-tuning models exactly for your needs.</p>
                    </div>
                    <div>
                        <h4 className="text-2xl text-white font-bold mb-4 flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]"></span>
                            Seamless Integration
                        </h4>
                        <p className="text-lg text-gray-400 pl-5 leading-relaxed">Flawless integration of AI capabilities into your existing cloud infrastructure.</p>
                    </div>
                    <div>
                        <h4 className="text-2xl text-white font-bold mb-4 flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]"></span>
                            Ongoing Optimization
                        </h4>
                        <p className="text-lg text-gray-400 pl-5 leading-relaxed">Continuous monitoring to ensure models remain accurate and efficient.</p>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <FAQSection
                title="Common AI Questions"
                items={[
                    {
                        question: "How do we ensure data privacy with Generative AI?",
                        answer: "We tackle this head-on using a multi-layered approach involving data sanitization, local LLM deployment (when necessary), and strict enterprise-grade guardrails. We adhere to GDPR and DPDP compliance to ensure your proprietary data never leaks into public models."
                    },
                    {
                        question: "What is the typical timeline for an AI/ML project?",
                        answer: "Timelines vary by complexity. A Proof of Concept (PoC) typically takes 4-6 weeks. A full-scale deployment can range from 3-6 months. We emphasize an Agile 'MVP-first' approach to deliver tangible value early in the process."
                    },
                    {
                        question: "Can you help us build a custom LLM?",
                        answer: "Yes. While fine-tuning existing models (like Llama 3 or Mistral) is often sufficient and more cost-effective, we have the expertise to pre-train custom models if your domain requires highly specialized knowledge not found in public datasets."
                    },
                    {
                        question: "Do you offer post-deployment support?",
                        answer: "Absolutely. AI models are not 'set and forget'. We offer MLOps support packages to monitor model drift, re-train on new data, and ensure performance remains optimal over time."
                    },
                    {
                        question: "How do you handle 'Hallucinations' in RAG systems?",
                        answer: "We implement advanced RAG techniques such as 'Grounding', citation verification, and confidence scoring. If a model is unsure, we program it to admit ignorance rather than fabricate information."
                    }
                ]}
            />

            {/* Related Insights */}
            <RelatedInsights
                items={[
                    {
                        title: "The Agentic AI Revolution",
                        excerpt: "Why 2026 is the year of autonomous agents and how they differ from standard automation.",
                        category: "Trend Report",
                        href: "/services/agentic-ai",
                        date: "May 2026"
                    },
                    {
                        title: "Cloud Trust & Security",
                        excerpt: "The non-negotiable security protocols for deploying AI in regulated industries.",
                        category: "Compliance",
                        href: "/services/compliance",
                        date: "April 2026"
                    },
                    {
                        title: "Data-Driven Decision Making",
                        excerpt: "Moving from descriptive dashboards to prescriptive actions with AI.",
                        category: "Strategy",
                        href: "/services/data-analytics",
                        date: "March 2026"
                    }
                ]}
            />

        </ServiceLayout>
    );
}
