"use client";

import { Container } from "./ui/container";
import { motion } from "framer-motion";

const benchmarkData = [
    { engine: "DbSync (Phase 7)", throughput: "394,126", avgLat: "0.202", p50: "0.207", p99: "0.383", highlight: true },
    { engine: "DragonflyDB", throughput: "310,372", avgLat: "0.257", p50: "0.199", p99: "1.255", highlight: false },
    { engine: "Redis", throughput: "247,380", avgLat: "0.323", p50: "0.311", p99: "0.639", highlight: false },
];

export function Benchmarks() {
    return (
        <section className="py-24 relative overflow-hidden">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Verified Performance</h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">
                        Benchmarks run using <code className="text-accent bg-accent/10 px-1 rounded">memtier_benchmark</code> (8 threads, 200 clients, 1:1 SET/GET).
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <motion.table
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="w-full text-left border-collapse"
                    >
                        <thead>
                            <tr className="border-b border-white/10 text-muted font-mono text-sm uppercase tracking-wider">
                                <th className="py-4 px-6">Engine</th>
                                <th className="py-4 px-6">Throughput (Ops/sec)</th>
                                <th className="py-4 px-6">Avg. Latency (ms)</th>
                                <th className="py-4 px-6">P50 Latency (ms)</th>
                                <th className="py-4 px-6">P99 Latency (ms)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 font-mono">
                            {benchmarkData.map((row) => (
                                <tr
                                    key={row.engine}
                                    className={`group transition-colors ${row.highlight ? "bg-accent/5 hover:bg-accent/10" : "hover:bg-white/5"}`}
                                >
                                    <td className={`py-4 px-6 font-bold ${row.highlight ? "text-accent" : "text-white"}`}>
                                        {row.engine}
                                    </td>
                                    <td className="py-4 px-6">{row.throughput}</td>
                                    <td className="py-4 px-6">{row.avgLat}</td>
                                    <td className="py-4 px-6">{row.p50}</td>
                                    <td className={`py-4 px-6 ${row.highlight ? "text-accent font-bold" : ""}`}>
                                        {row.p99}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </motion.table>
                </div>

                <div className="mt-8 text-center text-sm text-muted">
                    <p>Hardware: AWS c6i.2xlarge (8 vCPUs, 16GB RAM), Ubuntu 22.04 LTS, Kernel 5.15</p>
                </div>
            </Container>
        </section>
    );
}
