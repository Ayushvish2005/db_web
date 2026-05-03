"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "./ui/container";
import { useRef } from "react";

const milestones = [
    { phase: "Phase 1", year: "Sync", metric: "18 RPS", description: "Basic RESP protocol implementation" },
    { phase: "Phase 3", year: "Async", metric: "200k RPS", description: "Introduction of Linux io_uring" },
    { phase: "Phase 5", year: "Zero-Alloc", metric: "332k RPS", description: "Object pooling & memory arena" },
    { phase: "Phase 7", year: "Steering", metric: "365k RPS", description: "Distributed SPSC steering & shared-nothing" },
];

export function Timeline() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={ref} className="py-32 relative">
            <Container>
                <div className="text-center mb-24">
                    <h2 className="text-3xl font-bold tracking-tight">The Evolution</h2>
                    <p className="text-muted mt-4">From prototype to production-grade engine.</p>
                </div>

                <div className="relative max-w-3xl mx-auto">
                    {/* Central Line */}
                    <div className="absolute left-[50%] top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
                    <motion.div
                        style={{ height }}
                        className="absolute left-[50%] top-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent -translate-x-1/2 z-10"
                    />

                    <div className="space-y-24">
                        {milestones.map((item, index) => (
                            <div key={item.phase} className={`flex items-center justify-between ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                                {/* Text Content */}
                                <div className={`w-[45%] ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                                    <div className="text-sm font-mono text-blue-400 mb-1">{item.phase}</div>
                                    <div className="text-2xl font-bold text-foreground mb-2">{item.metric}</div>
                                    <p className="text-sm text-muted">{item.description}</p>
                                </div>

                                {/* Dot */}
                                <div className="relative z-20 w-4 h-4 rounded-full bg-background border-2 border-white/20 shadow-[0_0_0_4px_rgba(0,0,0,1)]">
                                    <div className="absolute inset-0 m-auto w-1.5 h-1.5 bg-white rounded-full" />
                                </div>

                                {/* Empty Spacer */}
                                <div className="w-[45%]" />
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
