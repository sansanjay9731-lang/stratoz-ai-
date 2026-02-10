import React from 'react';
import { Container } from '@/components/ui/Container';
import {
    CpuChipIcon,
    CloudArrowUpIcon,
    ChartBarIcon,
    CircleStackIcon,
    CodeBracketIcon,
    RocketLaunchIcon
} from '@heroicons/react/24/outline';

export default function AboutPage() {
    return (
        <div className="bg-[#0B0F14] min-h-screen">
            {/* Hero Section */}
            <section className="pt-32 pb-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <Container className="relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="text-blue-500 font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Stratoz AI</span>
                        <h1 className="text-5xl lg:text-7xl font-bold text-white mb-10 tracking-tight leading-[1.1]">
                            Advancing Human Potential <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Through Intelligent Innovation</span>
                        </h1>
                        <p className="text-xl text-gray-400 leading-relaxed mb-12">
                            Stratoz AI is a forward-thinking technology partner specializing in the integration of Artificial Intelligence and Cloud Infrastructure to drive digital transformation. We empower organizations to navigate the complexities of the modern digital landscape by providing scalable, intelligent solutions that enhance operational efficiency and foster innovation.
                        </p>
                    </div>
                </Container>
            </section>

            {/* Mission Section */}
            <section className="py-24 border-y border-white/5 bg-[#151A21]/30">
                <Container>
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-white mb-8">Our Mission</h2>
                            <p className="text-xl text-gray-400 leading-relaxed mb-8">
                                Our mission is to democratize access to advanced AI technologies. We strive to provide businesses of all sizes with the tools they need to automate processes, gain actionable insights from their data, and achieve sustainable growth in an increasingly automated world.
                            </p>
                            <div className="flex gap-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                    <RocketLaunchIcon className="w-8 h-8 text-blue-400" />
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                    <CpuChipIcon className="w-8 h-8 text-indigo-400" />
                                </div>
                            </div>
                        </div>
                        <div className="relative group overflow-hidden rounded-3xl">
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
                            <img
                                src="/images/about/technology_vision.png"
                                alt="Strategic Technological Vision"
                                className="relative w-full aspect-video object-cover rounded-3xl border border-white/10 shadow-2xl transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/60 to-transparent opacity-60" />
                        </div>
                    </div>
                </Container>
            </section>

            {/* What We Do */}
            <section className="py-32">
                <Container>
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold text-white mb-6">What We Do</h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            At Stratoz AI, we combine deep technical expertise with a client-centric approach to deliver high-impact results.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: CpuChipIcon,
                                title: 'AI Strategy & Implementation',
                                desc: 'We help businesses identify high-value AI use cases and deploy custom machine learning models tailored to their specific needs.',
                                color: 'blue'
                            },
                            {
                                icon: CloudArrowUpIcon,
                                title: 'Cloud Transformation',
                                desc: 'We guide organizations through the journey of migrating to the cloud, ensuring secure, high-performance environments that scale with their business.',
                                color: 'indigo'
                            },
                            {
                                icon: ChartBarIcon,
                                title: 'Data Analytics',
                                desc: 'By leveraging advanced data processing, we turn raw information into strategic intelligence that informs better decision-making.',
                                color: 'purple'
                            },
                            {
                                icon: CodeBracketIcon,
                                title: 'Automation Solutions',
                                desc: 'We design and implement intelligent automation that reduces manual overhead and optimizes complex workflows.',
                                color: 'cyan'
                            }
                        ].map((service, i) => (
                            <div key={i} className="group p-8 bg-[#151A21] rounded-[2rem] border border-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-2">
                                <div className={`w-14 h-14 rounded-2xl bg-${service.color}-500/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                    <service.icon className={`w-8 h-8 text-${service.color}-400`} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Why Choose Us */}
            <section className="py-32 bg-[#151A21]/50 border-t border-white/5">
                <Container>
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl font-bold text-white mb-10">Why Choose Stratoz AI?</h2>
                        <p className="text-xl text-gray-400 leading-relaxed mb-12">
                            We believe that technology should be a catalyst for human potential. Our team of experts is committed to delivering solutions that are not only technologically advanced but also ethically grounded and easy to integrate. We partner with our clients to ensure long-term success through continuous support and evolving strategies that keep them at the forefront of their industries.
                        </p>
                        <div className="flex flex-wrap justify-center gap-12 pt-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-1">Expert Led</div>
                                <div className="text-blue-500 tracking-widest uppercase text-[10px] font-bold">Deep Specialization</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-1">Ethical AI</div>
                                <div className="text-blue-500 tracking-widest uppercase text-[10px] font-bold">Trusted Frameworks</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-1">Continuous</div>
                                <div className="text-blue-500 tracking-widest uppercase text-[10px] font-bold">Ongoing Partnership</div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
}
