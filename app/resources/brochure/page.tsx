import { Container } from '@/components/ui/Container';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';

export default function BrochurePage() {
    return (
        <main className="pt-32 pb-20 text-center bg-[#FAFAFA] min-h-screen">
            <Container>
                <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-3xl p-12 lg:p-20 shadow-lg top-10 relative">
                    <div className="inline-block p-4 rounded-full bg-blue-50 text-blue-600 mb-6">
                        <ArrowDownTrayIcon className="w-10 h-10" />
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Visualizing Excellence</h1>
                    <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                        Download our comprehensive brochure to explore our full suite of AI-first services, methodologies, and training modules.
                    </p>
                    <button className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full transition-all hover:scale-105 shadow-md shadow-blue-600/20">
                        <ArrowDownTrayIcon className="w-6 h-6" />
                        <span>Download 2026 Corporate Brochure (PDF)</span>
                    </button>
                    <p className="mt-8 text-sm text-gray-400 font-medium">
                        File size: 4.2 MB • Updated January 2026
                    </p>
                </div>
            </Container>
        </main>
    );
}
