import { Container } from '@/components/ui/Container';

export default function PrivacyPage() {
    return (
        <main className="pt-32 pb-20">
            <Container>
                <div className="prose prose-invert max-w-4xl mx-auto">
                    <h1>Privacy Policy</h1>
                    <p className="lead">Last Updated: January 13, 2026</p>
                    <p>At Stratoz AI, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal data in compliance with global regulations including GDPR and India's DPDP Act.</p>

                    <h3>1. Data Collection</h3>
                    <p>We collect information necessary to provide our services, including contact details and technical metrics from your use of our platform.</p>

                    <h3>2. Usage of Data</h3>
                    <p>Your data is used solely for service delivery, compliance auditing, and improving our AI models. We never sell your data to third parties.</p>

                    <h3>3. Your Rights</h3>
                    <p>Under the DPDP Act, you have the right to access, correct, and erase your personal data. Contact our DPO for any requests.</p>

                    <p className="mt-8 text-sm text-gray-500">For full legal details, please contact legal@stratozai.com</p>
                </div>
            </Container>
        </main>
    );
}
