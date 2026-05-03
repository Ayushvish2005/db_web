"use client";

import { useState } from "react";
import { Container } from "./ui/container";
import { Copy, Check, Terminal, Box, Code } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

const tabs = [
    { id: "docker", label: "Docker", icon: Box },
    { id: "binary", label: "Binary", icon: Terminal },
    { id: "source", label: "Build from Source", icon: Code },
];

const content = {
    docker: `docker run -d --name dbsync -p 6379:6379 ayushv1/dbsync:latest`,
    binary: `curl -fsSL https://dbsync.io/install.sh | sh
dbsync --port 6379`,
    source: `git clone https://gitlab.com/Ayush-Vish/dbsync.git
cd dbsync
mkdir build && cd build
cmake .. && make -j$(nproc)
./dbsync`,
};

export function Install() {
    const [activeTab, setActiveTab] = useState<keyof typeof content>("docker");
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(content[activeTab]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 bg-panel/50 border-y border-white/5">
            <Container>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Get Started in Seconds</h2>
                        <p className="text-muted text-lg">Run anywhere. No complex dependencies.</p>
                    </div>

                    <div className="bg-background rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                        <div className="flex border-b border-white/10 overflow-x-auto">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as keyof typeof content)}
                                    className={clsx(
                                        "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                                        activeTab === tab.id
                                            ? "border-accent text-accent bg-accent/5"
                                            : "border-transparent text-muted hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="p-6 md:p-8 bg-black/50 relative group">
                            <pre className="font-mono text-sm text-gray-300 overflow-x-auto p-4">
                                <code>{content[activeTab]}</code>
                            </pre>
                            <button
                                onClick={handleCopy}
                                className="absolute top-4 right-4 p-2 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                            >
                                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
