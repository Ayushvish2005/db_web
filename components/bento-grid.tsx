"use client";

import { motion } from "framer-motion";
import { Container } from "./ui/container";
import { Cpu, Zap, Activity, Layers } from "lucide-react";

export function BentoGrid() {
    return (
        <section id="architecture" className="py-24 border-t border-white/5">
            <Container>
                <div className="mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Architecture</h2>
                    <p className="text-muted max-w-2xl">
                        Built from first principles for modern hardware. No legacy code. No global locks.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {/* Card 1: Shared Nothing - Large */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="md:col-span-2 bg-gradient-to-br from-white/5 to-transparent rounded-2xl border border-white/10 p-8 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                            <Cpu className="w-32 h-32" />
                        </div>
                        <div className="relative z-10 h-full flex flex-col justify-end">
                            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6">
                                <Cpu className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Shared-Nothing Core</h3>
                            <p className="text-muted">
                                Each reactor thread owns its data shard exclusively. This eliminates mutex contention entirely, allowing linear scaling with core count.
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 2: io_uring */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-zinc-950 rounded-2xl border border-white/10 p-8 flex flex-col justify-between relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]" />
                        <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 text-blue-400">
                            <Zap className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">io_uring Powered</h3>
                            <p className="text-sm text-muted">Fully asynchronous I/O with submission/completion queues for zero-syscall overhead.</p>
                        </div>
                    </motion.div>

                    {/* Card 3: SPSC Bus */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-zinc-950 rounded-2xl border border-white/10 p-8 flex flex-col justify-between"
                    >
                        <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 text-purple-400">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">SPSC Inter-Core Bus</h3>
                            <p className="text-sm text-muted">Lock-free message passing. Requests "hop" to the owning core, processed locally, and hop back.</p>
                        </div>
                    </motion.div>

                    {/* Card 4: Zero Copy - Large */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="md:col-span-2 bg-gradient-to-bl from-white/5 to-transparent rounded-2xl border border-white/10 p-8 relative overflow-hidden group"
                    >
                        <div className="absolute -right-10 -bottom-10 opacity-10 font-mono text-xs leading-none select-none pointer-events-none">
                            <pre>{`struct RespParser {
  std::string_view buf;
  size_t pos;
  // Zero-copy parsing
};`}</pre>
                        </div>

                        <div className="relative z-10 h-full flex flex-col justify-end">
                            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 text-green-400">
                                <Layers className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">C++20 Zero-Copy</h3>
                            <p className="text-muted">
                                Custom memory allocator and RESP parser that views memory buffers directly without copying.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
