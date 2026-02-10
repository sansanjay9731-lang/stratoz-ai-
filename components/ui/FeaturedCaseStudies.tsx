import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

interface CaseStudy {
    title: string;
    description: string;
    image: string;
    logo?: string;
    tags: string[];
    href: string;
}

interface FeaturedCaseStudiesProps {
    title?: string;
    subtitle?: string;
    items: CaseStudy[];
}

export function FeaturedCaseStudies({ title = "Check out case studies", subtitle, items }: FeaturedCaseStudiesProps) {
    return (
        <div className="py-24 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    {subtitle && <div className="text-blue-500 text-sm font-bold tracking-widest uppercase mb-4">{subtitle}</div>}
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">{title}</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <div key={index} className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-500">
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 bg-gray-900"
                                style={{ backgroundImage: `url(${item.image})` }}
                            ></div>

                            {/* Overlay Gradient (Lighter for visibility) */}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/80 group-hover:via-black/40 transition-colors"></div>

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                {/* Logo Area */}
                                <div className="absolute top-8 left-8">
                                    {/* Placeholder Logo Text if no logo provided */}
                                    <div className="text-2xl font-bold text-white tracking-tighter opacity-80">{item.logo || "CLIENT"}</div>
                                </div>

                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{item.title}</h3>

                                    <div className="flex flex-wrap gap-2 mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                        {item.tags.map((tag, i) => (
                                            <span key={i} className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white font-medium border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <Link href={item.href} className="inline-flex items-center gap-2 text-white font-bold border-b border-white pb-1 group/link">
                                        READ CASE STUDY
                                        <ArrowRightIcon className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
