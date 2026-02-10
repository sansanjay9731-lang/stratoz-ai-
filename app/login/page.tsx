import { Container } from '@/components/ui/Container';

export default function LoginPage() {
    return (
        <main className="pt-32 pb-20 flex items-center justify-center min-h-[80vh]">
            <Container>
                <div className="max-w-md mx-auto bg-[#151A21] border border-white/10 rounded-2xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-white mb-2">Client Portal</h1>
                        <p className="text-gray-400 text-sm">Secure access for partners and clients</p>
                    </div>

                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                            <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="name@company.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                            <input type="password" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="••••••••" />
                        </div>
                        <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg transition-colors">
                            Sign In
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">Forgot password?</a>
                    </div>
                </div>
            </Container>
        </main>
    );
}
