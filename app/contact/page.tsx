import React from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
    return (
        <div className="bg-[#0B0F14] min-h-screen pt-20 pb-24">
            <Container>
                <div className="grid lg:grid-cols-2 gap-16">
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                            Let's Secure Your <br /><span className="text-[#3B82F6]">Compliance Future</span>
                        </h1>
                        <p className="text-lg text-gray-400 mb-10">
                            Schedule a consultation with our experienced compliance architects. We typically respond within 24 hours.
                        </p>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-white font-medium mb-2">Corporate Headquarters</h3>
                                <p className="text-gray-400">
                                    Stratoz AI Towers, Tech Park<br />
                                    Bangalore, Karnataka 560103<br />
                                    India
                                </p>
                            </div>
                            <div>
                                <h3 className="text-white font-medium mb-2">Email Us</h3>
                                <p className="text-gray-400">consult@stratozai.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#151A21] p-8 rounded-2xl border border-white/5">
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="first-name" className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                                    <input type="text" id="first-name" className="w-full bg-[#0B0F14] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3B82F6]" />
                                </div>
                                <div>
                                    <label htmlFor="last-name" className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                                    <input type="text" id="last-name" className="w-full bg-[#0B0F14] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3B82F6]" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
                                <input type="email" id="email" className="w-full bg-[#0B0F14] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3B82F6]" />
                            </div>

                            <div>
                                <label htmlFor="company" className="block text-sm font-medium text-gray-400 mb-2">Company Name</label>
                                <input type="text" id="company" className="w-full bg-[#0B0F14] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3B82F6]" />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">How can we help?</label>
                                <textarea id="message" rows={4} className="w-full bg-[#0B0F14] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3B82F6]" />
                            </div>

                            <Button type="submit" className="w-full">
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>
            </Container>
        </div>
    );
}
