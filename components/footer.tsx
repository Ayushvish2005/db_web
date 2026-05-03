"use client";

import { Container } from "./ui/container";
import { Gitlab } from "lucide-react";

const links = [
    {
        title: "Project",
        items: [
            { label: "Documentation", href: "/docs" },
            { label: "GitLab", href: "https://gitlab.com/Ayush-Vish/dbsync" },
            { label: "Benchmarks", href: "#benchmarks" },
        ],
    },
];

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black py-16">
            <Container>
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-2">
                        <h3 className="text-2xl font-bold mb-4">DbSync</h3>
                        <p className="text-muted max-w-sm">
                            The high-performance, shared-nothing key-value engine built for the modern multi-core era.
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a href="https://gitlab.com/Ayush-Vish/dbsync" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                                <Gitlab className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {links.map((group) => (
                        <div key={group.title}>
                            <h4 className="font-bold mb-6">{group.title}</h4>
                            <ul className="space-y-4">
                                {group.items.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="text-muted hover:text-accent transition-colors">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-white/5 text-center text-muted text-sm">
                    &copy; {new Date().getFullYear()} DbSync. Open Source under Apache 2.0.
                </div>
            </Container>
        </footer>
    );
}
