import { Container } from '@/components/ui/Container';
import Image from 'next/image';

const partners = [
    { name: 'Google Cloud', logo: '/images/partners/google.png' },
    { name: 'AWS', logo: '/images/partners/aws.png' },
    { name: 'OVHcloud', logo: '/images/partners/ovh.png' },
    { name: 'Microsoft Azure', logo: '/images/partners/azure.png' },
    { name: 'Nutanix', logo: '/images/partners/nutanix.png' },
    { name: 'Flipkart', logo: '/images/partners/flipkart.png' },
    { name: 'Ahana', logo: '/images/partners/ahana.png' },
    { name: 'Myntra', logo: '/images/partners/myntra.png' },
    { name: 'Rocket', logo: '/images/partners/rocket.png' },
    { name: 'Fast Lane', logo: '/images/partners/fastlane.png' },
];

export function PartnersMarquee() {
    // We duplicate the partners list to create a seamless infinite scroll.
    // The CSS animation scrolls from 0 to -50%, so we need two identical sets.
    const marqueePartners = [...partners, ...partners];

    return (
        <section className="py-12 bg-[#0B0F14] border-t border-white/5 overflow-hidden">
            <Container>
                <div className="text-center mb-10">
                    <h3 className="text-sm font-semibold tracking-wider text-gray-400 uppercase">
                        Trusted by industry leaders
                    </h3>
                </div>

                <div className="relative w-full overflow-hidden mask-linear-fade">
                    {/* Gradient masks for smooth fade in/out */}
                    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0B0F14] to-transparent z-10" />
                    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0B0F14] to-transparent z-10" />

                    <div className="flex w-max animate-scroll hover:pause-animation items-center">
                        {marqueePartners.map((partner, index) => (
                            <div
                                key={`${partner.name}-${index}`}
                                className="mx-12 flex-shrink-0 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                            >
                                <div className="relative w-32 h-16 flex items-center justify-center">
                                    <Image
                                        src={partner.logo}
                                        alt={partner.name}
                                        width={128}
                                        height={64}
                                        className="object-contain max-h-12 w-auto"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
