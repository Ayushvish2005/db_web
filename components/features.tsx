"use client";

import { Container } from "./ui/container";
import { Zap, Layers, Box, Cpu, Server, Activity } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        title: "Lock-Free Core Ownership",
        description: "Eliminates mutex contention by assigning exclusive data shards to individual CPU cores.",
        icon: LockIcon,
    },
    {
        title: "Linux io_uring Engine",
        description: "Fully asynchronous I/O with submission/completion queues for zero-syscall overhead.",
        icon: Layers,
    },
    {
        title: "Ultra-Low Tail Latency",
        description: "Predictable sub-millisecond P99 latency even under heavy saturation.",
        icon: Zap,
    },
    {
        title: "Predictable Scaling",
        description: "Performance scales linearly with core count due to shared-nothing design.",
        icon: Activity,
    },
    {
        title: "Cloud-Native Ready",
        description: "Built for containerized environments with fast startup and low memory footprint.",
        icon: Box,
    },
    {
        title: "SPSC Inter-Core Bus",
        description: "High-speed message passing between cores without atomic instruction overhead.",
        icon: Cpu,
    },
];

function LockIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
    )
}

export function Features() {
    return (
        <section className="py-24 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-panel/50 to-background pointer-events-none" />
            <Container className="relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Why DbSync?</h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">
                        Architected from the ground up to exploit modern multi-core hardware.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 text-accent group-hover:bg-accent group-hover:text-background transition-colors">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-muted text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
