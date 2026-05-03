import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { BentoGrid } from "@/components/bento-grid";
import { BenchmarkChart } from "@/components/benchmark-chart";
import { DockerHub } from "@/components/docker-hub";
import { Timeline } from "@/components/timeline";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-white/20 selection:text-white">
      <Navbar />
      <Hero />
      <BentoGrid />
      <BenchmarkChart />
      <DockerHub />
      <Timeline />
      <Footer />
    </main>
  );
}
