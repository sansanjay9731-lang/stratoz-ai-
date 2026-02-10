import { Container } from '@/components/ui/Container';

const steps = [
    { title: "Assess", desc: "Gap analysis, risk assessment, and maturity scoring against global standards." },
    { title: "Plan", desc: "Strategic roadmap design, policy formulation, and control framework definition." },
    { title: "Implement", desc: "Deploying technical controls, process changes, and team training modules." },
    { title: "Monitor", desc: "Continuous automated monitoring, periodic audits, and incident readiness." }
];

export function Framework() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-100 to-transparent" />

            <Container className="relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        How We Work
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        A proven methodology ensuring predictable outcomes for complex AI and compliance programs.
                    </p>
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                    {steps.map((s, i) => (
                        <div key={s.title} className="relative group overflow-hidden bg-white p-10 rounded-[2.5rem] border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                            {/* Large Typographic Background Numeral */}
                            <div className="absolute -top-6 -left-4 text-[9rem] font-black text-slate-50 group-hover:text-blue-50 transition-colors pointer-events-none tracking-tighter opacity-80">
                                {i + 1}
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{s.title}</h3>
                                <p className="text-gray-500 text-lg leading-relaxed">
                                    {s.desc}
                                </p>
                            </div>

                            {/* Subtle Accent Glow */}
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors" />
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
