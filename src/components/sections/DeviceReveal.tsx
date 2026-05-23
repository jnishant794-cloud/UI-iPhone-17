"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import SectionHeading from "@/components/ui/SectionHeading";
import { DEVICE_FEATURES } from "@/lib/constants";

const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border border-electric-blue/30 border-t-electric-blue animate-spin" />
    </div>
  ),
});

function FeatureLabel({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      data-stagger-item
      className="glass-strong rounded-2xl p-4 md:p-5 max-w-[280px] w-full metallic-border group transition-shadow duration-500"
      whileHover={{ scale: 1.02, y: -2 }}
    >
      <div className="flex items-start gap-3">
        <div className="w-2 h-2 shrink-0 rounded-full bg-electric-blue mt-2 animate-pulse-glow" />
        <div className="min-w-0">
          <h4 className="text-base md:text-lg font-semibold text-soft-white group-hover:text-electric-glow transition-colors">
            {title}
          </h4>
          <p className="mt-1 text-xs md:text-sm text-titanium-light/60 font-light leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function DeviceReveal() {
  const sectionRef = useRef<HTMLElement>(null);

  const leftFeatures = DEVICE_FEATURES.filter((f) => f.position === "left");
  const rightFeatures = DEVICE_FEATURES.filter((f) => f.position === "right");

  return (
    <section ref={sectionRef} id="device" className="relative min-h-[180vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-deep-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_40%,rgba(59,130,246,0.08),transparent)]" />

        <div className="relative z-10 flex h-full flex-col">
          <div className="shrink-0 px-6 pt-20 md:pt-24 pb-2 md:pb-4">
            <SectionHeading
              eyebrow="Crafted to Perfection"
              title="Forged in Titanium"
              subtitle="Every angle reveals precision engineering at its finest"
              className="mb-0"
            />
          </div>

          <div
            className="relative flex-1 min-h-0 px-4 md:px-8 lg:px-12"
            data-scroll-stagger
          >
            <div className="mx-auto grid h-full max-w-7xl grid-cols-1 lg:grid-cols-[minmax(0,240px)_1fr_minmax(0,240px)] xl:grid-cols-[minmax(0,280px)_1fr_minmax(0,280px)] items-center gap-4 lg:gap-8">
              <div className="hidden lg:flex flex-col gap-5 justify-center">
                {leftFeatures.map((feature) => (
                  <FeatureLabel
                    key={feature.id}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
              </div>

              <div className="relative flex items-center justify-center h-[42vh] sm:h-[48vh] lg:h-full lg:min-h-0">
                <div className="relative w-full h-full min-h-[300px] md:min-h-[360px]">
                  <Scene
                    scale={1.6}
                    rotationSpeed={0.15}
                    showParticles={false}
                    lite
                  />
                </div>
              </div>

              <div className="hidden lg:flex flex-col gap-5 justify-center">
                {rightFeatures.map((feature) => (
                  <FeatureLabel
                    key={feature.id}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
              </div>
            </div>

            <div className="lg:hidden mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto px-2 pb-2">
              {DEVICE_FEATURES.map((feature) => (
                <FeatureLabel
                  key={feature.id}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>

          <div className="shrink-0 z-20 px-6 pb-6 md:pb-8 pt-2">
            <div className="flex justify-center gap-3 md:gap-4 overflow-x-auto scrollbar-hide">
              {["Front", "Back", "Side", "Detail"].map((view, i) => (
                <motion.div
                  key={view}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`glass flex-shrink-0 w-20 h-24 sm:w-24 sm:h-28 md:w-28 md:h-32 rounded-xl flex items-center justify-center text-[10px] sm:text-xs text-titanium-light/50 tracking-widest uppercase border transition-colors cursor-default ${
                    view === "Side"
                      ? "border-electric-blue/40 text-soft-white/80"
                      : "border-white/5 hover:border-electric-blue/25"
                  }`}
                  whileHover={{ scale: 1.04 }}
                >
                  {view}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
