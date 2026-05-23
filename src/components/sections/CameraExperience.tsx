"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { CAMERA_MODES } from "@/lib/constants";

const previewGradients = [
  "from-indigo-950 via-purple-900 to-black",
  "from-slate-900 via-blue-950 to-black",
  "from-rose-950 via-orange-950 to-black",
  "from-emerald-950 via-teal-950 to-black",
  "from-zinc-900 via-slate-800 to-black",
];

export default function CameraExperience() {
  const [activeMode, setActiveMode] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lensScale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.5, 1.2, 1]);
  const lensOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="camera"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Fullscreen visual */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className={`absolute inset-0 bg-gradient-to-br ${previewGradients[activeMode]}`}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-black/40" />

        {/* Lens animation */}
        <motion.div
          style={{ scale: lensScale, opacity: lensOpacity }}
          className="absolute z-10"
        >
          <div className="relative w-48 h-48 md:w-72 md:h-72">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-white/10"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-electric-blue/30"
            />
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-black via-space-gray to-black border border-titanium/20 flex items-center justify-center">
              <div className="w-1/2 h-1/2 rounded-full bg-gradient-radial from-electric-blue/20 to-transparent" />
              <div className="absolute inset-[35%] rounded-full bg-black/80 border border-white/5" />
            </div>
          </div>
        </motion.div>

        {/* Floating image previews */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`absolute w-32 h-44 md:w-40 md:h-56 rounded-xl glass overflow-hidden ${
                i === 0
                  ? "top-[20%] left-[10%]"
                  : i === 1
                    ? "bottom-[25%] right-[12%]"
                    : "top-[35%] right-[20%]"
              }`}
              animate={{
                y: [0, -15, 0],
                rotate: i % 2 === 0 ? [-3, 3, -3] : [3, -3, 3],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${previewGradients[(activeMode + i) % previewGradients.length]} opacity-80`}
              />
            </motion.div>
          ))}
        </div>

        {/* Content overlay */}
        <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            eyebrow="Pro Camera System"
            title="Capture the Impossible"
            subtitle="Computational photography that redefines every frame"
            className="text-left md:text-center"
          />

          <div className="mt-12 flex flex-wrap gap-3 justify-center md:justify-center">
            {CAMERA_MODES.map((mode, i) => (
              <motion.button
                key={mode.title}
                onClick={() => setActiveMode(i)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeMode === i
                    ? "bg-soft-white text-deep-black"
                    : "glass text-soft-white/80 hover:text-soft-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                {mode.title}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8 text-center"
            >
              <p className="text-xl md:text-2xl text-soft-white/90 font-light">
                {CAMERA_MODES[activeMode].desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic zoom indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 text-titanium-light/50 text-sm"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span>0.5×</span>
          <div className="w-32 h-1 bg-titanium/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-electric-blue rounded-full"
              animate={{ width: ["20%", "80%", "40%"] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
          <span>15×</span>
        </motion.div>
      </div>
    </section>
  );
}
