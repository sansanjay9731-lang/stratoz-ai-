'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Bars3Icon, XMarkIcon, ChevronDownIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

import { Logo } from '@/components/ui/Logo';

interface NavItem {
    name: string;
    href: string;
    children?: { name: string; href: string }[];
}

const navigation: NavItem[] = [
    {
        name: 'Services',
        href: '/services', // Main services landing or keep distinct
        children: [
            { name: 'Infra Migration & Modernisation', href: '/services/infrastructure' },
            { name: 'Cloud Services (AWS, Azure, GCP)', href: '/services/cloud' },
            { name: 'Data & Analytics', href: '/services/data-analytics' },
            { name: 'DevOps & Automation', href: '/services/devops' },
            { name: 'Agentic AI', href: '/services/agentic-ai' },
            { name: 'AI / ML', href: '/services/ai-ml' },
            { name: 'Cloud Trust & Compliance', href: '/services/compliance' },
        ]
    },
    { name: 'Consulting', href: '/consulting' },
    { name: 'Training', href: '/training' },
    {
        name: 'Resources',
        href: '#',
        children: [
            { name: 'Blogs', href: '/resources/blogs' },
            { name: 'Success Stories', href: '/resources/success-stories' },
            { name: 'Brochure', href: '/resources/brochure' },
        ]
    },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const pathname = usePathname();
    const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        handleResize(); // Initial check
        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleMouseEnter = (name: string) => {
        if (dropdownTimeoutRef.current) {
            clearTimeout(dropdownTimeoutRef.current);
        }
        setActiveDropdown(name);
    };

    const handleMouseLeave = () => {
        dropdownTimeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 150);
    };

    return (
        <header
            className={clsx(
                "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b",
                isScrolled
                    ? "bg-white/98 backdrop-blur-xl border-black/5 h-20 shadow-lg shadow-black/5"
                    : "bg-transparent border-transparent h-24 lg:h-32"
            )}
        >
            <Container className="h-full">
                <nav className="h-full flex items-center justify-between gap-8 relative">
                    {/* Brand Logo - Fixed Position with subtle professional scaling */}
                    <div className="flex-shrink-0 flex items-center">
                        <Logo
                            variant={isScrolled ? 'light' : 'dark'}
                            className={clsx(
                                "transition-all duration-500",
                                isScrolled ? "scale-[0.8] lg:scale-[0.85]" : "scale-100"
                            )}
                        />
                    </div>

                    {/* Desktop Navigation - Center/Right */}
                    <div className="hidden lg:flex items-center flex-1 justify-center gap-8">
                        {navigation.map((item) => (
                            <div
                                key={item.name}
                                className="relative group"
                                onMouseEnter={() => item.children && handleMouseEnter(item.name)}
                                onMouseLeave={() => item.children && handleMouseLeave()}
                            >
                                <div className="flex items-center gap-2 cursor-pointer py-2">
                                    <Link
                                        href={item.href}
                                        className={clsx(
                                            'text-[13px] uppercase tracking-[0.2em] font-black transition-all duration-300',
                                            isScrolled
                                                ? 'text-gray-600 hover:text-black'
                                                : 'text-white/80 hover:text-white',
                                            pathname.startsWith(item.href) && item.href !== '#'
                                                ? (isScrolled ? 'text-blue-600' : 'text-blue-400')
                                                : ''
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                    {item.children && (
                                        <ChevronDownIcon className={clsx(
                                            "w-3.5 h-3.5 transition-all duration-300 group-hover:rotate-180",
                                            isScrolled
                                                ? "text-gray-400 group-hover:text-black"
                                                : "text-white/50 group-hover:text-white"
                                        )} />
                                    )}
                                </div>

                                {/* Dropdown Menu */}
                                <AnimatePresence>
                                    {activeDropdown === item.name && item.children && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 15, scale: 0.95 }}
                                            transition={{ duration: 0.3, ease: "circOut" }}
                                            className={clsx(
                                                "absolute left-0 mt-4 w-80 border rounded-2xl shadow-3xl overflow-hidden p-3 backdrop-blur-3xl transition-colors duration-500",
                                                isScrolled
                                                    ? "bg-white border-black/10 shadow-black/5"
                                                    : "bg-[#0B0F14] border-white/10"
                                            )}
                                        >
                                            <div className="grid gap-1">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.name}
                                                        href={child.href}
                                                        className={clsx(
                                                            "block px-4 py-3 text-sm font-bold rounded-xl transition-all group/item",
                                                            isScrolled
                                                                ? "text-gray-600 hover:text-black hover:bg-black/5"
                                                                : "text-gray-400 hover:text-white hover:bg-white/5"
                                                        )}
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <span>{child.name}</span>
                                                            <ArrowRightIcon className="w-4 h-4 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all font-black" />
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-10">
                        <Link
                            href="/login"
                            className={clsx(
                                'text-[11px] uppercase tracking-[0.2em] font-black transition-colors whitespace-nowrap',
                                isScrolled ? 'text-gray-600 hover:text-black' : 'text-white/60 hover:text-white'
                            )}
                        >
                            Client Login
                        </Link>
                        <Button
                            variant="premium"
                            href="/contact"
                            size="md"
                            className={clsx(
                                "whitespace-nowrap shadow-2xl shadow-blue-500/20 px-8 py-3.5 transition-all duration-300",
                                isScrolled ? "scale-90" : "scale-100"
                            )}
                        >
                            Book Consultation
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="lg:hidden flex items-center">
                        <button
                            type="button"
                            className={clsx(
                                'inline-flex items-center justify-center p-3 rounded-xl transition-all duration-300',
                                isScrolled
                                    ? 'text-gray-600 hover:text-black hover:bg-black/5'
                                    : 'text-white/70 hover:text-white hover:bg-white/10'
                            )}
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? (
                                <XMarkIcon className="block h-8 w-8" aria-hidden="true" />
                            ) : (
                                <Bars3Icon className="block h-8 w-8" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </nav>
            </Container>

            {/* Mobile menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-40 lg:hidden bg-[#0B0F14] overflow-y-auto"
                    >
                        <div className="flex flex-col min-h-screen p-8">
                            <div className="flex items-center justify-between mb-16">
                                <Logo variant="dark" />
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 text-gray-400 hover:text-white"
                                >
                                    <XMarkIcon className="h-10 w-10" />
                                </button>
                            </div>

                            <div className="space-y-8 mb-16">
                                {navigation.map((item) => (
                                    <div key={item.name} className="space-y-4">
                                        <div className="text-xs font-black text-blue-500 uppercase tracking-widest">{item.name}</div>
                                        <div className="grid gap-6 pl-4">
                                            {item.children ? (
                                                item.children.map((child) => (
                                                    <Link
                                                        key={child.name}
                                                        href={child.href}
                                                        className="text-2xl font-bold text-gray-300 hover:text-white"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {child.name}
                                                    </Link>
                                                ))
                                            ) : (
                                                <Link
                                                    href={item.href}
                                                    className="text-2xl font-bold text-gray-300 hover:text-white"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto space-y-6">
                                <Button
                                    variant="premium"
                                    href="/contact"
                                    size="lg"
                                    className="w-full text-center py-6"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Book Consultation
                                </Button>
                                <Link
                                    href="/login"
                                    className="block text-center text-sm font-black text-gray-500 uppercase tracking-widest py-4"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Client Login
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
