"use client";

import Link from "next/link";
import { Container } from "./ui/container";
import { Gitlab } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
            <Container className="h-16 flex items-center justify-between">
                <Link href="/" className="font-bold text-xl tracking-tighter flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-mono text-sm">
                        db
                    </div>
                    <span>DbSync</span>
                </Link>

                <div className="flex items-center gap-6 text-sm font-medium text-muted">
                    <Link href="/docs" className="hover:text-foreground transition-colors">
                        Documentation
                    </Link>
                    <Link href="/#benchmarks" className="hover:text-foreground transition-colors">
                        Benchmarks
                    </Link>
                    <Link href="/#architecture" className="hover:text-foreground transition-colors">
                        Architecture
                    </Link>
                    <a
                        href="https://gitlab.com/Ayush-Vish/dbsync"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-white transition-colors"
                    >
                        <Gitlab className="w-5 h-5" />
                    </a>
                </div>
            </Container>
        </nav>
    );
}
