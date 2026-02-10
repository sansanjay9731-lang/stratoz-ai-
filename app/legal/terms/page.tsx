import { Container } from '@/components/ui/Container';

export default function TermsPage() {
    return (
        <main className="pt-32 pb-20">
            <Container>
                <div className="prose prose-invert max-w-4xl mx-auto">
                    <h1>Terms of Service</h1>
                    <p className="lead">Last Updated: January 13, 2026</p>
                    <p>Welcome to Stratoz AI. By accessing our website and services, you agree to these Terms of Service.</p>

                    <h3>1. Acceptance of Terms</h3>
                    <p>By using our services, you agree to be bound by these terms. If you disagree with any part of the terms, you may not access the service.</p>

                    <h3>2. Use License</h3>
                    <p>Permission is granted to temporarily download one copy of the materials (brochures, whitepapers) on Stratoz AI's website for personal, non-commercial transitory viewing only.</p>

                    <h3>3. Disclaimer</h3>
                    <p>The materials on Stratoz AI's website are provided on an 'as is' basis. Stratoz AI makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties.</p>
                </div>
            </Container>
        </main>
    );
}
