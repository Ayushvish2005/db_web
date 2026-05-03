"use client";

import { motion } from "framer-motion";
import { Container } from "./ui/container";
import { Database, Cpu, ArrowRightLeft, Lock } from "lucide-react";

export function Architecture() {
    return (
        <section className="py-24 bg-white/5 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            <Container>
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        True Shared-Nothing Architecture
                    </motion.h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">
                        Unlike traditional threaded databases, DbSync eliminates the global lock. Each core owns its data, communicating via a lock-free ITC bus.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative z-10">
                    {/* Feature 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="glass-panel p-6 rounded-xl border-t border-accent/20"
                    >
                        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 text-accent">
                            <Cpu className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Reactors Pinned to Cores</h3>
                        <p className="text-muted text-sm">
                            Threads are pinned to physical cores to maximize cache locality and eliminate context switching overhead.
                        </p>
                    </motion.div>

                    {/* Feature 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel p-6 rounded-xl border-t border-purple-500/20"
                    >
                        <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4 text-purple-400">
                            <Database className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Local Shard Ownership</h3>
                        <p className="text-muted text-sm">
                            Data is partitioned by key. Each reactor has exclusive read/write access to its shard without mutexes.
                        </p>
                    </motion.div>

                    {/* Feature 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="glass-panel p-6 rounded-xl border-t border-green-500/20"
                    >
                        <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4 text-green-400">
                            <ArrowRightLeft className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">SPSC Message Bus</h3>
                        <p className="text-muted text-sm">
                            Cross-core requests "hop" via lock-free Single-Producer Single-Consumer queues, ensuring zero contention.
                        </p>
                    </motion.div>
                </div>

                {/* Visual Diagram Placeholder - CSS Art */}
                <div className="mt-20 relative h-[300px] hidden md:flex items-center justify-center">
                    {/* Core 1 */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="absolute left-[10%] w-40 h-40 bg-panel border border-accent/30 rounded-full flex flex-col items-center justify-center z-10 glass-panel shadow-[0_0_30px_rgba(0,229,255,0.1)]"
                    >
                        <Cpu className="text-accent mb-2" />
                        <span className="text-xs font-mono text-muted">Core 0</span>
                        <span className="text-xs font-bold text-white">Shard A</span>
                    </motion.div>

                    {/* Core 2 */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="absolute right-[10%] w-40 h-40 bg-panel border border-accent/30 rounded-full flex flex-col items-center justify-center z-10 glass-panel shadow-[0_0_30px_rgba(0,229,255,0.1)]"
                    >
                        <Cpu className="text-accent mb-2" />
                        <span className="text-xs font-mono text-muted">Core 1</span>
                        <span className="text-xs font-bold text-white">Shard B</span>
                    </motion.div>

                    {/* Connection */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <motion.path
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            d="M 250 150 Q 500 50 750 150"
                            className="stroke-accent/50 fill-none stroke-[2] [stroke-dasharray:5_5]"
                        />
                        <motion.circle
                            r="4"
                            fill="#00e5ff"
                            className="animate-ping"
                        >
                            <animateMotion dur="2s" repeatCount="indefinite" path="M 250 150 Q 500 50 750 150" />
                        </motion.circle>
                    </svg>

                    <div className="absolute top-10 text-xs font-mono text-accent bg-accent/10 px-2 py-1 rounded">ITC Bus (Lock-Free)</div>
                </div>

            </Container>
        </section>
    );
}
