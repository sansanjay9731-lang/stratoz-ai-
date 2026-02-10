import Image from 'next/image';
import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { CommandLineIcon, RocketLaunchIcon, ServerStackIcon } from '@heroicons/react/24/outline';

export default function DevOpsPage() {
    return (
        <ServiceLayout
            title="AI-Driven DevOps"
            subtitle="Autonomous Delivery Pipelines"
            tagline="Zero-Touch Operations"
            description="We build self-repairing delivery pipelines where AI is your first line of defense. Catch bugs, optimizing costs, and deploy with confidence."
        >
            {/* Feature Showcase: Pipeline Visual */}
            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-900/10 border border-slate-100 group aspect-[4/3] bg-slate-50">
                            <div className="absolute inset-0 bg-purple-500/5 mix-blend-overlay z-10 transition-opacity group-hover:opacity-0"></div>
                            <Image
                                src="/images/generated/devops.png"
                                alt="CI/CD Pipeline Visual"
                                width={800}
                                height={600}
                                className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-6 tracking-widest uppercase">
                            Zero-Touch Delivery
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                            Cognitive CI/CD
                        </h2>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                            Traditional pipelines are dumb. Ours are intelligent. They analyze code quality, security vulnerabilities, and performance regressions using AI agents before code ever reaches production.
                        </p>

                        <div className="grid gap-4">
                            {[
                                { title: "Automated Code Review", desc: "Security & Logic checks by AI Agents", color: "bg-blue-600" },
                                { title: "Smart Rollbacks", desc: "Anomaly detection triggers instant revert", color: "bg-purple-600" },
                                { title: "Predictive Provisioning", desc: "Infra scales ahead of deployment load", color: "bg-emerald-600" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-default">
                                    <span className={`w-3 h-3 mt-1.5 rounded-full ${item.color} flex-shrink-0 group-hover:scale-125 transition-transform`}></span>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
                                        <p className="text-slate-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* NEW SECTION: DevOps Toolchain */}
            <div className="mb-32 py-16 border-y border-slate-100 bg-slate-50/50 -mx-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)]">
                <div className="text-center mb-16">
                    <span className="text-purple-600 font-bold tracking-widest uppercase text-xs">Best-in-Class</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">The Modern DevOps Toolchain</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">We orchestrate the industry's most powerful tools into a unified delivery platform.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center items-center">
                    {['GitHub', 'GitLab', 'Jenkins', 'CircleCI', 'ArgoCD', 'Kubernetes', 'Docker', 'Terraform', 'Ansible', 'Prometheus', 'Grafana', 'PagerDuty'].map((tech) => (
                        <div key={tech} className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-600 font-bold text-lg hover:text-purple-600 hover:shadow-md transition-all cursor-default">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>

            {/* NEW SECTION: Methodology */}
            <div className="mb-24">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-xs">The Flow</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">Continuous Delivery Model</h2>
                </div>

                <div className="relative">
                    {/* Connecting Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>

                    <div className="grid lg:grid-cols-4 gap-8 relative z-10">
                        {[
                            { step: "01", title: "Plan", desc: "Collaborative backlog management and sprint planning." },
                            { step: "02", title: "Code", desc: "AI-assisted development with automated linting." },
                            { step: "03", title: "Test", desc: "Parallelized regression and functional testing suites." },
                            { step: "04", title: "Release", desc: "Canary deployments with automated health checks." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg hover:-translate-y-2 transition-transform duration-300">
                                <div className="text-4xl font-black text-slate-100 mb-4">{item.step}</div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-slate-500">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-24">
                {/* CI */}
                <div className="bg-white p-10 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-8 text-blue-600">
                        <CommandLineIcon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Intelligent Integration</h3>
                    <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                        Automated build sequences that learn from past failures to optimize testing strategies.
                    </p>
                    <ul className="space-y-4 border-t border-slate-100 pt-6">
                        <li className="flex items-center justify-between text-base">
                            <span className="font-bold text-slate-700">GitHub Actions</span>
                            <span className="text-xs font-mono px-2 py-1 rounded bg-slate-100 text-slate-500 uppercase">Workflow</span>
                        </li>
                        <li className="flex items-center justify-between text-base">
                            <span className="font-bold text-slate-700">SonarQube + AI</span>
                            <span className="text-xs font-mono px-2 py-1 rounded bg-slate-100 text-slate-500 uppercase">Quality</span>
                        </li>
                    </ul>
                </div>

                {/* CD */}
                <div className="bg-white p-10 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-purple-200 transition-all duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mb-8 text-purple-600">
                        <RocketLaunchIcon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Predictive Delivery</h3>
                    <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                        Blue/Green deployments managed by risk-scoring agents that verify health in real-time.
                    </p>
                    <ul className="space-y-4 border-t border-slate-100 pt-6">
                        <li className="flex items-center justify-between text-base">
                            <span className="font-bold text-slate-700">ArgoCD</span>
                            <span className="text-xs font-mono px-2 py-1 rounded bg-slate-100 text-slate-500 uppercase">GitOps</span>
                        </li>
                        <li className="flex items-center justify-between text-base">
                            <span className="font-bold text-slate-700">Spinnaker</span>
                            <span className="text-xs font-mono px-2 py-1 rounded bg-slate-100 text-slate-500 uppercase">Orchestration</span>
                        </li>
                    </ul>
                </div>

                {/* IaC */}
                <div className="bg-white p-10 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-green-200 transition-all duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mb-8 text-green-600">
                        <ServerStackIcon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Self-Healing Infra</h3>
                    <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                        Infrastructure as Code that automatically corrects drift and security misconfigurations.
                    </p>
                    <ul className="space-y-4 border-t border-slate-100 pt-6">
                        <li className="flex items-center justify-between text-base">
                            <span className="font-bold text-slate-700">Terraform</span>
                            <span className="text-xs font-mono px-2 py-1 rounded bg-slate-100 text-slate-500 uppercase">Provisioning</span>
                        </li>
                        <li className="flex items-center justify-between text-base">
                            <span className="font-bold text-slate-700">Crossplane</span>
                            <span className="text-xs font-mono px-2 py-1 rounded bg-slate-100 text-slate-500 uppercase">K8s Native</span>
                        </li>
                    </ul>
                </div>
            </div>
        </ServiceLayout>
    );
}
