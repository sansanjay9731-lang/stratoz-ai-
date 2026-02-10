import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function CTA() {
    return (
        <section className="py-24 bg-white">
            <Container>
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-16 sm:px-16 sm:py-24 lg:px-24 shadow-2xl shadow-blue-900/20">
                    <div className="absolute inset-0 bg-white/10 mix-blend-overlay" />
                    <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/20 blur-3xl rounded-full pointer-events-none" />

                    <div className="relative max-w-2xl mx-auto text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Ready for AI-Driven Governance?
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl text-lg text-blue-100">
                            Speak with our experts today for a no-obligation roadmap to intelligent compliance.
                        </p>
                        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Button size="lg" className="w-full sm:w-auto bg-white !text-blue-600 hover:bg-white/90 shadow-2xl border-none">
                                Book Consultation
                            </Button>
                            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/40 text-white hover:bg-white/10 backdrop-blur-sm">
                                View Case Studies
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
