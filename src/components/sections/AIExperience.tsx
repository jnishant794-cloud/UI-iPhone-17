"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { AI_LINES } from "@/lib/constants";

function NeuralNetwork() {
  const nodes = Array.from({ length: 12 }, (_, i) => ({
    x: 10 + (i % 4) * 28,
    y: 15 + Math.floor(i / 4) * 35,
  }));

  const lines: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
  nodes.forEach((node, i) => {
    nodes.slice(i + 1).forEach((target, j) => {
      if (Math.hypot(node.x - target.x, node.y - target.y) <= 40) {
        lines.push({
          x1: node.x,
          y1: node.y,
          x2: target.x,
          y2: target.y,
          key: `${i}-${j}`,
        });
      }
    });
  });

  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-25 neural-pulse"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {lines.map((line) => (
        <line
          key={line.key}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="url(#neuralGrad)"
          strokeWidth="0.2"
          opacity="0.35"
        />
      ))}
      {nodes.map((node, i) => (
        <circle key={i} cx={node.x} cy={node.y} r="1.4" fill="#60a5fa" opacity="0.6" />
      ))}
    </svg>
  );
}

export default function AIExperience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} id="ai" className="relative min-h-screen section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-accent/10 via-deep-black to-electric-blue/10" />
      <NeuralNetwork />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Neural Intelligence"
          title="Intelligence Reimagined"
          subtitle="A new era of personal AI that anticipates, adapts, and understands"
        />

        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Holographic UI mock */}
          <motion.div style={{ y }} className="relative" data-scroll-reveal>
            <div className="glass-strong rounded-3xl p-8 metallic-border glow-blue aspect-square max-w-lg mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 rounded-full bg-electric-blue animate-pulse" />
                <span className="text-sm text-titanium-light/60 tracking-widest uppercase">
                  AI Assistant Active
                </span>
              </div>

              <div className="space-y-4">
                {[
                  { role: "user", text: "Plan my day around the meeting" },
                  { role: "ai", text: "I've rescheduled your 2pm and added transit time. Weather suggests leaving 10 min early." },
                  { role: "user", text: "Perfect, thank you" },
                ].map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.2 }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm ${
                        msg.role === "user"
                          ? "bg-electric-blue/20 text-soft-white"
                          : "glass text-titanium-light/90"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Floating dashboard elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 glass px-4 py-2 rounded-xl text-xs text-electric-glow"
              >
                Context Aware
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-xl text-xs text-purple-accent"
              >
                On-Device Privacy
              </motion.div>
            </div>
          </motion.div>

          {/* AI taglines */}
          <div className="space-y-8" data-scroll-stagger>
            {AI_LINES.map((line, i) => (
              <motion.div
                key={line}
                data-stagger-item
                className="relative pl-8 border-l border-electric-blue/30"
              >
                <div className="absolute left-0 top-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-electric-blue/50" />
                <h3 className="text-2xl md:text-4xl font-light text-gradient tracking-tight">
                  {line}
                </h3>
                <p className="mt-2 text-titanium-light/50 text-sm md:text-base font-light">
                  {i === 0 && "Predictive intelligence that learns your patterns"}
                  {i === 1 && "40 TOPS neural engine for real-time processing"}
                  {i === 2 && "Conversations that feel natural and personal"}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
