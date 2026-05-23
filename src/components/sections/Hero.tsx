"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { FLOATING_KEYWORDS } from "@/lib/constants";
import FloatingKeyword from "@/components/ui/FloatingKeyword";
import { useMouseParallax } from "@/hooks/useMouseParallax";

const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border border-electric-blue/30 border-t-electric-blue animate-spin" />
    </div>
  ),
});

export default function Hero() {
  const parallax = useMouseParallax(30);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Ambient backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-space-gray/50 to-deep-black" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-30 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)",
          transform: `translate(calc(-50% + ${parallax.x}px), calc(-25% + ${parallax.y}px))`,
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-[100px]"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 70%)",
        }}
      />

      {/* Light streaks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent"
            style={{ top: `${20 + i * 15}%` }}
            animate={{ x: ["-100%", "100%"] }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1.5,
            }}
          />
        ))}
      </div>

      {/* 3D Scene */}
      <div
        className="absolute inset-0 z-10"
        style={{
          transform: `translate(${parallax.x * 0.5}px, ${parallax.y * 0.5}px)`,
        }}
      >
        <Scene scale={1.4} rotationSpeed={0.25} showParticles />
      </div>

      {/* Floating keywords orbit */}
      <div className="absolute inset-0 z-20 pointer-events-none hidden lg:block">
        <div className="relative w-full h-full max-w-6xl mx-auto">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0">
            {FLOATING_KEYWORDS.map((keyword, i) => (
              <FloatingKeyword
                key={keyword}
                text={keyword}
                index={i}
                total={FLOATING_KEYWORDS.length}
                radius={320}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Foreground content */}
      <div className="relative z-30 flex flex-col items-center justify-end min-h-screen pb-24 md:pb-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="mb-6"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-block text-xs md:text-sm tracking-[0.4em] uppercase text-titanium-light/60 font-medium"
          >
            iPhone 17 Pro Max
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tighter text-gradient glow-text leading-[0.95]"
        >
          Beyond
          <br />
          Intelligence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 text-lg md:text-2xl text-titanium-light/60 font-light tracking-wide"
        >
          The Future Fits in Your Hand
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 flex flex-wrap gap-3 justify-center lg:hidden"
        >
          {FLOATING_KEYWORDS.slice(0, 4).map((kw) => (
            <span key={kw} className="glass px-3 py-1.5 rounded-full text-xs text-soft-white/80">
              {kw}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-[0.2em] uppercase text-titanium/50">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-titanium/30 flex justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-electric-blue/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
