"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { PERFORMANCE_STATS } from "@/lib/constants";
import ClientOnly from "@/components/ui/ClientOnly";
import { seededPercent } from "@/lib/seededRandom";

const SPEED_LINE_SEED = 42;
const LINE_COUNT = 8;

function SpeedLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: LINE_COUNT }).map((_, i) => (
        <div
          key={i}
          className="perf-speed-line absolute h-px bg-gradient-to-r from-transparent via-electric-blue/35 to-transparent"
          style={{
            top: `${10 + i * 11}%`,
            width: seededPercent(SPEED_LINE_SEED, i, 35, 65),
            left: seededPercent(SPEED_LINE_SEED, i + 100, 0, 50),
            animationDuration: `${2 + (i % 4) * 0.5}s`,
            animationDelay: `${i * 0.25}s`,
          }}
        />
      ))}
    </div>
  );
}

function GPUParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="perf-particle absolute w-1 h-1 rounded-full bg-electric-blue"
          style={{
            left: seededPercent(137, i, 5, 95),
            top: seededPercent(137, i + 50, 5, 95),
            animationDuration: `${2.5 + (i % 3)}s`,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Performance() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={ref}
      id="performance"
      className="relative min-h-screen section-padding overflow-hidden"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-t from-electric-blue/10 via-deep-black to-purple-accent/5"
      />

      <ClientOnly>
        <SpeedLines />
        <GPUParticles />
      </ClientOnly>

      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="A19 Fusion"
          title="Unleash Pure Power"
          subtitle="Console-level gaming. Zero compromise. Infinite possibilities."
        />

        <div
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          data-scroll-stagger
        >
          {PERFORMANCE_STATS.map((stat) => (
            <motion.div
              key={stat.label}
              data-stagger-item
              className="relative group"
            >
              <div className="glass-strong rounded-2xl p-8 text-center metallic-border overflow-hidden">
                <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-blue">
                  {stat.value}
                </p>
                <p className="relative mt-3 text-sm md:text-base text-titanium-light/60 tracking-wide uppercase">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          data-scroll-reveal
          className="mt-20 relative rounded-3xl overflow-hidden aspect-video max-w-4xl mx-auto metallic-border"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-space-gray via-deep-black to-electric-blue/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass-strong px-8 py-4 rounded-2xl perf-glow-pulse">
              <span className="text-2xl md:text-4xl font-semibold text-gradient tracking-tight">
                120 FPS · Ray Tracing · Metal 4
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
