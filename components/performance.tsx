"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "./ui/container";
import clsx from "clsx";

const benchmarks = [
    {
        name: "DbSync",
        throughput: 394126,
        latency: 0.38,
        color: "bg-accent",
        glow: "shadow-[0_0_30px_rgba(0,229,255,0.3)]",
    },
    {
        name: "DragonflyDB",
        throughput: 310372,
        latency: 1.25,
        color: "bg-purple-500",
        glow: "",
    },
    {
        name: "Redis",
        throughput: 247380,
        latency: 0.64,
        color: "bg-red-500",
        glow: "",
    },
];

export function Performance() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-24 relative overflow-hidden">
            <Container>
                <div className="mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4"
                    >
                        Outperforms Everything.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-muted text-lg max-w-2xl mx-auto"
                    >
                        DbSync delivers higher throughput and 3x lower tail latency than the competition, thanks to its shared-nothing architecture.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Throughput Chart */}
                    <div className="space-y-8 glass-panel p-8 rounded-2xl relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h3 className="text-xl font-mono text-muted uppercase tracking-wider mb-6">Throughput (Ops/sec)</h3>
                        <div className="space-y-6">
                            {benchmarks.map((item, index) => (
                                <div key={item.name} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className={item.name === "DbSync" ? "text-white font-bold" : "text-muted"}>{item.name}</span>
                                        <span className="font-mono">{item.throughput.toLocaleString()}</span>
                                    </div>
                                    <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={isInView ? { width: `${(item.throughput / 400000) * 100}%` } : {}}
                                            transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                                            className={clsx("h-full rounded-full relative", item.color, item.glow)}
                                        >
                                            {item.name === "DbSync" && (
                                                <div className="absolute inset-0 bg-white/30 animate-pulse-slow" />
                                            )}
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Latency Chart (Lower is better) */}
                    <div className="space-y-8 glass-panel p-8 rounded-2xl relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h3 className="text-xl font-mono text-muted uppercase tracking-wider mb-6">P99 Latency (ms)</h3>
                        <div className="space-y-6">
                            {benchmarks.map((item, index) => (
                                <div key={item.name} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className={item.name === "DbSync" ? "text-white font-bold" : "text-muted"}>{item.name}</span>
                                        <span className="font-mono">{item.latency} ms</span>
                                    </div>
                                    <div className="h-3 bg-white/5 rounded-full overflow-hidden relative">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={isInView ? { width: `${(item.latency / 1.5) * 100}%` } : {}}
                                            transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                                            className={clsx("h-full rounded-full relative", item.color, item.glow)}
                                        >
                                            {item.name === "DbSync" && (
                                                <div className="absolute inset-0 bg-white/30 animate-pulse-slow" />
                                            )}
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-muted mt-4 text-center w-full block pt-4 border-t border-white/5">
                            *Lower is better. DbSync achieves 0.38ms P99 latency compared to DragonflyDB's 1.25ms.
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    );
}
