"use client";

import { motion } from "framer-motion";
import { Container } from "./ui/container";
import clsx from "clsx";

const data = [
    { name: "DbSync", value: 394126, label: "394k", highlight: true, color: "bg-white" },
    { name: "DragonflyDB", value: 310372, label: "310k", highlight: false, color: "bg-white/20" },
    { name: "Redis", value: 247380, label: "247k", highlight: false, color: "bg-white/10" },
];

export function BenchmarkChart() {
    const maxVal = Math.max(...data.map(d => d.value));

    return (
        <section id="benchmarks" className="py-24 border-t border-white/5">
            <Container>
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight mb-6">Performance Unlocked</h2>
                        <div className="space-y-6 text-lg text-muted">
                            <p>
                                DbSync achieves <span className="text-foreground font-semibold">394,126 Ops/sec</span> on a single instance, outperforming DragonflyDB by 27% and Redis by 60%.
                            </p>
                            <p>
                                The real breakthrough is consistency. With a shared-nothing architecture, P99 latency remains flat even under saturation.
                            </p>
                            <div className="pt-6">
                                <div className="text-xs font-mono text-muted uppercase tracking-wider mb-2">P99 Latency (Lower is better)</div>
                                <div className="flex items-end gap-2 font-mono">
                                    <span className="text-5xl font-bold text-foreground">0.38<span className="text-2xl text-muted">ms</span></span>
                                </div>
                                <div className="text-sm text-green-500 mt-2 flex items-center gap-1">
                                    3x lower than DragonflyDB
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
                        <h3 className="text-sm font-medium text-muted mb-8 text-center uppercase tracking-widest">Throughput (Ops/sec)</h3>
                        <div className="space-y-6">
                            {data.map((item, index) => (
                                <div key={item.name} className="space-y-2">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className={item.highlight ? "text-foreground" : "text-muted"}>{item.name}</span>
                                        <span className={item.highlight ? "text-foreground font-mono" : "text-muted font-mono"}>{item.label}</span>
                                    </div>
                                    <div className="h-8 bg-white/5 rounded-md overflow-hidden flex items-center">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${(item.value / maxVal) * 100}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: index * 0.1, ease: "circOut" }}
                                            className={clsx("h-full rounded-md", item.color)}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-white/5 text-xs text-muted text-center font-mono">
                            memtier_benchmark --ratio=1:1 --clients=200 --threads=8
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
