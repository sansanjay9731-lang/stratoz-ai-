import Image from 'next/image';
import { ServiceLayout } from '@/components/layout/ServiceLayout';
import { ArrowRightIcon, CircleStackIcon, ChartBarIcon, CpuChipIcon, CubeTransparentIcon } from '@heroicons/react/24/outline';
import { Container } from '@/components/ui/Container';

export default function DataAnalyticsPage() {
    return (
        <ServiceLayout
            title="Data And Analytics"
            subtitle="Unlock Your Business Intelligence"
            tagline="Competitive Advantage"
            description="Your data holds the key to competitive advantage—but only if you can unlock it. At StratozAI, our Analytics solutions are designed to move beyond traditional reporting, helping you discover hidden gems and predictive insights that drive intelligent business decisions."
        >
            {/* Introduction Section */}
            <div className="mb-24 max-w-4xl mx-auto text-center">
                <p className="text-xl text-gray-400 leading-relaxed">
                    Unlocking value from data and AI faster to help you scale and transform your digital business. We provide end-to-end services to transform your raw data into actionable Business Intelligence.
                </p>
            </div>

            {/* Core Services Section */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <span className="text-blue-500 text-sm font-bold tracking-widest uppercase mb-4 block">What We Do</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Actionable Intelligence Services</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        {
                            title: "Scalable Data Lake & Warehouse Design",
                            desc: "We build flexible, cost-optimized data architectures in the cloud, ensuring your platform can handle any volume and velocity of data.",
                            icon: CircleStackIcon,
                            color: "text-blue-500",
                            bg: "bg-blue-500/10"
                        },
                        {
                            title: "Real-Time Data Processing",
                            desc: "Implement event-driven and stream analytics to get real-time data insights when they matter most, empowering faster response times.",
                            icon: CpuChipIcon,
                            color: "text-cyan-500",
                            bg: "bg-cyan-500/10"
                        },
                        {
                            title: "Advanced Analytics & Predictive Modeling",
                            desc: "Apply machine learning and AI to your clean data to uncover patterns and gain a decisive edge in your market.",
                            icon: CubeTransparentIcon,
                            color: "text-indigo-500",
                            bg: "bg-indigo-500/10"
                        },
                        {
                            title: "Self-Service BI & Visualization",
                            desc: "Empower your teams with intuitive, cloud-based tools that allow them to explore data independently and foster a data-driven culture.",
                            icon: ChartBarIcon,
                            color: "text-emerald-500",
                            bg: "bg-emerald-500/10"
                        }
                    ].map((service, i) => (
                        <div key={i} className="group p-8 rounded-[2rem] bg-[#151A21] border border-white/5 hover:border-white/20 transition-all duration-300">
                            <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6`}>
                                <service.icon className={`w-8 h-8 ${service.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 leading-tight">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Cloud-Native Analytics Visual */}
            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Cloud-Native Analytics</h2>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                            Stop managing infrastructure and start mining insights. Partner with StratozAI to build a cutting-edge, cloud-native analytics capability that turns data into pure business value.
                        </p>
                        <div className="space-y-4">
                            {['Multi-Cloud Integration', 'Real-Time Transforms', 'Actionable Insights'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-white font-medium">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group">
                        <Image
                            src="/images/cloud-native-analytics.png"
                            alt="Cloud Native Analytics Strategy - Premium Version"
                            width={1200}
                            height={800}
                            className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>
            </div>

            {/* Data Modernization Strategy Visual */}
            <div className="mb-32 py-24 bg-[#0B0F14] border-y border-white/5 rounded-[3rem]">
                <Container>
                    <div className="text-center mb-16">
                        <span className="text-blue-500 text-sm font-bold tracking-widest uppercase mb-4 block">Strategic Architecture</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Data Modernization Strategy</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            A comprehensive roadmap from ingestion to visualization, ensuring every data point contributes to your bottom line.
                        </p>
                    </div>
                    <div className="max-w-4xl mx-auto relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group bg-white/5">
                        <Image
                            src="/images/data-modernization-strategy.png"
                            alt="Data Modernization Strategy Diagram - Premium Version"
                            width={1000}
                            height={500}
                            className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </Container>
            </div>

            {/* Case Study Section */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <span className="text-blue-500 text-sm font-bold tracking-widest uppercase mb-4 block">Success Stories</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Data Discovery Journey</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        See how we've helped global enterprises transform their data architecture on AWS.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {/* Case Study Card 1: Global Finance Corp */}
                    <div className="group relative h-[600px] rounded-[2.5rem] overflow-hidden cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-500 shadow-2xl">
                        {/* Background Image (Placeholder until specific image generated) */}
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-blue-900 to-black"></div>
                        <div className="absolute inset-0 bg-blue-600/20 mix-blend-multiply opacity-80"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                        {/* Content */}
                        <div className="absolute inset-0 p-12 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <div className="text-xl font-black text-white tracking-tighter opacity-90 uppercase">Global Finance Corp</div>
                                <div className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] text-white font-bold uppercase tracking-widest border border-white/20">
                                    AWS Cloud
                                </div>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-white mb-6 leading-tight">
                                    Data Lake Infrastructure Setup on AWS Cloud Platform
                                </h3>
                                <p className="text-gray-300 mb-8 line-clamp-3">
                                    Rapidly expanding financial services firm unified multiple disparate structured and unstructured data sources into a scalable, high-performing data lake.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-10">
                                    {["Big Data", "Real-Time Analytics", "AWS DMS", "Amazon S3"].map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] text-white/70 font-bold uppercase tracking-widest border border-white/5">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="inline-flex items-center gap-3 text-white font-black text-xs tracking-[0.2em] uppercase border-b-2 border-white pb-1 group-hover:gap-5 transition-all">
                                    READ CASE STUDY
                                    <ArrowRightIcon className="w-4 h-4" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Placeholder for Second Case Study to maintain balance */}
                    <div className="bg-[#151A21] rounded-[2.5rem] p-12 border border-white/5 border-dashed flex flex-col justify-center items-center text-center">
                        <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-8">
                            <ChartBarIcon className="w-10 h-10 text-blue-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Your Success Story Here</h3>
                        <p className="text-gray-400 mb-8 max-w-sm">
                            Ready to transform your data into a competitive advantage? Let's build your next-gen analytics platform together.
                        </p>
                        <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-500 transition-all hover:scale-105 shadow-lg shadow-blue-600/25">
                            Contact Us Today
                        </button>
                    </div>
                </div>
            </div>
        </ServiceLayout>
    );
}
