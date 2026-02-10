"use client";

import { useState, useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { scenarios, Scenario } from "@/data/simulation";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import {
    CheckCircleIcon,
    ExclamationTriangleIcon,
    XCircleIcon,
    CpuChipIcon,
    PlayIcon
} from "@heroicons/react/24/outline";

export function GovernanceEngine() {
    const [activeScenario, setActiveScenario] = useState<Scenario>(scenarios[0]);
    const [progress, setProgress] = useState(0);
    const [logs, setLogs] = useState<string[]>([]);
    const [isSimulating, setIsSimulating] = useState(false);
    const [showVerdict, setShowVerdict] = useState(false);

    // Use a ref to track if the component is mounted to prevent state updates on unmount
    const isMounted = useRef(true);

    useEffect(() => {
        return () => { isMounted.current = false; };
    }, []);

    // Reset state when changing scenario
    useEffect(() => {
        setProgress(0);
        setLogs([]);
        setShowVerdict(false);
        setIsSimulating(true);
    }, [activeScenario]);

    // Simulation Logic - Optimized
    useEffect(() => {
        if (!isSimulating) return;

        let currentStepIndex = 0;
        let timeoutId: NodeJS.Timeout;

        const runStep = () => {
            if (!isMounted.current) return;

            if (currentStepIndex >= activeScenario.steps.length) {
                setIsSimulating(false);
                setShowVerdict(true);
                return;
            }

            const step = activeScenario.steps[currentStepIndex];

            // Batch state updates slightly if possible, but here we need sequential logs
            setLogs((prev) => [
                ...prev,
                `[${new Date().toLocaleTimeString('en-GB', { hour12: false })}] > ${step.action} ${step.details ? `(${step.details})` : ''}`
            ]);

            // Update progress
            setProgress(((currentStepIndex + 1) / activeScenario.steps.length) * 100);

            currentStepIndex++;
            // Ensure we don't have extremely short timeouts that choke the main thread
            const nextDuration = Math.max(step.duration, 300);
            timeoutId = setTimeout(runStep, nextDuration);
        };

        // Small initial delay to allow UI to settle before starting
        timeoutId = setTimeout(runStep, 500);

        return () => clearTimeout(timeoutId);
    }, [activeScenario, isSimulating]);

    return (
        <section className="py-24 bg-[#0B0E14] relative overflow-hidden">
            {/* Neon Background Effects - Inspired by Neon.tech */}
            {/* Subtle noise texture overlay */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay"></div>

            {/* Top Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-[#00E599]/10 blur-[120px] rounded-full pointer-events-none" />

            <Container>
                <div className="text-center mb-16 relative z-10">
                    <h2 className="text-sm font-bold text-[#00E599] uppercase tracking-widest mb-2 shadow-green-500/50">The Stratoz Engine</h2>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 tracking-tight">
                        Real-Time Governance <span className="text-[#00E599]">Simulation</span>
                    </h3>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Experience how our autonomous agents detect risks and enforce compliance in real-time.
                    </p>
                </div>

                {/* Role Selector Tabs - Neon Style */}
                <div className="flex flex-wrap justify-center gap-4 mb-12 relative z-10">
                    {scenarios.map((s) => (
                        <button
                            key={s.id}
                            onClick={() => setActiveScenario(s)}
                            className={clsx(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border backdrop-blur-sm",
                                activeScenario.id === s.id
                                    ? "bg-[#00E599]/10 border-[#00E599] text-[#00E599] shadow-[0_0_15px_-3px_rgba(0,229,153,0.4)]"
                                    : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                            )}
                        >
                            {s.role}
                        </button>
                    ))}
                </div>

                {/* Simulation Interface - Bento/Glass Style */}
                <div className="grid lg:grid-cols-12 gap-6 p-1 rounded-3xl bg-gradient-to-b from-white/10 to-transparent shadow-2xl relative z-10">
                    <div className="lg:col-span-12 grid lg:grid-cols-12 gap-6 bg-[#0E1218] rounded-[22px] overflow-hidden border border-white/5 relative">

                        {/* Left Panel: Reasoning Trace */}
                        <div className="lg:col-span-7 flex flex-col border-r border-white/5 min-h-[500px] relative">
                            <div className="h-12 border-b border-white/5 bg-[#14181F] flex items-center px-4 justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                                </div>
                                <div className="text-xs font-mono text-gray-500 flex items-center gap-2">
                                    <CpuChipIcon className="w-4 h-4" />
                                    {activeScenario.description}
                                </div>
                            </div>

                            <div className="flex-grow p-6 font-mono text-sm overflow-y-auto custom-scrollbar bg-[#0B0E14]">
                                <AnimatePresence mode="popLayout">
                                    {logs.map((log, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="mb-3 text-gray-300 border-l-2 border-[#00E599]/30 pl-3 leading-relaxed"
                                        >
                                            <span className="text-[#00E599] mr-2">➜</span>
                                            {log}
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                                {isSimulating && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0, 1, 0] }}
                                        transition={{ repeat: Infinity, duration: 0.8 }}
                                        className="w-2 h-4 bg-[#00E599] mt-2"
                                    />
                                )}
                            </div>

                            {/* Progress Bar */}
                            <div className="h-1 bg-white/5 w-full mt-auto">
                                <motion.div
                                    className="h-full bg-[#00E599] shadow-[0_0_10px_2px_rgba(0,229,153,0.5)]"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ ease: "linear" }}
                                />
                            </div>
                        </div>

                        {/* Right Panel: Evidence & Verdict */}
                        <div className="lg:col-span-5 bg-[#11151C] flex flex-col relative">
                            <div className="h-12 border-b border-white/5 bg-[#14181F] flex items-center px-4 justify-between">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Source Evidence</span>
                                <div className="flex gap-2">
                                    <div className="w-2 h-2 rounded-full bg-gray-600 animate-pulse" />
                                </div>
                            </div>

                            <div className="p-6 flex-grow relative overflow-hidden">
                                {/* Evidence Content with Transition */}
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeScenario.id}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.02 }}
                                        transition={{ duration: 0.3 }}
                                        className="h-full"
                                    >
                                        <div className="bg-[#080A0E] rounded-lg border border-white/10 p-4 font-mono text-xs text-gray-300 overflow-x-auto h-full shadow-inner relative group">
                                            <pre>
                                                <code dangerouslySetInnerHTML={{
                                                    __html: activeScenario.evidence.content
                                                }} />
                                            </pre>
                                            {/* Scanning Line Effect */}
                                            <motion.div
                                                className="absolute inset-x-0 h-[2px] bg-[#00E599]/50 shadow-[0_0_15px_rgba(0,229,153,0.5)] z-10 pointer-events-none"
                                                initial={{ top: "0%" }}
                                                animate={{ top: "100%" }}
                                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                            />
                                            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#00E599]/5 to-transparent pointer-events-none" />
                                        </div>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Verdict Card */}
                                <AnimatePresence>
                                    {showVerdict && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            className={clsx(
                                                "absolute bottom-8 left-6 right-6 p-6 rounded-xl border backdrop-blur-md shadow-2xl z-20",
                                                activeScenario.finalVerdict.color === 'red' ? "bg-red-500/10 border-red-500/50" :
                                                    activeScenario.finalVerdict.color === 'amber' ? "bg-yellow-500/10 border-yellow-500/50" :
                                                        "bg-[#00E599]/10 border-[#00E599]/50"
                                            )}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={clsx(
                                                    "w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-lg",
                                                    activeScenario.finalVerdict.color === 'red' ? "bg-red-500 text-white" :
                                                        activeScenario.finalVerdict.color === 'amber' ? "bg-yellow-500 text-black" :
                                                            "bg-[#00E599] text-black"
                                                )}>
                                                    {activeScenario.finalVerdict.color === 'red' ? <XCircleIcon className="w-7 h-7" /> :
                                                        activeScenario.finalVerdict.color === 'amber' ? <ExclamationTriangleIcon className="w-7 h-7" /> :
                                                            <CheckCircleIcon className="w-7 h-7" />}
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold uppercase opacity-80 mb-1">Final Verdict</div>
                                                    <div className={clsx(
                                                        "text-2xl font-bold tracking-tight",
                                                        activeScenario.finalVerdict.color === 'red' ? "text-red-400" :
                                                            activeScenario.finalVerdict.color === 'amber' ? "text-yellow-400" :
                                                                "text-[#00E599]"
                                                    )}>
                                                        {activeScenario.finalVerdict.status}
                                                    </div>
                                                </div>
                                                <div className="ml-auto text-right">
                                                    <div className="text-xs font-bold uppercase opacity-60">Confidence</div>
                                                    <div className="text-xl font-mono tracking-widest">{activeScenario.finalVerdict.score}%</div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
