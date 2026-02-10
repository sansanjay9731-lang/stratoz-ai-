import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { Container } from '@/components/ui/Container';

interface InsightItem {
    title: string;
    excerpt: string;
    href: string;
    category?: string;
    date?: string;
}

interface RelatedInsightsProps {
    items: InsightItem[];
    title?: string;
}

export function RelatedInsights({ items, title = "Related Insights" }: RelatedInsightsProps) {
    return (
        <section className="py-24 bg-[#05080A] border-t border-white/5">
            <Container>
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl font-bold text-white">{title}</h2>
                    <Link href="/resources/blogs" className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
                        View all resources
                        <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {items.map((item, i) => (
                        <Link
                            key={i}
                            href={item.href}
                            className="group bg-[#151A21] border border-white/5 rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all hover:-translate-y-1 block h-full flex flex-col"
                        >
                            <div className="p-8 flex-1">
                                <div className="flex items-center gap-3 mb-4 text-xs font-mono">
                                    {item.category && <span className="text-violet-400">{item.category}</span>}
                                    {item.date && <span className="text-gray-600">• {item.date}</span>}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-violet-400 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    {item.excerpt}
                                </p>
                            </div>
                            <div className="px-8 py-4 bg-white/5 border-t border-white/5 flex items-center gap-2 text-sm text-gray-300 font-medium group-hover:bg-white/10 transition-colors">
                                Read Article
                                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
}
