import { ServiceLayout } from '@/components/layout/ServiceLayout';
import {
    SparklesIcon,
    PaintBrushIcon,
    HomeModernIcon,
    ShoppingBagIcon,
    CubeTransparentIcon,
    CpuChipIcon,
    ServerIcon,
    ArrowPathIcon,
    CameraIcon
} from '@heroicons/react/24/outline';
import { FeaturedCaseStudies } from '@/components/ui/FeaturedCaseStudies';
import Link from 'next/link';

export default function VisionStudioPage() {
    return (
        <ServiceLayout
            title="Visionary Studio"
            subtitle="Generative AI for Visual Excellence"
            tagline="Refine Realities with AI"
            description="The enterprise-grade generative design workbench. Refine images with prompts, masks, and bespoke models significantly faster than traditional workflows."
        >
            {/* Hero Visual Override */}
            <div className="relative w-full h-[500px] mb-24 rounded-3xl overflow-hidden group">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: 'url(/images/generated/vision_studio_hero_abstract.png)' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/40 to-transparent"></div>
                <div className="absolute bottom-12 left-12 max-w-2xl">
                    <h2 className="text-4xl font-bold text-white mb-4">The Magic of AI at Your Fingertips</h2>
                    <p className="text-gray-200 text-lg leading-relaxed">
                        Give the text another drill: Generate images on demand aligned with your corporate design guidelines.
                        Visionary Studio leverages the power of AWS Bedrock & Stable Diffusion to empower marketing professionals and real estate agents alike.
                    </p>
                </div>
            </div>

            {/* Product Showcase: The AI Editor */}
            <div className="mb-32">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10 group">
                            <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay group-hover:bg-blue-500/10 transition-colors"></div>
                            {/* Mockup Image */}
                            <img
                                src="/images/generated/ai_editor_interface_dark.png"
                                alt="Visionary Studio Interface"
                                className="w-full h-auto transform transition-transform duration-700 group-hover:scale-[1.02]"
                            />
                            {/* Overlay Interaction Hint */}
                            <div className="absolute bottom-8 right-8 bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-lg shadow-lg">
                                <div className="text-xs text-blue-400 font-bold mb-1 uppercase tracking-wider">Active Prompt</div>
                                <div className="text-white font-mono text-sm">"Velvet blue modern sofa"</div>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
                            <PaintBrushIcon className="w-4 h-4" />
                            Live Demo Preview
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Create more with Visionary Studio.</h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Refine images with prompts & masks! Uncover the magic of our innovative solution, seamlessly blending user-friendly interfaces with Text2Image and Inpainting features.
                        </p>

                        <div className="space-y-6">
                            {[
                                {
                                    title: "Text2Image Generation",
                                    desc: "Generate high-fidelity assets from simple text descriptions.",
                                    icon: "sparkles"
                                },
                                {
                                    title: "Smart Inpainting",
                                    desc: "Select regions to mask and edit specific objects without affecting the scene.",
                                    icon: "brush"
                                },
                                {
                                    title: "Style Consistency",
                                    desc: "Train on your brand assets to ensure every output matches your visual ID.",
                                    icon: "cube"
                                }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 group/item">
                                    <div className="w-12 h-12 rounded-xl bg-[#151A21] flex items-center justify-center flex-shrink-0 border border-white/5 group-hover/item:border-blue-500/50 transition-colors">
                                        {item.icon === 'sparkles' && <SparklesIcon className="w-6 h-6 text-purple-400" />}
                                        {item.icon === 'brush' && <PaintBrushIcon className="w-6 h-6 text-blue-400" />}
                                        {item.icon === 'cube' && <CubeTransparentIcon className="w-6 h-6 text-green-400" />}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2">
                                Launch Studio Demo <ArrowPathIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Industry Use Cases */}
            <div className="mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Industry Use Cases</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Revolutionize industries from e-commerce to real estate. Visionary Studio empowers businesses to create impactful visuals at scale.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* E-commerce */}
                    <div className="bg-[#10141A] rounded-3xl p-8 border border-white/5 hover:border-blue-500/50 transition-colors group">
                        <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <ShoppingBagIcon className="w-8 h-8 text-blue-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">E-commerce Success</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Showcase products in the best light. Capture stunning shots from different angles (virtual photography), creating variations for A/B testing without physical photoshoots.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-blue-500 rounded-full"></span> Virtual Photoshoots
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-blue-500 rounded-full"></span> Background Replacement
                            </li>
                        </ul>
                    </div>

                    {/* Real Estate */}
                    <div className="bg-[#10141A] rounded-3xl p-8 border border-white/5 hover:border-purple-500/50 transition-colors group">
                        <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <HomeModernIcon className="w-8 h-8 text-purple-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">Real Estate</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Virtual Staging: Let buyers experience their dream home. Transform empty room photos with furniture, lighting, and decor styles in seconds to increase buyer confidence.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-purple-500 rounded-full"></span> Smart Staging
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-purple-500 rounded-full"></span> Style Transfer
                            </li>
                        </ul>
                    </div>

                    {/* Retail */}
                    <div className="bg-[#10141A] rounded-3xl p-8 border border-white/5 hover:border-orange-500/50 transition-colors group">
                        <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <CameraIcon className="w-8 h-8 text-orange-500" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">Retail Visuals</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Create visually compelling in-store displays and packaging mockups. Experiment with different layouts and signage that resonates with local demographics.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-orange-500 rounded-full"></span> Packaging Design
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1 h-1 bg-orange-500 rounded-full"></span> Planogram Visualization
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Technical Deep Dive */}
            <div className="mb-24 bg-gradient-to-b from-[#151A21] to-[#0B0F14] rounded-3xl p-8 lg:p-16 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5">
                    <CpuChipIcon className="w-96 h-96 text-white" />
                </div>

                <h2 className="text-3xl font-bold text-white mb-12 relative z-10">The Power of GenAI Infrastructure</h2>

                <div className="grid md:grid-cols-2 gap-12 relative z-10">
                    <div className="flex gap-6">
                        <div className="w-16 h-16 bg-blue-900/20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                            <ServerIcon className="w-8 h-8 text-blue-400" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-3">Custom GenAI Models</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Our team collaborates to create bespoke Generative AI models finely tuned to your needs using LoRA and Dreambooth techniques. We ensure your model generates content that is uniquely yours.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <div className="w-16 h-16 bg-purple-900/20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-purple-500/30">
                            <CpuChipIcon className="w-8 h-8 text-purple-400" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-3">AI Workload Expertise</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                We utilize workloads like Amazon SageMaker and Bedrock for inference scaling. We handle the MLOps complexity so you can focus on creativity, ensuring high availability and low latency.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <FeaturedCaseStudies
                title="Visual Innovation Stories"
                items={[
                    {
                        title: "E-commerce Giant: 10x Asset Velocity",
                        description: "",
                        image: "/images/generated/case_study_ecommerce_product_1768744703589.png",
                        logo: "SHOP.AI",
                        tags: ["Retail", "GenAI"],
                        href: "/case-studies"
                    },
                    {
                        title: "Real Estate: Virtual Sales Suite",
                        description: "",
                        image: "/images/generated/case_study_real_estate_virtual_1768744686372.png",
                        logo: "URBAN.LIVING",
                        tags: ["PropTech", "Vision"],
                        href: "/case-studies"
                    },
                    {
                        title: "Fashion Brand: AI Campaign",
                        description: "",
                        image: "/images/generated/case_study_fashion_ai_1768744666943.png",
                        logo: "VOGUE.TECH",
                        tags: ["Fashion", "Creative"],
                        href: "/case-studies"
                    }
                ]}
            />
        </ServiceLayout>
    );
}
