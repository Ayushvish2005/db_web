"use client";

import { motion } from "framer-motion";
import { Copy, Check, ChevronRight, Gitlab } from "lucide-react";
import { Container } from "./ui/container";
import { useState } from "react";
import clsx from "clsx";

export function Hero() {
    const [copied, setCopied] = useState(false);
    const installCommand = "curl -fsSL https://gitlab.com/Ayush-Vish/dbsync/-/raw/main/install.sh | sh";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(installCommand);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            <Container className="relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-8"
                    >
                        <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                        <span className="text-sm text-muted font-medium">DbSync v0.8.0 Release</span>
                        <ChevronRight className="w-3 h-3 text-muted" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent"
                    >
                        The Shared-Nothing Database <br className="hidden md:block" />
                        for the Multi-Core Era.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl md:text-2xl text-muted mb-12 max-w-3xl mx-auto leading-relaxed"
                    >
                        DbSync is an ultra-high-performance key-value engine built in <span className="text-foreground font-semibold">C++20</span>. <br className="hidden md:block" />
                        Eliminate locks. Maximize throughput. Scale linearly.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <button className="h-12 px-8 rounded-full bg-foreground text-background font-semibold hover:bg-white/90 transition-all flex items-center gap-2">
                            Get Started
                        </button>
                        <a
                            href="https://gitlab.com/Ayush-Vish/dbsync"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-12 px-8 rounded-full bg-white/5 border border-white/10 text-foreground font-medium hover:bg-white/10 transition-all flex items-center gap-2"
                        >
                            <Gitlab className="w-5 h-5" />
                            View on GitLab
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="relative inline-flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-lg font-mono text-sm text-muted hover:border-white/20 transition-colors group cursor-pointer"
                        onClick={copyToClipboard}
                    >
                        <span className="select-none text-muted">$</span>
                        <span className="text-foreground">{installCommand}</span>
                        <div className="w-px h-4 bg-white/10 mx-2" />
                        {copied ? (
                            <Check className="w-4 h-4 text-green-500" />
                        ) : (
                            <Copy className="w-4 h-4 text-muted group-hover:text-foreground transition-colors" />
                        )}
                    </motion.div>
                </div>
            </Container>

            {/* Background Gradient Mesh */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[20%] w-[60%] h-[60%] bg-indigo-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[20%] w-[60%] h-[60%] bg-slate-800/10 rounded-full blur-[120px]" />
            </div>
        </section>
    );
}
