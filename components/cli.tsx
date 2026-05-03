"use client";

import { Container } from "./ui/container";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const logs = [
    "> dbsync --port 6379 --shards 8",
    "[INFO] 2026-05-20 10:00:01: DbSync v0.7.0 (g++ 11.2.0)",
    "[INFO] 2026-05-20 10:00:01: Initializing epoll... [OK]",
    "[INFO] 2026-05-20 10:00:01: Detect 8 physical cores. Pinning threads...",
    "[CORE 0] Attached to CPU #0. Shard range: [0x00 - 0x1F]",
    "[CORE 1] Attached to CPU #2. Shard range: [0x20 - 0x3F]",
    "[CORE 2] Attached to CPU #4. Shard range: [0x40 - 0x5F]",
    "[CORE 3] Attached to CPU #6. Shard range: [0x60 - 0x7F]",
    "[INFO] 2026-05-20 10:00:02: SPSC Bus initialized. Ring size: 4096",
    "[INFO] 2026-05-20 10:00:02: Listening on 0.0.0.0:6379",
    "[READY] Engine is ready to accept connections.",
];

export function CLI() {
    const [displayedLogs, setDisplayedLogs] = useState<string[]>([]);

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < logs.length) {
                const newLog = logs[index];
                if (newLog) {
                    setDisplayedLogs((prev) => [...prev, newLog]);
                }
                index++;
            } else {
                clearInterval(interval);
            }
        }, 300);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-24 relative overflow-hidden">
            <Container>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Command Line Interface</h2>
                        <p className="text-muted text-lg">Detailed insights into your engine's internals.</p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-[#0d1117] rounded-xl border border-white/10 shadow-2xl overflow-hidden font-mono text-sm leading-relaxed"
                    >
                        <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/5">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                            </div>
                            <div className="ml-4 text-xs text-muted">user@dbsync-server:~</div>
                        </div>
                        <div className="p-6 h-[400px] overflow-y-auto text-gray-300">
                            {displayedLogs.map((log, i) => {
                                if (!log) return null;
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="mb-1"
                                    >
                                        <span className={log.startsWith(">") ? "text-accent font-bold" : log.includes("[INFO]") ? "text-blue-400" : log.includes("[READY]") ? "text-green-400" : "text-gray-400"}>
                                            {log}
                                        </span>
                                    </motion.div>
                                )
                            })}
                            <div className="animate-pulse">_</div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
