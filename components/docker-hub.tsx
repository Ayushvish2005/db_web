"use client";

import { Container } from "./ui/container";
import { motion } from "framer-motion";
import { Copy, Check, Box, ExternalLink } from "lucide-react";
import { useState } from "react";

const commands = [
    { comment: "# Pull the image", command: "docker pull ayushv1/dbsync:latest" },
    { comment: "# Run the server", command: "docker run -d --name dbsync -p 6379:6379 ayushv1/dbsync:latest" },
];

export function DockerHub() {
    const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

    const handleCopy = (text: string, idx: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIdx(idx);
        setTimeout(() => setCopiedIdx(null), 2000);
    };

    return (
        <section className="py-24 relative overflow-hidden">
            <Container>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6"
                        >
                            <Box className="w-3.5 h-3.5 text-blue-400" />
                            <span className="text-sm text-blue-400 font-medium">Docker Hub</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-bold mb-4"
                        >
                            Get Started in Seconds
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-muted text-lg max-w-2xl mx-auto"
                        >
                            A minimal 28 MB image. Pull and run — that&apos;s it.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="bg-[#0d1117] rounded-xl border border-white/10 overflow-hidden"
                    >
                        <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/5">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                            </div>
                            <span className="ml-4 text-xs text-muted">terminal</span>
                        </div>
                        <div className="p-6 space-y-4 font-mono text-sm">
                            {commands.map((item, idx) => (
                                <div key={idx} className="group relative">
                                    <p className="text-gray-500 text-xs mb-1">{item.comment}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-300">
                                            <span className="text-green-400">$</span> {item.command}
                                        </span>
                                        <button
                                            onClick={() => handleCopy(item.command, idx)}
                                            className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                        >
                                            {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="mt-6 text-center"
                    >
                        <a
                            href="https://hub.docker.com/r/ayushv1/dbsync"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
                        >
                            View on Docker Hub
                            <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
