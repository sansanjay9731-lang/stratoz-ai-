import Image from 'next/image';
import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { CpuChipIcon, ChatBubbleLeftRightIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/outline';

export default function AgenticAIPage() {
    return (
        <ServiceLayout
            title="Agentic AI Solutions"
            subtitle="Autonomous Operations"
            tagline="Born to be Autonomous"
            description="The Future of Autonomous Operations. Deploy AI agents that plan, execute, and learn."
        >
            <div className="grid lg:grid-cols-2 gap-12 mb-32 items-center">
                <div className="space-y-8">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-4">Autonomous Business Process Optimization</h2>
                        <p className="text-gray-400 leading-relaxed text-lg">Deploy AI agents that manage and execute end-to-end processes—supply chain, reconciliation, marketing—reducing cycle times by 90%.</p>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-4">Intelligent Customer Engagement</h2>
                        <p className="text-gray-400 leading-relaxed text-lg">Persistent AI agents that manage customer lifecycles, offering personalized support and proactive problem-solving at infinite scale.</p>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-4">Continuous Code & Deployment</h2>
                        <p className="text-gray-400 leading-relaxed text-lg">Agents that monitor system health, detect anomalies, diagnose roots, and even generate and deploy fixes automatically.</p>
                    </div>
                </div>
                <div className="bg-[#151A21] p-10 rounded-[2rem] border border-white/5 hover:border-purple-500/20 transition-all duration-300 shadow-2xl">
                    <h3 className="text-2xl font-bold text-white mb-6">The Stratoz AI Advantage</h3>
                    <p className="text-gray-400 mb-8 leading-relaxed text-lg">Strategy meets execution. Our deep expertise in AI, cloud-native development, and DevOps ensures your Agentic AI deployment is stable, secure, and ready for enterprise scale.</p>
                    <ul className="space-y-6">
                        {[
                            { icon: CpuChipIcon, text: "Advanced Research & Analysis Agents" },
                            { icon: WrenchScrewdriverIcon, text: "Self-Healing Infrastructure" },
                            { icon: ChatBubbleLeftRightIcon, text: "Human-like Interaction Models" }
                        ].map((item, i) => (
                            <li key={i} className="flex gap-4 items-center text-gray-300 group">
                                <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
                                    <item.icon className="w-6 h-6 text-purple-400" />
                                </div>
                                <span className="font-medium">{item.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Feature Showcase: Agent Orchestrator */}
            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10 group aspect-square bg-[#0B0F14]">
                            <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay z-10 transition-opacity group-hover:opacity-0"></div>
                            <Image
                                src="/images/generated/agentic_ai.png"
                                alt="Agent Network Visualization"
                                width={800}
                                height={800}
                                className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold mb-6 tracking-widest uppercase border border-blue-500/20">
                            Orchestration Layer
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Autonomous Agent Orchestration</h2>
                        <p className="text-gray-400 text-xl mb-10 leading-relaxed font-medium">
                            Watch your workforce multiply. Our orchestration layer coordinates specialized agents (Researcher, Coder, Reviewer) to execute complex workflows autonomously.
                        </p>

                        <div className="space-y-4">
                            {[
                                { text: "Multi-Agent Collaboration Graphs", color: "bg-blue-500" },
                                { text: "Human-in-the-Loop Approval Gates", color: "bg-purple-500" },
                                { text: "Self-Correction & Reasoning Loops", color: "bg-emerald-500" }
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

            {/* NEW SECTION: Agentic Tech Stack */}
            <div className="mb-32 py-16 border-y border-white/5 bg-[#10141A] -mx-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)]">
                <div className="text-center mb-16">
                    <span className="text-purple-500 font-bold tracking-widest uppercase text-xs">Modern Stack</span>
                    <h2 className="text-3xl font-bold text-white mt-2 mb-4">Agent Frameworks & Tools</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">We build on the world's most powerful agentic and orchestration libraries.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center items-center">
                    {['LangGraph', 'AutoGen', 'CrewAI', 'LlamaIndex', 'OpenAI Swarm', 'Vercel AI SDK', 'Supabase', 'Qdrant', 'LangSmith', 'Portkey'].map((tech) => (
                        <div key={tech} className="p-6 bg-[#151A21] rounded-2xl border border-white/5 text-gray-300 font-bold text-lg hover:text-purple-400 hover:border-purple-500/30 transition-all cursor-default">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>

            {/* Industry Use Cases */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-6">Applied Autonomy</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">Real-world applications where agents are replacing manual workflows today.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "Customer Support", desc: "Tier 1 & 2 automations where agents resolve complex queries, process refunds, and update records.", color: "text-blue-500", border: "hover:border-blue-500/50" },
                        { title: "LegalTech", desc: "Agents reading thousands of pages of contracts to identify risks, clauses, and anomalies in minutes.", color: "text-purple-500", border: "hover:border-purple-500/50" },
                        { title: "Market Research", desc: "Agents scraping web data, synthesizing trends, and generating comprehensive competitor analysis reports.", color: "text-emerald-500", border: "hover:border-emerald-500/50" }
                    ].map((item, i) => (
                        <div key={i} className={`bg-[#10141A] p-10 rounded-3xl border border-white/5 ${item.border} transition-all duration-300 hover:-translate-y-1 group`}>
                            <div className={`${item.color} font-bold mb-4 text-xs uppercase tracking-widest`}>{item.title}</div>
                            <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <div className="inline-block px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold mb-6 tracking-widest uppercase border border-purple-500/20">
                            Architecture
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-6">Conversational Analytics: The Data Agent</h2>
                        <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                            Move beyond chatbots. We deploy autonomous, goal-oriented entities designed to understand natural language, reason over complex data, and execute multi-step workflows.
                        </p>

                        <div className="space-y-6">
                            <div className="bg-[#151A21] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-colors">
                                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                                    <CpuChipIcon className="w-5 h-5 text-purple-400" />
                                    Serverless Cognitive Engine
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Elastic core that scales from zero to hundreds of instances instantly to meet demand spikes.
                                </p>
                            </div>
                            <div className="bg-[#151A21] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-colors">
                                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                                    <ChatBubbleLeftRightIcon className="w-5 h-5 text-purple-400" />
                                    ReAct Memory OS
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Maintains long-term session memory to decompose complex goals into executable steps.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/20 group">
                        <div className="absolute inset-0 bg-purple-500/10 mix-blend-overlay z-10"></div>
                        <img
                            src="/images/generated/ai_editor_interface_dark.png"
                            alt="AI Agent Interface"
                            className="w-full h-auto transform transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                    </div>
                </div>
            </div>

            {/* Case Study */}
            <div className="mb-24">
                <div className="bg-gradient-to-br from-[#151A21] to-[#0B0F14] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
                    <div className="grid lg:grid-cols-2">
                        <div className="relative h-64 lg:h-auto min-h-[400px] border-b lg:border-b-0 lg:border-r border-white/5">
                            <img
                                src="/images/generated/insight_governance_ai.png"
                                alt="GlobalCap Compliance Dashboard"
                                className="absolute inset-0 w-full h-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#151A21] via-transparent to-transparent lg:bg-gradient-to-r"></div>
                            <div className="absolute bottom-8 left-8">
                                <div className="inline-block px-3 py-1 rounded-full bg-blue-500/80 text-white text-xs font-bold mb-2">CASE STUDY</div>
                                <div className="text-2xl font-bold text-white">GlobalCap Financial</div>
                            </div>
                        </div>
                        <div className="p-10 lg:p-16">
                            <h2 className="text-3xl font-bold text-white mb-6">Autonomous Compliance at Scale</h2>
                            <div className="space-y-6 text-gray-400 mb-10">
                                <p>
                                    <strong className="text-white block mb-2">Challenge</strong>
                                    Manual compliance could not keep up with data velocity, leading to delayed risk ID and high operational costs.
                                </p>
                                <p>
                                    <strong className="text-white block mb-2">Solution</strong>
                                    We deployed a swarm of Agents for data ingestion, scoring, investigation, and escalation.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
                                <div>
                                    <div className="text-3xl font-bold text-white mb-1">Sub-60s</div>
                                    <div className="text-sm text-gray-500">Risk Flagging Time</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-white mb-1">&lt;5%</div>
                                    <div className="text-sm text-gray-500">False Positive Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ServiceLayout>
    );
}
