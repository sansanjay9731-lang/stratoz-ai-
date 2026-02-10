import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';

const footerNavigation = {
    services: [
        { name: 'AI Infrastructure', href: '/services/cloud' },
        { name: 'AI Governance', href: '/services/compliance' },
        { name: 'AI Ops & Automation', href: '/services/devops' },
        { name: 'Risk Intelligence', href: '/services/data-analytics' },
        { name: 'Consulting', href: '/consulting' },
        { name: 'Training', href: '/training' },
    ],
    company: [
        { name: 'About us', href: '/about' },
        { name: 'Insights', href: '/insights' },
        { name: 'Case Studies', href: '/case-studies' },
        { name: 'Contact', href: '/contact' },
    ],
    legal: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
    ],
    social: [
        { name: 'LinkedIn', href: 'https://linkedin.com' },
        { name: 'Twitter', href: 'https://twitter.com' },
    ],
};

export function Footer() {
    return (
        <footer className="bg-[#0B0F14] border-t border-gray-800" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <Container className="pt-16 pb-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        {/* Dark Mode Logo (White Text) */}
                        <div className="flex-shrink-0">
                            <Logo variant="dark" />
                        </div>
                        <p className="text-sm leading-6 text-gray-400 max-w-sm">
                            Global technology and compliance consulting. Empowering enterprise with AI-enabled governance and end-to-end strategies.
                        </p>
                        <div className="flex space-x-6">
                            {footerNavigation.social.map((item) => (
                                <a key={item.name} href={item.href} className="text-gray-400 hover:text-white">
                                    <span className="sr-only">{item.name}</span>
                                    {/* Icons would go here */}
                                    <span className="text-xs uppercase tracking-wider font-semibold">{item.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white text-lg">Services</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerNavigation.services.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-sm leading-6 text-gray-400 hover:text-blue-400 font-medium font-sans">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white text-lg">Company</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerNavigation.company.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-sm leading-6 text-gray-400 hover:text-blue-400 font-medium font-sans">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white text-lg">Legal</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    {footerNavigation.legal.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-sm leading-6 text-gray-400 hover:text-blue-400 font-medium font-sans">
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-800 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-500">
                        &copy; {new Date().getFullYear()} Stratoz AI. All rights reserved.
                    </p>
                </div>
            </Container>
        </footer>
    );
}
