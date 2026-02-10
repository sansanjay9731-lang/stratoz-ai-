import { Container } from '@/components/ui/Container';
import { blogs } from '@/data/blogs';
import { CTA } from '@/components/CTA';
import Link from 'next/link';
import { ArrowLongRightIcon } from '@heroicons/react/24/outline';

export default function InsightsPage() {
    return (
        <main className="pt-24 lg:pt-32">
            <Container>
                <div className="text-center mb-16">
                    <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Insights & Thinking</h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Perspectives on governance, technology, and the future of compliance.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {blogs.map(blog => (
                        <Link key={blog.title} href={blog.href} className="group flex flex-col h-full bg-[#151A21] rounded-2xl border border-white/5 overflow-hidden hover:border-[#3B82F6]/50 transition-all duration-300">
                            <div className="h-48 bg-white/5 w-full relative">
                                {/* Placeholder for blog image */}
                                <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-medium bg-gradient-to-br from-[#1F2937] to-[#0B0F14]">
                                    {blog.category}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="text-sm text-[#3B82F6] font-medium mb-3">{blog.date}</div>
                                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#3B82F6] transition-colors">{blog.title}</h3>
                                <p className="text-gray-400 text-sm flex-grow mb-6">{blog.excerpt}</p>
                                <div className="flex items-center text-white font-medium group-hover:text-[#3B82F6] transition-colors">
                                    Read Article <ArrowLongRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
            <CTA />
        </main>
    );
}
